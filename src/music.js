// MUSIC MINI — player YouTube via IFrame API + piso SFX procedural.
// Container do player montado no DOM o tempo todo; fechamento do painel esconde
// via classe (visibility/opacity/transform), nunca display:none, pra música
// continuar tocando enquanto o jogador fecha o painel para jogar.
//
// Reprodução: ID de vídeo, URL do YouTube (watch/shorts/live/embed/youtu.be),
// ID de playlist (list=) ou termo de texto. Busca por texto não existe mais na
// IFrame API (listType:'search' foi descontinuado e passou a dar erro 150/153),
// então o termo é resolvido em runtime por instâncias públicas do Piped, sem
// chave e sem backend. Se a cadeia inteira falhar, cai em vídeos/pools fixos
// verificados — nunca em tela morta.

import { audio } from './audio.js';

const MUSIC_VOL_KEY = 'bd3d.music.volume';
const SFX_VOL_KEY = 'bd3d.sfx.volume';
const OPEN_KEY = 'bd3d.music.open';
const LAST_QUERY_KEY = 'bd3d.music.lastQuery';

// Host no-cookie: o embed não grava cookie de rastreio até o play e reduz
// bloqueio por política de privacidade/extensão.
const YT_HOST = 'https://www.youtube-nocookie.com';
const YT_SRC = 'https://www.youtube.com/iframe_api';

const DEFAULT_QUERY = 'funk mix';

// Ordem = preferência. A rotação avança a cada erro 100/101/150, então cada
// entrada é uma tentativa independente: um ID morto custa uma volta, não a
// playlist inteira.
//
// PATCH 14/12/2026: K4DyBUG242c ("On & On") e 3nQNiWdeH2Q ("Heroes Tonight")
// foram checados agora — oEmbed 200 e youtubei/v1/player devolve videoDetails
// com título/autor, ou seja, tocam em embed. bM7SZ5SBzyY foi pedido como
// permanente, mas a mesma checagem devolve playabilityStatus LOGIN_REQUIRED
// ("Private video") e o oEmbed responde 403: entra no fim da rotação e é
// pulado automaticamente. jfKfPfyJRdk e 4xDzrJKXOOY seguem como estações
// contínuas. Recheque com:
//   https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json
// 200 = incorpora; 401/403/404 = morre no embed.
const FALLBACK_VIDEOS = [
  { id: 'K4DyBUG242c', label: 'On & On — NCS' },
  { id: '3nQNiWdeH2Q', label: 'Heroes Tonight — NCS' },
  { id: 'jfKfPfyJRdk', label: 'lo-fi hip hop radio' },
  { id: '4xDzrJKXOOY', label: 'synthwave radio' },
  { id: 'bM7SZ5SBzyY', label: 'reserva NCS' }
];

const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const URL_VIDEO_RE =
  /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|live\/|shorts\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i;
const URL_LIST_RE = /[?&]list=([A-Za-z0-9_-]{12,})/;

// Cadeia de resolução sem API key e sem backend. Cada fonte devolve JSON ou
// HTML; extractIds entende os dois e devolve até SEARCH_MAX_IDS candidatos.
//
// PATCH 13/12/2026: a cadeia antiga (pipedapi.kavin.rocks, inv.nadeko.net,
// api.allorigins.win) morreu — os três respondem sem cabeçalho CORS e o browser
// bloqueia o fetch, o que fazia qualquer busca cair no fallback fixo. Instâncias
// abaixo foram medidas abertas (200 + Access-Control-Allow-Origin) no browser:
// o Piped devolve `{items:[{url:"/watch?v=ID"}]}`. O Piped rotaciona hospedagem
// com frequência: ao investigar "busca indisponível", teste a lista com
// `npm run serve` + console antes de mexer em qualquer outra coisa.
const SEARCH_SOURCES = [
  (term) => `https://api.piped.private.coffee/search?q=${encodeURIComponent(term)}&filter=videos`,
  (term) => `https://pipedapi.ducks.party/search?q=${encodeURIComponent(term)}&filter=videos`
];

