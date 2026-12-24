// MUSIC MINI — player YouTube via IFrame API + piso SFX procedural.
// Container do painel fica no DOM o tempo todo, mas o iframe/API do YouTube só
// são criados após clique no botão de música (ou envio da busca): nada toca ao
// carregar a página, no menu, ao iniciar/reiniciar partida ou ao reconectar.
// O botão #music-toggle é o interruptor liga/desliga (.on = ligado); fechar o
// painel esconde via classe (visibility/opacity/transform), nunca display:none,
// pra música continuar tocando enquanto o jogador fecha o painel para jogar.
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

// Host oficial do embed. A variante no-cookie respondia sem origin na primeira
// navegação do iframe e era uma das origens do erro 153; com o src montado à mão
// (origin + enablejsapi na URL) o host oficial é o que fecha o handshake.
const YT_HOST = 'https://www.youtube.com';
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
// Interruptor mestre da música (botão #music-toggle). Nasce SEMPRE desligado:
// nada toca ao carregar a página, entrar no menu, iniciar/reiniciar partida ou
// reconectar — só liga por clique explícito no botão ou envio da busca.
let musicOn = false;
let ytPlayer = null;
let ytReady = false;
// Pedido de play pendente de um clique no botão enquanto o player carrega.
let pendingStart = false;
let pendingInput = '';
// Criação preguiçosa do player: a API e o iframe do YouTube só nascem depois
// do gesto do usuário (antes eram criados no boot, dentro de mountMusic).
let startingPlayer = false;
let playerReadyPromise = null;
let playerReadyResolve = null;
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

// Quantas vezes o player foi recriado para corrigir origem (erro 153). Teto de
// 2: se a origem está certa e o erro persiste, o problema é bloqueio do iframe
// (extensão/rede), não URL — insistir só pisca o painel.
let playerRebuilds = 0;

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

// Src do embed montado à mão. origin e enablejsapi precisam estar já na PRIMEIRA
// navegação: quando o YT.Player cria o iframe sozinho, o src inicial sai sem
// origin e o YouTube responde 153 (origem/referrer ausente) — foi exatamente o
// que acontecia em https://*.vercel.app. Aqui o iframe é construído antes de
// instanciar o player, então a navegação inicial já carrega a origem do site.
function buildEmbedSrc(videoId, origin) {
  const id = VIDEO_ID_RE.test(String(videoId)) ? String(videoId) : FALLBACK_VIDEOS[0].id;
  const params = new URLSearchParams();
  params.set('enablejsapi', '1');
  params.set('playsinline', '1');
  params.set('rel', '0');
  params.set('modestbranding', '1');
  // Autoplay explicitamente desligado no embed: o vídeo só toca por loadVideoById
  // disparado de um gesto do usuário (botão de música ou busca).
  params.set('autoplay', '0');
  if (origin) params.set('origin', origin);
  return `${YT_HOST}/embed/${id}?${params.toString()}`;
}

