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

export const net = {
  role: 'offline', // 'offline' | 'host' | 'client'
  peer: null,
  code: '',
  selfId: '',
  selfSlot: -1,
  maxPlayers: 16,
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

function allocSlot() {
  for (let slot = 1; slot < net.maxPlayers; slot++) {
    if (!net.peerBySlot.has(slot)) return slot;
  }
  return -1;
}

function lobbyInfo() {
  return {
    type: 'lobby',
    count: 1 + net.slotByPeer.size,
    max: net.maxPlayers,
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

  conn.on('error', () => {
    /* conexão caída é tratada no close */
  });

  if (isPos) {
    // Canal de posição do host: se não abrir no prazo, fecha e some (o
    // snapshot cai para o canal de eventos, que é indexado por conns).
    armPosOpenTimeout(conn, () => {
      if (net.posConns.get(peerId) === conn) net.posConns.delete(peerId);
    });
  }

  conn.on('open', () => {
    if (net.role !== 'host' || !net.peer) return;
    if (isPos) {
      clearOpenTimer(conn);
      net.posConns.set(peerId, conn);
      return;
    }
    if (net.slotByPeer.has(peerId)) return;
    const slot = allocSlot();
    if (slot < 0) {
      sendSafe(conn, { type: 'full' });
      setTimeout(() => {
        try { conn.close(); } catch { /* já fechada */ }
      }, 60);
      return;
    }
    net.slotByPeer.set(peerId, slot);
    net.peerBySlot.set(slot, peerId);
    net.conns.set(peerId, conn);
    sendSafe(conn, { type: 'welcome', slot, maxPlayers: net.maxPlayers });
    broadcastLobby();
  });

  conn.on('data', (msg) => {
    if (!msg || typeof msg !== 'object') return;
    handleHostMessage(peerId, msg);
  });

  conn.on('close', () => {
    clearOpenTimer(conn);
    if (isPos) {
      if (net.posConns.get(peerId) === conn) net.posConns.delete(peerId);
      return;
    }
    const slot = net.slotByPeer.get(peerId);
    net.conns.delete(peerId);
    net.slotByPeer.delete(peerId);
    net.clientStates.delete(peerId);
    net.peerSkins.delete(peerId);
    if (slot != null) {
      net.peerBySlot.delete(slot);
      if (net.handlers.onPeerGone) net.handlers.onPeerGone(peerId, slot);
    }
    if (net.role === 'host') broadcastLobby();
  });
}

function handleHostMessage(peerId, msg) {
  switch (msg.type) {
    case 'hello':
      if (msg.skin) net.peerSkins.set(peerId, msg.skin);
      broadcastLobby();
      break;
    case 'state':
      if (msg.skin) net.peerSkins.set(peerId, msg.skin);
      net.clientStates.set(peerId, msg);
      if (!net.slotByPeer.has(peerId)) {
        // state chegou antes do open marcar o slot: garante a vaga dele.
        const slot = allocSlot();
        if (slot >= 0) {
          net.slotByPeer.set(peerId, slot);
          net.peerBySlot.set(slot, peerId);
        }
      }
      if (net.handlers.onClientState) net.handlers.onClientState(peerId, msg);
      break;
    case 'break':
      if (net.handlers.onRemoteBreak) net.handlers.onRemoteBreak(msg, peerId);
      break;
    case 'elim':
      if (net.handlers.onRemoteElim) net.handlers.onRemoteElim(msg, peerId);
      break;
    case 'emote':
      if (net.handlers.onRemoteEmote) net.handlers.onRemoteEmote(msg, peerId);
      break;
    default:
      break;
  }
}

export function netCreateRoom() {
  if (net.peer) netLeave(true);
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
    case 'welcome':
      net.selfSlot = msg.slot;
      if (msg.maxPlayers) net.maxPlayers = msg.maxPlayers;
      emitStatus(`VOCÊ ENTROU NA SALA ${net.code} (VAGA ${msg.slot + 1}/${net.maxPlayers}).`);
      if (net.handlers.onWelcome) net.handlers.onWelcome(msg);
      break;
    case 'lobby':
      if (net.handlers.onLobby) net.handlers.onLobby(msg);
      break;
    case 'full':
      emitStatus('SALA CHEIA (16/16) — NÃO COUBE TODO MUNDO.');
      break;
    case 'start':
      if (net.handlers.onStart) net.handlers.onStart(msg);
      break;
    case 'win':
      if (net.handlers.onWin) net.handlers.onWin(msg);
      break;
    case 'spawn':
      if (net.handlers.onSpawn) net.handlers.onSpawn(msg);
      break;
    case 'break':
      if (net.handlers.onBreak) net.handlers.onBreak(msg);
      break;
    case 'elim':
      if (net.handlers.onElim) net.handlers.onElim(msg);
      break;
    case 'emote':
      if (net.handlers.onEmote) net.handlers.onEmote(msg);
      break;
    case 'snap':
      if (net.handlers.onSnap) net.handlers.onSnap(msg);
      break;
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
  if (peer) {
    try { peer.destroy(); } catch { /* já destruído */ }
  }
  if (!silent) emitStatus('FORA DA SALA — MODO SOLO.');
}