// 4s por fonte: com duas fontes vivas a busca responde bem antes do usuário
// desistir, e uma fonte morta não trava a cadeia por 10s.
const SEARCH_TIMEOUT_MS = 4000;

let mounted = false;
let open = false;
let ytPlayer = null;
let ytReady = false;
let pendingInput = '';
let musicVolume = 0.85;
let musicMuted = false;
let lastPlayback = { kind: 'none', id: '', label: '' };

// Fila da busca atual: IDs que o Piped devolveu e que ainda não entraram no
// player. handlePlayerError consome daqui antes de apelar para FALLBACK_VIDEOS,
// e o ID que está tocando nunca fica na fila (evita re-tentar o mesmo).
let searchQueue = [];
let searchQueueLabel = '';

// Rotação do fallback fixo: cursor circular + tentativas seguidas sem tocar.
// fallbackTries zera quando o player confirma PLAYING (ou numa busca nova).
let fallbackCursor = 0;
let fallbackTries = 0;

const SEARCH_MAX_IDS = 10;

const els = {};

function readOpen() {
  try {
    return localStorage.getItem(OPEN_KEY) === '1';
  } catch {
    return false;
  }
}

function saveOpen(value) {
  try {
    localStorage.setItem(OPEN_KEY, value ? '1' : '0');
  } catch {
    // file:// sem storage: o player simplesmente não lembra o estado.
  }
}

function readMusicVolume() {
  try {
    const raw = parseFloat(localStorage.getItem(MUSIC_VOL_KEY));
    return Number.isFinite(raw) ? Math.max(0, Math.min(1, raw)) : 0.85;
  } catch {
    return 0.85;
  }
}

function saveMusicVolume(value) {
  try {
    localStorage.setItem(MUSIC_VOL_KEY, String(value));
  } catch {
    // file:// sem storage: o volume vale só para esta sessão.
  }
}

function readSfxVolume() {
  try {
    const raw = parseFloat(localStorage.getItem(SFX_VOL_KEY));
    return Number.isFinite(raw) ? Math.max(0, Math.min(1, raw)) : 1;
  } catch {
    return 1;
  }
}

function saveSfxVolume(value) {
  try {
    localStorage.setItem(SFX_VOL_KEY, String(value));
  } catch {
    // file:// sem storage: o volume vale só para esta sessão.
  }
}

function readLastQuery() {
  try {
    return localStorage.getItem(LAST_QUERY_KEY) || '';
  } catch {
    return '';
  }
}

function saveLastQuery(term) {
  try {
    localStorage.setItem(LAST_QUERY_KEY, term);
  } catch {
    // file:// sem storage: o último termo vale só para esta sessão.
  }
}

// file:// produz origin "null"; mandar isso ao player é justamente o que dispara
// o erro 153. Nesse caso o parâmetro origin é omitido e o referrer fica por conta
// do iframe — o embed só funciona de verdade servido por http(s).
function resolveOrigin() {
  const origin = String(window.location.origin || '');
  if (!origin || origin === 'null' || origin.startsWith('file:')) return '';
  return origin;
}

function setStatus(text, sticky = false) {
  if (!els.status) return;
  els.status.textContent = text;
  els.status.hidden = !text;
  if (els.statusTimer) {
    clearTimeout(els.statusTimer);
    els.statusTimer = 0;
  }
  if (text && !sticky) {
    els.statusTimer = setTimeout(() => {
      if (els.status) els.status.hidden = true;
    }, 2600);
  }
}

// Achata o que o usuário digitou em { kind, id }. kind 'text' é termo de busca.
export function parseInput(raw) {
  const value = String(raw || '').trim();
  if (!value) return { kind: 'empty', id: '' };
  if (VIDEO_ID_RE.test(value)) return { kind: 'video', id: value };
  const listMatch = value.match(URL_LIST_RE);
  if (listMatch && /playlist|list=|music\.youtube\.com/i.test(value)) {
    return { kind: 'playlist', id: listMatch[1] };
  }
  const videoMatch = value.match(URL_VIDEO_RE);
  if (videoMatch) return { kind: 'video', id: videoMatch[1] };
  // "PL..." ou "OLAK5uy_..." colados crus também valem playlist.
  if (/^(PL|UU|OLAK5uy_|RD|FL)[A-Za-z0-9_-]{10,}$/.test(value)) {
    return { kind: 'playlist', id: value };
  }
  return { kind: 'text', id: '' };
}

