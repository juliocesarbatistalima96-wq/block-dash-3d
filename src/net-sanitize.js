// src/net-sanitize.js
// Validação dos pacotes do multiplayer P2P. Módulo puro (sem peerjs, sem DOM)
// para poder ser verificado isoladamente em Node.
//
// Todo pacote que chega pelo DataChannel é não confiável. O host valida o que
// vem do cliente e usa o slot do peer (nunca o slot declarado no pacote); o
// cliente valida o que vem do host. Campo numérico fora de faixa derruba o
// pacote; campo opcional fora de faixa vira o default. Sem isso um pacote
// corrompido ou malicioso propaga NaN/valores absurdos para a física e a UI.

const MAX_NAME_LEN = 40;
const MAX_SKIN_LEN = 32;
const MAX_ID_LEN = 64;
const MAX_EMOJI_LEN = 8;
const MAX_BOX_INDEX = 4095;
const COORD_LIMIT = 250;
const SPEED_LIMIT = 150;
const TIME_LIMIT = 86400 * 7;
const SKIN_RE = /^[a-z0-9_-]+$/i;
const NAME_RE = /^[A-Za-z0-9_]+$/;
const CAUSE_SET = new Set(['void', 'laser', 'hazard', 'fence']);

function finiteIn(value, limit) {
  return typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= limit;
}

// Devolve o próprio inteiro quando está na faixa, ou null quando não está.
// O valor (e não um booleano) é o que os saneadores atribuem ao campo limpo.
export function intIn(value, min, max) {
  if (typeof value !== 'number' || !Number.isInteger(value)) return null;
  return value >= min && value <= max ? value : null;
}

function shortString(value, maxLen, pattern = null) {
  if (typeof value !== 'string' || value.length === 0 || value.length > maxLen) return null;
  if (pattern && !pattern.test(value)) return null;
  return value;
}

export function sanitizeSkin(value) {
  return shortString(value, MAX_SKIN_LEN, SKIN_RE);
}

export function sanitizeMotion(msg) {
  if (!msg || typeof msg !== 'object') return null;
  if (!finiteIn(msg.x, COORD_LIMIT) || !finiteIn(msg.y, COORD_LIMIT) || !finiteIn(msg.z, COORD_LIMIT * 2)) {
    return null;
  }
  return {
    x: msg.x,
    y: msg.y,
    z: msg.z,
    vx: finiteIn(msg.vx, SPEED_LIMIT) ? msg.vx : 0,
    vy: finiteIn(msg.vy, SPEED_LIMIT) ? msg.vy : 0,
    vz: finiteIn(msg.vz, SPEED_LIMIT) ? msg.vz : 0,
    dashing: msg.dashing === true,
    alive: msg.alive !== false,
    run: finiteIn(msg.run, 30) ? Math.max(0, msg.run) : 0,
    grounded: msg.grounded === true,
    facing: finiteIn(msg.facing, Math.PI * 4) ? msg.facing : 0,
    skin: sanitizeSkin(msg.skin) || undefined
  };
}

export function sanitizeEntity(raw, maxPlayers) {
  const motion = sanitizeMotion(raw);
  if (!motion) return null;
  const slot = intIn(raw.slot, 0, maxPlayers - 1);
  if (slot == null) return null;
  const id = shortString(raw.id, MAX_ID_LEN);
  return id ? { slot, id, ...motion } : { slot, ...motion };
}

export function sanitizeScores(raw, maxPlayers) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const out = {};
  let n = 0;
  for (const [key, value] of Object.entries(raw)) {
    if (n >= maxPlayers) break;
    const slot = intIn(Number(key), 0, maxPlayers - 1);
    const wins = intIn(value, 0, 999999);
    if (slot != null && wins != null) {
      out[slot] = wins;
      n += 1;
    }
  }
  return out;
}

export function sanitizeClientState(msg) {
  const motion = sanitizeMotion(msg);
  if (!motion) return null;
  const seq = intIn(msg.seq, 0, 0x7fffffff);
  if (seq == null) return null;
  return { type: 'state', seq, ...motion };
}

