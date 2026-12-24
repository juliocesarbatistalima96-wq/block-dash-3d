// NET — Multiplayer P2P via PeerJS (WebRTC), sem backend próprio.
// O broker público do PeerJS só faz a sinalização (trocar SDP/ICE); depois disso
// os jogadores falam direto pelo DataChannel.
//
// Dois canais por par de jogadores, separados por metadata.channel:
//   'event' (reliable: true)  — lobby, start, spawn de parede, quebra de bloco,
//                               eliminação. Pouco volume, nada pode se perder.
//   'pos'   (reliable: false) — snapshots de posição a 30 Hz. Perder um pacote
//                               aqui não importa: o próximo chega em 33 ms e
//                               snapshots velhos são descartados por sequência.
// Se o canal 'pos' não abrir, estado/snapshot caem para o canal de eventos —
// a partida continua, só perde a descartabilidade dos pacotes velhos.
//
// Papéis: 'offline' (solo, comportamento original intacto), 'host' (dono da
// sala: simula bots, gera paredes com a semente da partida e retransmite os
// estados dos clientes) e 'client' (controla o próprio bean localmente, sem
// IA nem spawner locais). Slots: 0 = host; clientes recebem 1..maxPlayers-1
// na ordem de entrada; o resto das vagas é completado por bots do host.

import { Peer } from 'peerjs';