function fetchWithTimeout(url, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, {
    signal: controller.signal,
    mode: 'cors',
    credentials: 'omit',
    referrerPolicy: 'no-referrer'
  }).finally(() => clearTimeout(timer));
}

// O Piped devolve `{items:[{url:"/watch?v=ID", ...}, ...]}`. Extrai até
// `limit` IDs válidos, sem repetição, na ordem de relevância da resposta.
function pickIdsFromJson(data, limit = SEARCH_MAX_IDS) {
  const ids = [];
  const push = (value) => {
    const id = String(value || '');
    if (ids.length >= limit) return;
    if (VIDEO_ID_RE.test(id) && !ids.includes(id)) ids.push(id);
  };

  if (Array.isArray(data)) {
    for (const item of data) {
      if (ids.length >= limit) break;
      const url = String(item?.url || item?.shortUrl || '');
      const match = url.match(/[?&]v=([A-Za-z0-9_-]{11})/);
      push(match ? match[1] : item?.videoId || item?.id);
    }
    return ids;
  }

  const items = Array.isArray(data?.items) ? data.items : [];
  for (const item of items) {
    if (ids.length >= limit) break;
    const url = String(item?.url || item?.shortUrl || '');
    const match = url.match(/[?&]v=([A-Za-z0-9_-]{11})/);
    push(match ? match[1] : item?.videoId || item?.id);
  }
  return ids;
}

// Aceita JSON ou HTML e devolve a lista inteira (até SEARCH_MAX_IDS). O regex
// cobre o caso em que a instância responde a página de busca em vez de JSON.
function extractIds(body, limit = SEARCH_MAX_IDS) {
  const text = String(body || '').trim();
  if (!text) return [];
  if (text.startsWith('{') || text.startsWith('[')) {
    try {
      const ids = pickIdsFromJson(JSON.parse(text), limit);
      if (ids.length) return ids;
    } catch {
      // proxy devolveu JSON quebrado: cai nos regex abaixo.
    }
  }

  const ids = [];
  const push = (id) => {
    if (ids.length < limit && VIDEO_ID_RE.test(id) && !ids.includes(id)) ids.push(id);
  };
  for (const match of text.matchAll(/"videoId":"([A-Za-z0-9_-]{11})"/g)) push(match[1]);
  for (const match of text.matchAll(/\/watch\?v=([A-Za-z0-9_-]{11})/g)) push(match[1]);
  return ids;
}

// Guarda a fila da busca atual sem o ID que já entrou no player.
function setSearchQueue(ids, label, playingId = '') {
  searchQueue = ids.filter((id) => id !== playingId);
  searchQueueLabel = label || '';
}

// Primeira fonte viva vence: a resposta dela já rende até 10 candidatos, e a
// fila é o que sustenta o auto-avanço em handlePlayerError. Fonte morta ou sem
// CORS é pulada sem travar a cadeia.
async function searchVideoIds(term) {
  for (const source of SEARCH_SOURCES) {
    try {
      const response = await fetchWithTimeout(source(term), SEARCH_TIMEOUT_MS);
      if (!response.ok) continue;
      const ids = extractIds(await response.text());
      if (ids.length) return ids;
    } catch {
      // Fonte fora do ar/CORS bloqueado: tenta a próxima.
    }
  }
  return [];
}

function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT.Player);
  return new Promise((resolve, reject) => {
    const done = () => {
      if (window.YT && window.YT.Player) resolve(window.YT.Player);
      else reject(new Error('youtube-api-not-ready'));
    };
    window.onYouTubeIframeAPIReady = done;
    const script = document.createElement('script');
    script.src = YT_SRC;
    script.async = true;
    script.onerror = () => reject(new Error('youtube-api-error'));
    document.head.appendChild(script);
  });
}