export function sanitizeBreak(msg) {
  const wallSeq = intIn(msg.wallSeq, 1, 0x7fffffff);
  const boxIndex = intIn(msg.boxIndex, 0, MAX_BOX_INDEX);
  if (wallSeq == null || boxIndex == null) return null;
  return { type: 'break', wallSeq, boxIndex };
}

export function sanitizeEmote(msg, slot) {
  if (slot == null) return null;
  const emoji = shortString(msg.emoji, MAX_EMOJI_LEN);
  if (emoji == null) return null;
  return { type: 'emote', slot, emoji };
}

export function sanitizeElim(msg, slot) {
  if (slot == null) return null;
  const id = shortString(msg.id, MAX_ID_LEN);
  const out = { type: 'elim', slot, cause: CAUSE_SET.has(msg.cause) ? msg.cause : 'void' };
  if (id) out.id = id;
  return out;
}

export function sanitizeSpawn(msg) {
  const name = shortString(msg.name, MAX_NAME_LEN, NAME_RE);
  const wave = intIn(msg.wave, 1, 9999);
  const speed = finiteIn(msg.speed, SPEED_LIMIT) ? Math.max(0, msg.speed) : null;
  const seq = intIn(msg.seq, 1, 0x7fffffff);
  const t = finiteIn(msg.t, TIME_LIMIT) && msg.t >= 0 ? msg.t : null;
  if (name == null || wave == null || speed == null || seq == null || t == null) return null;
  return { type: 'spawn', name, wave, speed, seq, t };
}

export function sanitizeStart(msg, maxPlayers = 16) {
  const seed = intIn(msg.seed, 0, 0xffffffff);
  if (seed == null) return null;
  const humans = [];
  if (Array.isArray(msg.humans)) {
    for (const slot of msg.humans.slice(0, maxPlayers)) {
      if (intIn(slot, 0, maxPlayers - 1) != null && !humans.includes(slot)) humans.push(slot);
    }
  }
  return { type: 'start', seed, humans, scores: sanitizeScores(msg.scores, maxPlayers) };
}

export function sanitizeWin(msg, maxPlayers = 16) {
  const slot = intIn(msg.slot, 0, maxPlayers - 1);
  if (slot == null) return null;
  const out = { type: 'win', slot, scores: sanitizeScores(msg.scores, maxPlayers) };
  const id = shortString(msg.id, MAX_ID_LEN);
  if (id) out.id = id;
  return out;
}

export function sanitizeSnap(msg, maxPlayers = 16) {
  const seq = intIn(msg.seq, 0, 0x7fffffff);
  const t = finiteIn(msg.t, TIME_LIMIT) && msg.t >= 0 ? msg.t : null;
  if (seq == null || t == null) return null;
  const p = [];
  if (Array.isArray(msg.p)) {
    for (const raw of msg.p.slice(0, maxPlayers)) {
      const e = sanitizeEntity(raw, maxPlayers);
      if (e) p.push(e);
    }
  }
  return { type: 'snap', seq, t, p };
}

export function sanitizeLobby(msg, maxPlayersDefault = 16) {
  const maxPlayers = intIn(msg.max, 2, 64) ?? maxPlayersDefault;
  const slots = {};
  if (msg.slots && typeof msg.slots === 'object' && !Array.isArray(msg.slots)) {
    let n = 0;
    for (const [peerId, slot] of Object.entries(msg.slots)) {
      if (n >= maxPlayers) break;
      if (intIn(slot, 1, maxPlayers - 1) != null && typeof peerId === 'string' && peerId.length <= MAX_ID_LEN) {
        slots[peerId] = slot;
        n += 1;
      }
    }
  }
  const count = intIn(msg.count, 1, maxPlayers) ?? 1 + Object.keys(slots).length;
  return { type: 'lobby', count, max: maxPlayers, slots, scores: sanitizeScores(msg.scores, maxPlayers) };
}

export function sanitizeWelcome(msg, maxPlayersDefault = 16) {
  const slot = intIn(msg.slot, 0, 63);
  if (slot == null) return null;
  const maxPlayers = intIn(msg.maxPlayers, 2, 64) ?? maxPlayersDefault;
  return { type: 'welcome', slot, maxPlayers };
}