export const ROOM_PREFIX = 'bd3d-';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function randomRoomCode() {
  let code = '';
  for (let i = 0; i < 4; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return code;
}

export function normalizeRoomCode(value) {
  return String(value || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 4);
}

// Validação de payload mora em net-sanitize.js (puro, testável em Node).
import {
  MAX_PLAYERS,
  intIn,
  sanitizeSkin,
  sanitizeClientState,
  sanitizeBreak,
  sanitizeEmote,
  sanitizeElim,
  sanitizeSpawn,
  sanitizeStart,
  sanitizeWin,
  sanitizeSnap,
  sanitizeLobby,
  sanitizeWelcome
} from './net-sanitize.js';

export const net = {
  role: 'offline', // 'offline' | 'host' | 'client'
  peer: null,
  code: '',
  selfId: '',
  selfSlot: -1,
  maxPlayers: MAX_PLAYERS,
  conns: new Map(), // host: peerId -> DataConnection de eventos
  posConns: new Map(), // host: peerId -> DataConnection de posições
  eventConn: null, // client: conexão de eventos com o host
  posConn: null, // client: conexão de posições com o host
  slotByPeer: new Map(), // host: peerId -> slot
  peerBySlot: new Map(), // host: slot -> peerId
  peerSkins: new Map(), // host: peerId -> skin id (via hello/state)
  clientStates: new Map(), // host: peerId -> último state recebido
  scoresSnapshot: null, // main.js publica o placar da sala aqui pro lobby levar junto
  localSkin: () => 'cyan', // main.js injeta a skin atual do jogador
  handlers: {}
};

export function netOnHandlers(handlers) {
  Object.assign(net.handlers, handlers);
}

function emitStatus(text) {
  if (net.handlers.onStatus) net.handlers.onStatus(text);
}

// Canal aberto de verdade: `conn.open` sozinho pode ficar true num
// DataConnection cujo DataChannel já fechou ou nunca abriu; o readyState do
// DataChannel é a fonte final.
function connIsOpen(conn) {
  if (!conn || !conn.open) return false;
  const dc = conn.dataChannel;
  if (dc && dc.readyState && dc.readyState !== 'open') return false;
  return true;
}

// Canal 'pos' que não abre em POS_OPEN_TIMEOUT ms é fechado e limpo: sem isso
// `net.posConn` (cliente) ou `net.posConns` (host) ficaria preso num canal
// morto que nunca dispara close, e o fallback pelo canal de eventos só
// chegaria quando o sendSafe falhasse.
const POS_OPEN_TIMEOUT = 5000;

function clearOpenTimer(conn) {
  if (!conn || !conn.__posOpenTimer) return;
  clearTimeout(conn.__posOpenTimer);
  conn.__posOpenTimer = 0;
}

function armPosOpenTimeout(conn, onExpire) {
  clearOpenTimer(conn);
  conn.__posOpenTimer = setTimeout(() => {
    conn.__posOpenTimer = 0;
    if (connIsOpen(conn)) return;
    if (onExpire) onExpire();
    try { conn.close(); } catch { /* já fechada */ }
  }, POS_OPEN_TIMEOUT);
}

function sendSafe(conn, msg) {
  if (!connIsOpen(conn)) return false;
  try {
    conn.send(msg);
    return true;
  } catch {
    return false;
  }
}

// Rate limit por peer e por tipo de mensagem no host. Rajadas curtas cobrem o
// uso legítimo (hello no open, ~30 Hz de state, várias quebras num mesmo dash);
// acima disso o pacote é descartado antes de sanitizar ou retransmitir.
const HOST_RATE_LIMITS = {
  hello: { burst: 3, perSecond: 1 },
  state: { burst: 90, perSecond: 45 },
  break: { burst: 16, perSecond: 8 },
  elim: { burst: 4, perSecond: 1 },
  emote: { burst: 8, perSecond: 4 }
};
const hostRateBuckets = new Map(); // peerId -> Map<tipo, { tokens, last }>

// Canais recebidos do PeerJS antes do evento 'open' e estados que chegaram
// antes do handshake. O slot só é alocado quando a conexão de eventos abre e
// recebe welcome + lobby; até lá o estado fica retido aqui (teto por peer).
const pendingEventConns = new Map(); // peerId -> conn de eventos ainda sem open
const pendingPosConns = new Map(); // peerId -> conn de posição ainda sem open
const pendingStates = new Map(); // peerId -> último state antes do handshake

function roomSize() {
  return intIn(net.maxPlayers, 2, MAX_PLAYERS) ?? MAX_PLAYERS;
}

function flushPendingState(peerId) {
  const pending = pendingStates.get(peerId);
  if (!pending) return;
  pendingStates.delete(peerId);
  if (pending.skin) net.peerSkins.set(peerId, pending.skin);
  net.clientStates.set(peerId, pending);
  if (net.handlers.onClientState) net.handlers.onClientState(peerId, pending);
}

function allowHostMessage(peerId, type) {
  if (typeof type !== 'string' || !Object.prototype.hasOwnProperty.call(HOST_RATE_LIMITS, type)) {
    return true;
  }
  const limit = HOST_RATE_LIMITS[type];
  let buckets = hostRateBuckets.get(peerId);
  if (!buckets) {
    buckets = new Map();
    hostRateBuckets.set(peerId, buckets);
  }
  const now = Date.now();
  let bucket = buckets.get(type);
  if (!bucket) {
    bucket = { tokens: limit.burst, last: now };
    buckets.set(type, bucket);
  } else {
    const elapsed = Math.max(0, now - bucket.last) / 1000;
    bucket.tokens = Math.min(limit.burst, bucket.tokens + elapsed * limit.perSecond);
    bucket.last = now;
  }
  if (bucket.tokens < 1) return false;
  bucket.tokens -= 1;
  return true;
}

function closeConnQuietly(conn) {
  if (!conn) return;
  try {
    conn.close();
  } catch {
    /* já fechada */
  }
}

function allocSlot() {
  const limit = roomSize();
  for (let slot = 1; slot < limit; slot++) {
    if (!net.peerBySlot.has(slot)) return slot;
  }
  return -1;
}

function lobbyInfo() {
  return {
    type: 'lobby',
    count: 1 + net.slotByPeer.size,
    max: roomSize(),
    slots: Object.fromEntries(net.slotByPeer),
    scores: net.scoresSnapshot || undefined
  };
}

function broadcastLobby() {
  const msg = lobbyInfo();
  netBroadcast(msg);
  if (net.handlers.onLobby) net.handlers.onLobby(msg);
}

// ───────────────────────────── Host ─────────────────────────────

function handleHostConn(conn) {
  const isPos = conn.metadata && conn.metadata.channel === 'pos';
  const peerId = conn.peer;
  const pendingMap = isPos ? pendingPosConns : pendingEventConns;
  const activeMap = isPos ? net.posConns : net.conns;

  conn.on('error', () => {
    /* conexão caída é tratada no close */
  });

  // H07: uma conexão ativa aberta por peer/canal manda; a duplicada é fechada
  // já na chegada, sem entrar nos mapas de dados.
  const active = activeMap.get(peerId);
  if (active && active !== conn && connIsOpen(active)) {
    closeConnQuietly(conn);
    return;
  }
  // Enquanto o primeiro canal ainda conecta, a primeira conexão pendente é a
  // dona do peer/canal; duplicatas também são fechadas sem tocar na original.
  const pending = pendingMap.get(peerId);
  if (pending && pending !== conn) {
    closeConnQuietly(conn);
    return;
  }
  pendingMap.set(peerId, conn);

  if (isPos) {
    // Canal de posição do host: se não abrir no prazo, fecha e some (o
    // snapshot cai para o canal de eventos, que é indexado por conns).
    armPosOpenTimeout(conn, () => {
      if (pendingPosConns.get(peerId) === conn) pendingPosConns.delete(peerId);
      if (net.posConns.get(peerId) === conn) net.posConns.delete(peerId);
      if (!net.conns.has(peerId) && !pendingEventConns.has(peerId)) pendingStates.delete(peerId);
    });
  }

  conn.on('open', () => {
    if (pendingMap.get(peerId) === conn) pendingMap.delete(peerId);
    if (net.role !== 'host' || !net.peer) return;
    if (isPos) {
      clearOpenTimer(conn);
      const existing = net.posConns.get(peerId);
      if (existing && existing !== conn) {
        if (connIsOpen(existing)) {
          // H07: uma conexão de posição por peer; a duplicada é fechada.
          closeConnQuietly(conn);
          return;
        }
        net.posConns.delete(peerId);
        clearOpenTimer(existing);
        closeConnQuietly(existing);
      }
      net.posConns.set(peerId, conn);
      return;
    }
    const existing = net.conns.get(peerId);
    if (existing && existing !== conn) {
      if (connIsOpen(existing)) {
        // H07: só uma conexão de eventos ativa por peer; a duplicada é fechada
        // e o close dela não derruba o slot (guarda no handler de close).
        closeConnQuietly(conn);
        return;
      }
      net.conns.delete(peerId);
      clearOpenTimer(existing);
      closeConnQuietly(existing);
    }
    if (!connIsOpen(conn)) {
      closeConnQuietly(conn);
      return;
    }
    // H01: o slot só nasce no handshake (open do canal de eventos). Um state
    // que chegou antes fica em pendingStates e é aplicado depois do lobby.
    let slot = net.slotByPeer.get(peerId);
    if (slot == null) {
      slot = allocSlot();
      if (slot < 0) {
        pendingStates.delete(peerId);
        sendSafe(conn, { type: 'full' });
        const pos = net.posConns.get(peerId);
        const pendingPos = pendingPosConns.get(peerId);
        setTimeout(() => {
          closeConnQuietly(conn);
          if (pos && net.posConns.get(peerId) === pos) {
            net.posConns.delete(peerId);
            closeConnQuietly(pos);
          }
          if (pendingPos && pendingPosConns.get(peerId) === pendingPos) {
            pendingPosConns.delete(peerId);
            clearOpenTimer(pendingPos);
            closeConnQuietly(pendingPos);
          }
        }, 60);
        return;
      }
      net.slotByPeer.set(peerId, slot);
      net.peerBySlot.set(slot, peerId);
    }
    net.conns.set(peerId, conn);
    const welcomed = sendSafe(conn, { type: 'welcome', slot, maxPlayers: roomSize() });
    if (!welcomed) {
      if (net.conns.get(peerId) === conn) net.conns.delete(peerId);
      if (net.slotByPeer.get(peerId) === slot) {
        net.slotByPeer.delete(peerId);
        if (net.peerBySlot.get(slot) === peerId) net.peerBySlot.delete(slot);
      }
      pendingStates.delete(peerId);
      closeConnQuietly(conn);
      return;
    }
    broadcastLobby();
    flushPendingState(peerId);
  });

  conn.on('data', (msg) => {
    if (net.role !== 'host' || !msg || typeof msg !== 'object') return;
    // Só os canais ativos do peer (evento e posição) e os pendentes do próprio
    // peer alimentam o host; conexão duplicada não processa dados.
    const isActive = conn === net.conns.get(peerId) || conn === net.posConns.get(peerId);
    const isPending = conn === pendingEventConns.get(peerId) || conn === pendingPosConns.get(peerId);
    if (!isActive && !isPending) return;
    handleHostMessage(peerId, msg);
  });

  conn.on('close', () => {
    clearOpenTimer(conn);
    if (isPos) {
      if (pendingPosConns.get(peerId) === conn) pendingPosConns.delete(peerId);
      if (net.posConns.get(peerId) === conn) net.posConns.delete(peerId);
      if (!net.conns.has(peerId) && !pendingEventConns.has(peerId)) pendingStates.delete(peerId);
      return;
    }
    if (pendingEventConns.get(peerId) === conn) pendingEventConns.delete(peerId);
    // Conexão duplicada/fechada antes do open não pode desmontar o peer ativo.
    if (net.conns.get(peerId) !== conn) {
      if (!net.conns.has(peerId) && !pendingEventConns.has(peerId)) pendingStates.delete(peerId);
      return;
    }
    const slot = net.slotByPeer.get(peerId);
    net.conns.delete(peerId);
    net.slotByPeer.delete(peerId);
    net.clientStates.delete(peerId);
    net.peerSkins.delete(peerId);
    pendingStates.delete(peerId);
    hostRateBuckets.delete(peerId);
    const pendingPos = pendingPosConns.get(peerId);
    if (pendingPos) {
      pendingPosConns.delete(peerId);
      clearOpenTimer(pendingPos);
      closeConnQuietly(pendingPos);
    }
    const pos = net.posConns.get(peerId);
    if (pos) {
      net.posConns.delete(peerId);
      clearOpenTimer(pos);
      closeConnQuietly(pos);
    }
    if (slot != null) {
      net.peerBySlot.delete(slot);
      if (net.handlers.onPeerGone) net.handlers.onPeerGone(peerId, slot);
    }
    if (net.role === 'host') broadcastLobby();
  });
}

function handleHostMessage(peerId, msg) {
  if (!allowHostMessage(peerId, msg.type)) return;
  // Slot autoritativo: o do mapa peer→slot, nunca o declarado pelo cliente.
  const peerSlot = net.slotByPeer.has(peerId) ? net.slotByPeer.get(peerId) : null;
  switch (msg.type) {
    case 'hello': {
      const skin = sanitizeSkin(msg.skin);
      // Só reemite lobby quando a skin muda de verdade: hello repetido não
      // amplifica o broadcast (alternâncias ficam limitadas pelo rate limit).
      if (skin && net.peerSkins.get(peerId) !== skin) {
        net.peerSkins.set(peerId, skin);
        if (net.slotByPeer.has(peerId)) broadcastLobby();
      }
      break;
    }
    case 'state': {
      const clean = sanitizeClientState(msg);
      if (!clean) return;
      // Antes do handshake não existe vaga nem cliente: guarda o último estado
      // para aplicar depois do welcome/lobby, sem alocar slot em canal avulso.
      if (!net.slotByPeer.has(peerId)) {
        pendingStates.set(peerId, clean);
        return;
      }
      if (clean.skin) net.peerSkins.set(peerId, clean.skin);
      net.clientStates.set(peerId, clean);
      if (net.handlers.onClientState) net.handlers.onClientState(peerId, clean);
      break;
    }
    case 'break': {
      // Ação de jogo exige mão de obra estabelecida: peer sem vaga (canal
      // pendente antes do handshake) não quebra caixa.
      if (peerSlot == null) break;
      const clean = sanitizeBreak(msg);
      if (clean && net.handlers.onRemoteBreak) net.handlers.onRemoteBreak(clean, peerId);
      break;
    }
    case 'elim': {
      // O host ignora o slot declarado: eliminação de cliente é sempre do slot
      // que o próprio host atribuiu a este peer.
      const clean = sanitizeElim(msg, peerSlot);
      if (clean && net.handlers.onRemoteElim) net.handlers.onRemoteElim(clean, peerId);
      break;
    }
    case 'emote': {
      const clean = sanitizeEmote(msg, peerSlot);
      if (clean && net.handlers.onRemoteEmote) net.handlers.onRemoteEmote(clean, peerId);
      break;
    }
    default:
      break;
  }
}

export function netCreateRoom() {
  if (net.peer) netLeave(true);
  net.maxPlayers = roomSize();
  return new Promise((resolve, reject) => {
    let attempts = 0;

    const attempt = () => {
      attempts += 1;
      const code = randomRoomCode();
      net.code = code;
      net.role = 'host';
      net.selfSlot = 0;
      const peer = new Peer(ROOM_PREFIX + code, { debug: 0 });
      net.peer = peer;

      peer.on('open', (id) => {
        if (net.peer !== peer) return;
        net.selfId = id;
        emitStatus(`SALA ${code} CRIADA — MANDE O CÓDIGO PRA GALERA.`);
        if (net.handlers.onLobby) net.handlers.onLobby(lobbyInfo());
        resolve(code);
      });

      peer.on('connection', (conn) => {
        if (net.peer === peer) handleHostConn(conn);
      });

      peer.on('disconnected', () => {
        try { peer.reconnect(); } catch { /* broker fora: próximo open/error resolve */ }
      });

      peer.on('error', (err) => {
        if (net.peer !== peer) return;
        if (err && err.type === 'unavailable-id' && attempts < 4) {
          // Código já em uso no broker: gera outro e tenta de novo.
          try { peer.destroy(); } catch { /* idem */ }
          attempt();
          return;
        }
        emitStatus(friendlyError(err, code));
        reject(err);
      });
    };

    attempt();
  });
}

// ───────────────────────────── Cliente ─────────────────────────────

function handleClientMessage(msg) {
  if (!msg || typeof msg !== 'object') return;
  switch (msg.type) {
    case 'welcome': {
      const clean = sanitizeWelcome(msg, net.maxPlayers);
      if (!clean) return;
      net.selfSlot = clean.slot;
      net.maxPlayers = clean.maxPlayers;
      emitStatus(`VOCÊ ENTROU NA SALA ${net.code} (VAGA ${clean.slot + 1}/${net.maxPlayers}).`);
      if (net.handlers.onWelcome) net.handlers.onWelcome(clean);
      break;
    }
    case 'lobby': {
      const clean = sanitizeLobby(msg, net.maxPlayers);
      if (clean && net.handlers.onLobby) net.handlers.onLobby(clean);
      break;
    }
    case 'full': {
      const limit = roomSize();
      emitStatus(`SALA CHEIA (${limit}/${limit}) — NÃO COUBE TODO MUNDO.`);
      break;
    }
    case 'start': {
      const clean = sanitizeStart(msg, net.maxPlayers);
      if (clean && net.handlers.onStart) net.handlers.onStart(clean);
      break;
    }
    case 'win': {
      const clean = sanitizeWin(msg, net.maxPlayers);
      if (clean && net.handlers.onWin) net.handlers.onWin(clean);
      break;
    }
    case 'spawn': {
      const clean = sanitizeSpawn(msg);
      if (clean && net.handlers.onSpawn) net.handlers.onSpawn(clean);
      break;
    }
    case 'break': {
      const clean = sanitizeBreak(msg);
      if (clean && net.handlers.onBreak) net.handlers.onBreak(clean);
      break;
    }
    case 'elim': {
      const clean = sanitizeElim(msg, intIn(msg.slot, 0, roomSize() - 1));
      if (clean && net.handlers.onElim) net.handlers.onElim(clean);
      break;
    }
    case 'emote': {
      const clean = sanitizeEmote(msg, intIn(msg.slot, 0, roomSize() - 1));
      if (clean && net.handlers.onEmote) net.handlers.onEmote(clean);
      break;
    }
    case 'snap': {
      const clean = sanitizeSnap(msg, net.maxPlayers);
      if (clean && net.handlers.onSnap) net.handlers.onSnap(clean);
      break;
    }
    default:
      break;
  }
}

function wireClientConn(conn, isPos) {
  conn.on('error', () => {
    /* queda real chega no close */
  });
  if (isPos) {
    // Se o canal 'pos' não abrir no prazo, solta a referência e fecha: o
    // estado/snapshot do cliente passa a usar o canal de eventos via
    // connIsOpen, sem ficar preso num canal 'connecting' para sempre.
    armPosOpenTimeout(conn, () => {
      if (net.posConn === conn) net.posConn = null;
    });
  }
  conn.on('open', () => {
    clearOpenTimer(conn);
    if (net.role !== 'client') return;
    if (!isPos) sendSafe(conn, { type: 'hello', skin: net.localSkin() });
  });
  conn.on('data', (msg) => handleClientMessage(msg));
  conn.on('close', () => {
    clearOpenTimer(conn);
    if (net.role !== 'client') return;
    if (isPos) {
      // Canal de posições caiu: o de eventos segue carregando estado/snapshot.
      if (net.posConn === conn) net.posConn = null;
      return;
    }
    if (net.eventConn === conn) {
      emitStatus('CONEXÃO COM O HOST CAIU.');
      if (net.handlers.onDisconnect) net.handlers.onDisconnect();
    }
  });
}

export function netJoinRoom(codeRaw) {
  const code = normalizeRoomCode(codeRaw);
  if (code.length !== 4) {
    emitStatus('CÓDIGO INVÁLIDO — SÃO 4 LETRAS/NÚMEROS.');
    return Promise.reject(new Error('invalid-code'));
  }
  if (net.peer) netLeave(true);
  net.code = code;
  net.role = 'client';
  net.selfSlot = -1;

  return new Promise((resolve, reject) => {
    const peer = new Peer({ debug: 0 });
    net.peer = peer;

    peer.on('open', (id) => {
      if (net.peer !== peer) return;
      net.selfId = id;
      // Canal de eventos primeiro: é ele que carrega o welcome/lobby.
      const eventConn = peer.connect(ROOM_PREFIX + code, {
        reliable: true,
        metadata: { channel: 'event' }
      });
      net.eventConn = eventConn;
      wireClientConn(eventConn, false);
      // Canal de posições em paralelo; se não abrir, sendState cai pro evento.
      try {
        const posConn = peer.connect(ROOM_PREFIX + code, {
          reliable: false,
          metadata: { channel: 'pos' }
        });
        net.posConn = posConn;
        wireClientConn(posConn, true);
      } catch {
        net.posConn = null;
      }
      emitStatus(`ENTRANDO NA SALA ${code}…`);
      resolve(code);
    });

    peer.on('disconnected', () => {
      try { peer.reconnect(); } catch { /* idem */ }
    });

    peer.on('error', (err) => {
      if (net.peer !== peer) return;
      if (err && err.type === 'peer-unavailable') netLeave(true);
      emitStatus(friendlyError(err, code));
      reject(err);
    });
  });
}

function friendlyError(err, code) {
  const type = err && err.type ? String(err.type) : '';
  if (type === 'peer-unavailable') return `SALA ${code} NÃO ENCONTRADA — CONFERE O CÓDIGO.`;
  if (type === 'unavailable-id') return 'CÓDIGO JÁ EM USO — TENTA CRIAR OUTRA SALA.';
  if (type === 'network' || type === 'server-error' || type === 'socket-error' || type === 'socket-closed') {
    return 'SEM CONEXÃO COM O BROKER DO PEERJS — TENTA DE NOVO.';
  }
  return `ERRO DE REDE (${type || 'desconhecido'}).`;
}

// ───────────────────────────── Envio ─────────────────────────────

export function netSendToHost(msg) {
  return sendSafe(net.eventConn, msg);
}

export function netSendStateToHost(msg) {
  // Posição vai pelo canal descartável; sem ele (ou com o canal ainda em
  // 'connecting' / já morto), pelo de eventos mesmo.
  if (connIsOpen(net.posConn) && sendSafe(net.posConn, msg)) return true;
  return sendSafe(net.eventConn, msg);
}

export function netBroadcast(msg, exceptPeerId = null) {
  for (const [peerId, conn] of net.conns) {
    if (exceptPeerId != null && peerId === exceptPeerId) continue;
    sendSafe(conn, msg);
  }
}

export function netBroadcastSnap(msg) {
  for (const peerId of net.slotByPeer.keys()) {
    const pos = net.posConns.get(peerId);
    if (pos) {
      if (connIsOpen(pos) && sendSafe(pos, msg)) continue;
      // Entrada morta (nunca abriu ou fechou sem close): poda e cai pro canal
      // de eventos, que sempre carrega o snapshot.
      if (!connIsOpen(pos)) net.posConns.delete(peerId);
    }
    sendSafe(net.conns.get(peerId), msg);
  }
}

// Slots humanos conhecidos por esta ponta. No host é exato (0 + clientes);
// no cliente a lista vem dos snapshots (ids que não são bot:), montada no
// main.js — aqui volta vazia para não inventar gente que não chegou ainda.
export function netHumanSlots() {
  if (net.role === 'host') return [0, ...net.peerBySlot.keys()].sort((a, b) => a - b);
  return [];
}

export function netLeave(silent = false) {
  if (net.handlers.onLeave) net.handlers.onLeave();
  const peer = net.peer;
  // Cancela timeouts de abertura pendentes antes de soltar as referências.
  if (net.posConn) clearOpenTimer(net.posConn);
  if (net.eventConn) clearOpenTimer(net.eventConn);
  for (const conn of net.posConns.values()) clearOpenTimer(conn);
  for (const conn of pendingPosConns.values()) clearOpenTimer(conn);
  pendingEventConns.clear();
  pendingPosConns.clear();
  pendingStates.clear();
  net.role = 'offline';
  net.peer = null;
  net.code = '';
  net.selfId = '';
  net.selfSlot = -1;
  net.eventConn = null;
  net.posConn = null;
  net.conns.clear();
  net.posConns.clear();
  net.slotByPeer.clear();
  net.peerBySlot.clear();
  net.peerSkins.clear();
  net.clientStates.clear();
  hostRateBuckets.clear();
  if (peer) {
    try { peer.destroy(); } catch { /* já destruído */ }
  }
  if (!silent) emitStatus('FORA DA SALA — MODO SOLO.');
}