// O YT.Player troca o div pelo iframe mantendo o id. O atributo precisa entrar
// antes da navegação: chamamos já na construção, no onReady e num retry curto,
// porque a troca acontece de forma assíncrona.
function applyIframePolicy(attempt = 0) {
  const frame = document.getElementById('music-player-frame');
  if (frame && frame.tagName === 'IFRAME') {
    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    frame.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    return true;
  }
  if (attempt < 25) setTimeout(() => applyIframePolicy(attempt + 1), 80);
  return false;
}

function setMusicVolume(value) {
  musicVolume = Math.max(0, Math.min(1, Number(value) || 0));
  saveMusicVolume(musicVolume);
  if (ytPlayer && ytReady) {
    // A IFrame API espera inteiro 0..100; fração 0..1 é arredondada aqui.
    ytPlayer.setVolume(Math.round(musicVolume * 100));
    if (musicMuted) ytPlayer.mute();
  }
}

function getMusicVolume() {
  return musicVolume;
}

function setMusicMuted(muted) {
  musicMuted = Boolean(muted);
  if (ytPlayer && ytReady) {
    if (musicMuted) ytPlayer.mute();
    else ytPlayer.unMute();
  }
  if (els.musicMute) els.musicMute.textContent = musicMuted ? '🔇' : '🔊';
}

function setSfxVolume(value) {
  const n = Math.max(0, Math.min(1, Number(value) || 0));
  audio.setVolume(n);
  saveSfxVolume(n);
}

function getSfxVolume() {
  return readSfxVolume();
}

function playVideo(id, { cue = false } = {}) {
  if (!ytPlayer || !ytReady || !VIDEO_ID_RE.test(String(id))) return false;
  try {
    if (cue) ytPlayer.cueVideoById(id);
    else ytPlayer.loadVideoById(id);
    return true;
  } catch {
    return false;
  }
}

function playPlaylist(id, { cue = false } = {}) {
  if (!ytPlayer || !ytReady || !id) return false;
  try {
    if (cue) ytPlayer.cuePlaylist({ list: id, listType: 'playlist' });
    else ytPlayer.loadPlaylist({ list: id, listType: 'playlist' });
    return true;
  } catch {
    return false;
  }
}

function playFallback(reason, { cue = false } = {}) {
  if (!ytPlayer || !ytReady) return false;
  if (fallbackTries >= FALLBACK_VIDEOS.length) {
    // Sem reset aqui: só PLAYING ou uma busca nova zeram a contagem. Assim o
    // player parado num ID morto não recarrega a lista inteira a cada erro.
    setStatus(`${reason} — FALLBACK ESGOTADO: NENHUM VÍDEO TOCOU.`, true);
    return false;
  }

  const pick = FALLBACK_VIDEOS[fallbackCursor % FALLBACK_VIDEOS.length];
  fallbackCursor = (fallbackCursor + 1) % FALLBACK_VIDEOS.length;
  fallbackTries += 1;

  if (!playVideo(pick.id, { cue })) return false;
  lastPlayback = { kind: 'fallback', id: pick.id, label: pick.label };
  setStatus(`${reason} — tentando ${pick.label}`, true);
  return true;
}

// Erros que significam "este vídeo não toca em embed": 100 (não existe ou é
// privado), 101 e 150 (dono bloqueou incorporação). 153 é origem/referrer
// ausente e não se resolve trocando de ID; 2 e 5 são player/navegador.
const RECOVERABLE_ERRORS = new Set([100, 101, 150]);