// Vídeo que o iframe carrega (parado, autoplay=0) quando o usuário liga a
// música: o que o jogador deixou salvo, se for ID direto; senão o primeiro
// fallback. startPlayback cuida do play explícito depois do onReady.
function pickInitialVideoId() {
  const saved = readLastQuery();
  if (saved) {
    const parsed = parseInput(saved);
    if (parsed.kind === 'video') return parsed.id;
  }
  return FALLBACK_VIDEOS[0].id;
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

// Acha o iframe do player em qualquer um dos dois formatos: o nosso (id
// music-player-embed) ou o que o YT.Player criaria por conta própria.
function embedFrame() {
  const owned = document.getElementById('music-player-embed');
  if (owned && owned.tagName === 'IFRAME') return owned;
  const slot = document.getElementById('music-player-frame');
  if (!slot) return null;
  if (slot.tagName === 'IFRAME') return slot;
  const child = slot.querySelector('iframe');
  return child && child.tagName === 'IFRAME' ? child : null;
}

// O YT.Player pode trocar o elemento por outro iframe em versões antigas da API;
// os atributos de política são reaplicados no onReady e num retry curto.
function applyIframePolicy(attempt = 0) {
  const frame = embedFrame();
  if (frame) {
    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    frame.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    frame.setAttribute('allowfullscreen', '');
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
  // Música desligada não gira fallback: reprodução só com autorização do usuário.
  if (!musicOn) return false;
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
  // Erro de player desligado não encadeia nada (nem fila nem fallback).
  if (!musicOn) return;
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
    // 153 = origem/referrer ausente. Com um site http(s) válido, recriar o
    // player com origin explícita resolve; sem origem (file://) não há o que
    // fazer além de avisar.
    if (code === 153 && resolveOrigin() && rebuildPlayerForOrigin()) {
      setStatus('ERRO 153 — RECRIANDO O PLAYER COM A ORIGEM DO SITE…', true);
      return;
    }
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

// Cria o iframe à mão e só então instancia o player. O src nasce com
// enablejsapi + playsinline + origin, então a primeira navegação do iframe já é
// a que o YouTube valida contra o referrer do site — sem isso o embed responde
// 153 e o painel fica morto em produção.
function createYtPlayer() {
  const YT = window.YT;
  if (!YT || !YT.Player) return null;

  const slot = document.getElementById('music-player-frame');
  if (!slot) return null;

  const origin = resolveOrigin();

  const frame = document.createElement('iframe');
  frame.id = 'music-player-embed';
  frame.className = 'music-player-embed';
  frame.title = 'YouTube Mini Player';
  frame.setAttribute('frameborder', '0');
  frame.setAttribute('scrolling', 'no');
  // Política de referrer e permissões antes da navegação: é o par que o YouTube
  // consulta para liberar o embed por origem.
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  frame.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
  frame.setAttribute('allowfullscreen', '');
  frame.src = buildEmbedSrc(pickInitialVideoId(), origin);
  slot.replaceChildren(frame);

  const config = {
    host: YT_HOST,
    events: {
      onReady: (e) => {
        ytPlayer = e.target;
        ytReady = true;
        startingPlayer = false;
        applyIframePolicy();
        if (!musicMuted) ytPlayer.unMute();
        ytPlayer.setVolume(Math.round(musicVolume * 100));
        resolvePlayerReady(true);
        if (pendingInput) {
          const queued = pendingInput;
          pendingInput = '';
          void runSearch(queued, { fromQueue: true });
        } else if (musicOn && pendingStart) {
          pendingStart = false;
          void startPlayback();
        }
      },
      onStateChange: (e) => {
        const state = Number(e?.data);
        // PLAYING (1) é a única prova de que o ID atual tocou: zera a contagem
        // da rotação para o próximo erro começar a fila do zero e limpa o
        // status de erro que estava grudado na tela.
        if (state === 1) {
          // Rede de segurança contra autoplay do próprio iframe: com a música
          // desligada, qualquer PLAYING é interrompido na hora.
          if (!musicOn) {
            try { ytPlayer?.pauseVideo?.(); } catch { /* player inválido */ }
            try { ytPlayer?.stopVideo?.(); } catch { /* player inválido */ }
            return;
          }
          fallbackTries = 0;
          setStatus('');
        }
      },
      onError: (e) => {
        handlePlayerError(Number(e?.data) || 0);
      }
    }
  };

  // O host e a origin também vão no config: quando o player adota um iframe já
  // existente a API ignora width/height, mas mantém esses campos para o
  // postMessage de origem.
  if (origin) config.origin = origin;

  const player = new YT.Player(frame, config);
  applyIframePolicy();
  return player;
}

// Um erro 153 com origem válida normalmente é iframe criado sem origin (aba
// antiga, cache de build velho). Recriar o player uma vez resolve sem recarregar
// a página; depois disso o bloqueio é externo e insistir só pisca o painel.
function rebuildPlayerForOrigin() {
  if (playerRebuilds >= 2) return false;
  playerRebuilds += 1;
  try {
    ytPlayer?.destroy?.();
  } catch {
    // player já destruído/inválido: o iframe é substituído logo abaixo.
  }
  ytPlayer = null;
  ytReady = false;
  const created = createYtPlayer();
  return Boolean(created);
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

const ORIGIN_ERR = 'ERRO 153: ABRA O JOGO POR http:// OU https:// (Vercel ou npm run serve) — file:// NÃO TEM ORIGEM.';
const YT_UNAVAILABLE = 'YOUTUBE INDISPONÍVEL — SEM REDE OU BLOQUEADO PELO NAVEGADOR.';

function resolvePlayerReady(ok) {
  const resolve = playerReadyResolve;
  playerReadyResolve = null;
  playerReadyPromise = null;
  if (resolve) resolve(ok);
}

function failPlayer(message) {
  startingPlayer = false;
  pendingInput = '';
  pendingStart = false;
  setStatus(message, true);
  resolvePlayerReady(false);
}

function startPlayerCreation() {
  startingPlayer = true;
  void loadYouTubeApi()
    .then(() => {
      if (!ytPlayer) {
        // ytReady só vira true no onReady; guarda a instância já aqui para o
        // whenPlayerReady não recriar o player enquanto ele carrega.
        const created = createYtPlayer();
        if (!created) {
          failPlayer(YT_UNAVAILABLE);
          return;
        }
        ytPlayer = created;
      }
    })
    .catch(() => failPlayer(YT_UNAVAILABLE));
}

// Garante API + iframe + YT.Player criados sob um gesto do usuário. Só é
// chamada por turnMusicOn/submitSearch — nunca no boot.
function whenPlayerReady() {
  if (ytPlayer && ytReady) return Promise.resolve(true);
  if (!resolveOrigin()) {
    setStatus(ORIGIN_ERR, true);
    return Promise.resolve(false);
  }
  if (!playerReadyPromise) {
    playerReadyPromise = new Promise((resolve) => { playerReadyResolve = resolve; });
  }
  if (!startingPlayer && !ytPlayer) startPlayerCreation();
  return playerReadyPromise;
}

// Reprodução explícita: só entra por clique no botão de música ou envio da
// busca. Toca o último termo salvo, se houver; senão o mix padrão. Nunca é
// chamada no boot, no menu, em start/restart de partida nem em reconexão.
async function startPlayback() {
  if (!musicOn) return false;
  const saved = readLastQuery();
  if (saved) {
    const parsed = parseInput(saved);
    if (parsed.kind === 'video' && playVideo(parsed.id)) {
      lastPlayback = { kind: 'video', id: parsed.id, label: saved };
      setStatus(`TOCANDO VÍDEO ${parsed.id}`);
      return true;
    }
    if (parsed.kind === 'playlist' && playPlaylist(parsed.id)) {
      lastPlayback = { kind: 'playlist', id: parsed.id, label: saved };
      setStatus('TOCANDO PLAYLIST');
      return true;
    }
    if (parsed.kind === 'text') {
      setStatus(`PROCURANDO: ${saved}`);
      const ids = await searchVideoIds(saved);
      if (!musicOn) return false;
      if (ids.length && playFromCandidates(ids, saved)) {
        setStatus(`TOCANDO: ${saved}`);
        return true;
      }
    }
  }
  if (!musicOn) return false;
  setStatus(`PROCURANDO: ${DEFAULT_QUERY}`);
  const ids = await searchVideoIds(DEFAULT_QUERY);
  if (!musicOn) return false;
  if (ids.length && playFromCandidates(ids, DEFAULT_QUERY)) {
    setStatus(`TOCANDO: ${DEFAULT_QUERY}`);
    return true;
  }
  return playFallback('busca automática indisponível');
}

// Desliga a reprodução de verdade: pausa, para, limpa fila e fallback. O
// iframe permanece montado (parado) para religar rápido no próximo clique;
// nada recomeça sozinho.
function stopPlayback() {
  pendingInput = '';
  pendingStart = false;
  searchQueue = [];
  searchQueueLabel = '';
  fallbackTries = 0;
  if (ytPlayer && ytReady) {
    try { ytPlayer.pauseVideo?.(); } catch { /* player recém-destruído */ }
    try { ytPlayer.stopVideo?.(); } catch { /* player recém-destruído */ }
  }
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
  return submitSearch(term);
}

// Busca é ação explícita do usuário: liga o interruptor, abre o painel e, se o
// player ainda não existe, guarda o termo para o onReady tocar assim que abrir.
function submitSearch(raw) {
  const value = String(raw || '').trim();
  if (parseInput(value).kind === 'empty') {
    setStatus('DIGITE UM LINK, UM ID OU UM TERMO DE BUSCA.', true);
    return Promise.resolve({ ok: false, reason: 'empty' });
  }
  setMusicOn(true);
  setMusicOpen(true);
  pendingStart = false;
  if (ytReady) return runSearch(value);
  pendingInput = value;
  setStatus('CARREGANDO PLAYER…');
  return whenPlayerReady().then((ok) => {
    if (!ok) return { ok: false, reason: 'player-unavailable' };
    return { ok: true, queued: true };
  });
}

function bindMusic() {
  if (els.toggle) els.toggle.addEventListener('click', () => toggleMusic());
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
      void submitSearch(els.searchInput ? els.searchInput.value : '');
    });
  }
}

// Estado ligado/desligado visível no botão: classe .on (CSS existente),
// aria-pressed e title/aria-label explícitos.
function setMusicOn(value) {
  musicOn = Boolean(value);
  if (!els.toggle) return;
  els.toggle.classList.toggle('on', musicOn);
  els.toggle.setAttribute('aria-pressed', String(musicOn));
  els.toggle.setAttribute('aria-label', musicOn ? 'Música ligada — clique para desligar' : 'Música desligada — clique para ligar');
  els.toggle.title = musicOn ? 'Música ligada (clique para desligar)' : 'Música desligada (clique para ligar)';
}

function toggleMusic() {
  if (musicOn) turnMusicOff();
  else turnMusicOn();
}

// Clique que liga: único caminho que cria o player do YouTube e dá play.
function turnMusicOn() {
  if (musicOn) return;
  setMusicOn(true);
  setMusicOpen(true);
  if (pendingInput) {
    // Já existe uma busca do usuário na fila; o onReady toca aquele termo.
    pendingStart = false;
    return;
  }
  if (ytReady) {
    pendingStart = false;
    void startPlayback();
    return;
  }
  pendingStart = true;
  setStatus('CARREGANDO PLAYER…');
  void whenPlayerReady().then((ok) => {
    if (ok) return;
    pendingStart = false;
    setMusicOn(false);
  });
}

// Clique que desliga: interrompe a reprodução e não deixa nada recomeçar.
function turnMusicOff() {
  setMusicOn(false);
  stopPlayback();
  setStatus('MÚSICA DESLIGADA');
}

export function setMusicOpen(value) {
  open = Boolean(value);
  if (els.panel) els.panel.classList.toggle('music-panel-closed', !open);
  if (els.toggle) {
    // .on indica música LIGADA (não painel aberto); o estado do painel vai no
    // aria-expanded. Abrir/fechar o painel nunca inicia reprodução.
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
  if (els.toggle) els.toggle.setAttribute('aria-expanded', String(open));
  // Interruptor nasce desligado; nada de API/iframe/YouTube até o clique.
  setMusicOn(false);
  if (open) {
    // file:// tem origin "null": o YouTube responde 153. Só avisa; o player
    // nem será criado nesse caso (whenPlayerReady recusa sem origin).
    setStatus(resolveOrigin() ? 'MÚSICA DESLIGADA — CLIQUE NO BOTÃO DE MÚSICA PARA TOCAR.' : ORIGIN_ERR, true);
  }
}

export function getMusicState() {
  return {
    open,
    musicOn,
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
  start: () => turnMusicOn(),
  stop: () => turnMusicOff(),
  isOn: () => musicOn,
  setMusicVolume,
  getMusicVolume,
  setMusicMuted,
  setSfxVolume,
  getSfxVolume,
  audio,
  searchMusic,
  playVideo: (id) => {
    if (!playVideo(id)) return false;
    setMusicOn(true);
    return true;
  },
  parseInput,
  getState: getMusicState,
  getFallbacks: () => FALLBACK_VIDEOS.map((video) => ({ ...video })),
  playNextFallback: (reason) => {
    setMusicOn(true);
    return playFallback(reason || 'manual');
  },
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