function handlePlayerError(code) {
  const hints = {
    2: 'ID de vídeo inválido.',
    5: 'player HTML5 indisponível neste navegador.',
    100: 'vídeo não encontrado ou privado.',
    101: 'o dono não permite incorporação.',
    150: 'o dono não permite incorporação.',
    153: 'origem/referrer ausente — sirva o jogo por http:// (file:// não funciona).'
  };
  const hint = `YOUTUBE ERRO ${code}: ${hints[code] || 'falha de reprodução.'}`;

  if (!RECOVERABLE_ERRORS.has(code)) {
    setStatus(hint, true);
    return;
  }

  // 1º: próximo candidato da busca atual, na ordem em que o Piped devolveu.
  // O laço cobre o caso raro de loadVideoById lançar: o candidato queimado sai
  // da fila e o seguinte entra, sem pular direto para o fallback fixo.
  while (searchQueue.length) {
    const nextId = searchQueue.shift();
    if (playVideo(nextId)) {
      lastPlayback = { kind: 'search', id: nextId, label: searchQueueLabel };
      setStatus(`ERRO ${code} — PRÓXIMO RESULTADO DA BUSCA (${searchQueue.length} NA FILA)`, true);
      return;
    }
  }

  // 2º: rotação do fallback fixo, uma entrada por erro.
  if (playFallback(`ERRO ${code}`)) return;

  setStatus(`${hint} — SEM CANDIDATOS NA FILA E FALLBACK ESGOTADO.`, true);
}

function createYtPlayer() {
  const YT = window.YT;
  if (!YT || !YT.Player) return null;

  const origin = resolveOrigin();
  const config = {
    width: '100%',
    height: '155',
    host: YT_HOST,
    playerVars: {
      autoplay: 0,
      controls: 1,
      modestbranding: 1,
      rel: 0,
      playsinline: 1,
      enablejsapi: 1
    },
    events: {
      onReady: (e) => {
        ytPlayer = e.target;
        ytReady = true;
        applyIframePolicy();
        if (!musicMuted) ytPlayer.unMute();
        ytPlayer.setVolume(Math.round(musicVolume * 100));
        if (pendingInput) {
          const queued = pendingInput;
          pendingInput = '';
          void runSearch(queued, { fromQueue: true });
        } else {
          void loadInitial();
        }
      },
      onStateChange: (e) => {
        // Play/pause/next são do player nativo; nada a reafirmar aqui. PLAYING
        // (1) é a única prova de que o ID atual tocou: zera a contagem da
        // rotação para o próximo erro começar a fila do zero.
        if (Number(e?.data) === 1) fallbackTries = 0;
      },
      onError: (e) => {
        // 150/153 vêm de embed sem referrer ou vídeo restrito; o painel segue
        // montado pra próxima tentativa não perder o iframe.
        handlePlayerError(Number(e?.data) || 0);
      }
    }
  };

  // Sem origin em file:// (origin "null" vira erro 153). Com http(s), origin e
  // playerVars.origin viajam no src do iframe e destravam o embed.
  if (origin) {
    config.origin = origin;
    config.playerVars.origin = origin;
  }

  const player = new YT.Player('music-player-frame', config);
  applyIframePolicy();
  return player;
}

// Enfileira os candidatos e tenta tocar o primeiro que o player aceitar.
// Devolve o ID que entrou, ou '' se nenhum carregou. Queue = ids sem o que
// tocou, na ordem do Piped, pronta para handlePlayerError consumir.
function playFromCandidates(ids, label, { cue = false } = {}) {
  setSearchQueue(ids, label, '');
  while (searchQueue.length) {
    const nextId = searchQueue.shift();
    if (playVideo(nextId, { cue })) {
      lastPlayback = { kind: 'search', id: nextId, label };
      return nextId;
    }
  }
  return '';
}

// Carregamento inicial: última escolha do usuário, se houver; senão o mix padrão.
// Usa cue (carrega sem apertar play) — autoplay nunca é forçado.
async function loadInitial() {
  if (!ytPlayer || !ytReady) return;

  const saved = readLastQuery();
  if (saved) {
    const parsed = parseInput(saved);
    if (parsed.kind === 'video' && playVideo(parsed.id, { cue: true })) {
      lastPlayback = { kind: 'video', id: parsed.id, label: saved };
      return;
    }
    if (parsed.kind === 'playlist' && playPlaylist(parsed.id, { cue: true })) {
      lastPlayback = { kind: 'playlist', id: parsed.id, label: saved };
      return;
    }
    if (parsed.kind === 'text') {
      const ids = await searchVideoIds(saved);
      if (ids.length && playFromCandidates(ids, saved, { cue: true })) {
        setStatus(`MIX: ${saved}`);
        return;
      }
    }
  }

  const ids = await searchVideoIds(DEFAULT_QUERY);
  if (ids.length && playFromCandidates(ids, DEFAULT_QUERY, { cue: true })) {
    setStatus(`MIX: ${DEFAULT_QUERY}`);
    return;
  }

  playFallback('busca automática indisponível', { cue: true });
}

async function runSearch(raw, { fromQueue = false } = {}) {
  const value = String(raw || '').trim();
  const parsed = parseInput(value);
  // Intenção nova do jogador zera a contagem da rotação de fallback; a fila é
  // trocada logo abaixo, no ramo que ela alimenta.
  fallbackTries = 0;

  if (parsed.kind === 'empty') {
    setStatus('DIGITE UM LINK, UM ID OU UM TERMO DE BUSCA.', true);
    return { ok: false, reason: 'empty' };
  }

  if (parsed.kind === 'video') {
    saveLastQuery(value);
    // A fila de uma busca por termo sobrevive quando o pendingInput é só o
    // shell do primeiro candidato: nesse caso o ID entrou pelo fromQueue.
    if (!fromQueue) setSearchQueue([], '');
    if (!ytReady) {
      pendingInput = value;
      setStatus('PLAYER AINDA CARREGANDO — O VÍDEO ENTRA ASSIM QUE ELE ABRIR.', true);
      return { ok: true, kind: 'video', id: parsed.id, queued: true };
    }
    if (playVideo(parsed.id)) {
      lastPlayback = { kind: 'video', id: parsed.id, label: value };
      setStatus(`TOCANDO VÍDEO ${parsed.id}`);
      return { ok: true, kind: 'video', id: parsed.id };
    }
    setStatus('NÃO CONSEGUI CARREGAR ESSE VÍDEO — TENTE OUTRO ID OU LINK.', true);
    return { ok: false, reason: 'load-failed' };
  }

  if (parsed.kind === 'playlist') {
    saveLastQuery(value);
    setSearchQueue([], '');
    if (!ytReady) {
      pendingInput = value;
      setStatus('PLAYER AINDA CARREGANDO — A PLAYLIST ENTRA ASSIM QUE ELE ABRIR.', true);
      return { ok: true, kind: 'playlist', id: parsed.id, queued: true };
    }
    if (playPlaylist(parsed.id)) {
      lastPlayback = { kind: 'playlist', id: parsed.id, label: value };
      setStatus('TOCANDO PLAYLIST');
      return { ok: true, kind: 'playlist', id: parsed.id };
    }
    setStatus('NÃO CONSEGUI CARREGAR ESSA PLAYLIST — TENTE OUTRO LINK.', true);
    return { ok: false, reason: 'load-failed' };
  }

  // Termo livre: sem API key, resolve os primeiros candidatos por endpoint público.
  saveLastQuery(value);
  setStatus(`PROCURANDO: ${value}`);
  const ids = await searchVideoIds(value);
  if (ids.length) {
    if (ytReady) {
      const played = playFromCandidates(ids, value);
      if (played) {
        setStatus(`TOCANDO: ${value}`);
        return { ok: true, kind: 'search', id: played, candidates: ids.length };
      }
    } else if (!fromQueue) {
      // A fila fica montada para quando o player abrir; o ID que entrar no
      // pendingInput já sai dela, então handlePlayerError avança para os
      // próximos sem repetir este.
      setSearchQueue(ids, value, ids[0]);
      pendingInput = `https://www.youtube.com/watch?v=${ids[0]}`;
      return { ok: true, kind: 'search', id: ids[0], queued: true, candidates: ids.length };
    }
  }

  playFallback('busca por texto indisponível sem API key');
  return { ok: false, reason: 'search-unavailable' };
}

export function searchMusic(term) {
  return runSearch(term);
}

function bindMusic() {
  if (els.toggle) els.toggle.addEventListener('click', () => setMusicOpen(!open));
  if (els.close) els.close.addEventListener('click', () => setMusicOpen(false));
  if (els.musicVol) {
    els.musicVol.addEventListener('input', () => {
      setMusicVolume(Number(els.musicVol.value) / 100);
    });
  }
  if (els.musicMute) {
    els.musicMute.addEventListener('click', () => setMusicMuted(!musicMuted));
  }
  if (els.sfxVol) {
    els.sfxVol.addEventListener('input', () => {
      setSfxVolume(Number(els.sfxVol.value) / 100);
    });
  }
  if (els.searchForm) {
    els.searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      searchMusic(els.searchInput ? els.searchInput.value : '');
    });
  }
}

export function setMusicOpen(value) {
  open = Boolean(value);
  if (els.panel) els.panel.classList.toggle('music-panel-closed', !open);
  if (els.toggle) {
    els.toggle.classList.toggle('on', open);
    els.toggle.setAttribute('aria-expanded', String(open));
  }
  saveOpen(open);
  return open;
}

export function mountMusic() {
  if (mounted) return;
  const panel = document.getElementById('music-panel');
  const toggle = document.getElementById('music-toggle');
  if (!panel || !toggle) return;
  mounted = true;

  els.panel = panel;
  els.toggle = toggle;
  els.close = document.getElementById('music-close');
  els.musicVol = document.getElementById('music-vol');
  els.musicMute = document.getElementById('music-mute');
  els.sfxVol = document.getElementById('sfx-vol');
  els.searchForm = document.getElementById('music-search-form');
  els.searchInput = document.getElementById('music-search-input');
  els.status = document.getElementById('music-status');

  musicVolume = readMusicVolume();
  if (els.musicVol) els.musicVol.value = String(Math.round(musicVolume * 100));
  if (els.musicMute) els.musicMute.textContent = musicMuted ? '🔇' : '🔊';

  bindMusic();

  open = readOpen();
  if (els.panel) els.panel.classList.toggle('music-panel-closed', !open);
  if (els.toggle) {
    els.toggle.classList.toggle('on', open);
    els.toggle.setAttribute('aria-expanded', String(open));
  }

  if (!resolveOrigin()) {
    setStatus('file:// BLOQUEIA O EMBED DO YOUTUBE (ERRO 153) — ABRA POR http:// OU https://.', true);
  }

  void loadYouTubeApi()
    .then(() => createYtPlayer())
    .catch(() => {
      // API do YouTube indisponível: painel fica montado sem fonte; o slider SFX
      // continua funcionando e a busca reage quando o player estiver pronto.
      setStatus('YOUTUBE INDISPONÍVEL — SEM REDE OU BLOQUEADO PELO NAVEGADOR.', true);
    });
}

export function getMusicState() {
  return {
    open,
    musicVolume,
    musicMuted,
    ytReady,
    ytPlayerCreated: Boolean(ytPlayer),
    origin: resolveOrigin(),
    lastQuery: readLastQuery(),
    lastPlayback,
    searchQueue: [...searchQueue],
    searchQueueLabel,
    fallback: { cursor: fallbackCursor, tries: fallbackTries, size: FALLBACK_VIDEOS.length }
  };
}

window.BlockDashMusic = {
  open: () => setMusicOpen(true),
  close: () => setMusicOpen(false),
  isOpen: () => !els.panel?.classList.contains('music-panel-closed'),
  setMusicVolume,
  getMusicVolume,
  setMusicMuted,
  setSfxVolume,
  getSfxVolume,
  audio,
  searchMusic,
  playVideo: (id) => playVideo(id),
  parseInput,
  getState: getMusicState,
  getFallbacks: () => FALLBACK_VIDEOS.map((video) => ({ ...video })),
  playNextFallback: (reason) => playFallback(reason || 'manual'),
  handlePlayerError: (code) => handlePlayerError(Number(code) || 0)
};

// ESC fecha o player sem pausar a partida nem a música em reprodução.
window.addEventListener(
  'keydown',
  (event) => {
    if (event.key !== 'Escape') return;
    if (!els.panel || els.panel.classList.contains('music-panel-closed')) return;
    event.stopPropagation();
    event.preventDefault();
    setMusicOpen(false);
  },
  true
);
