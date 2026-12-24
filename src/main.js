// BLOCK DASH 3D — jogo completo, Vite + Three.js + Web Audio procedural.
// Física em passo fixo (1/120 s), personagem bean, 15 bots, paredes infinitas.

import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { ARENA, PHYS, WAVE, BOT_COLORS, STORAGE, PLAYER_SKINS, BOT_SKINS, wavePace } from './constants.js';
import { audio } from './audio.js';
import { createBean, updateBean, syncShadow, applyBeanSkin, createNameTag, showBeanEmote, renderSkinThumbnails } from './character.js';
import { buildArena } from './arena.js';
import { pickPattern, buildPattern, createSeededRng } from './waves.js';
import { createBotAI } from './bot-ai.js';
import { createPhysics } from './physics.js';
import { createParticles } from './particles.js';
import { mountMusic } from './music.js';
import {
  net,
  netOnHandlers,
  netCreateRoom,
  netJoinRoom,
  netLeave,
  netSendToHost,
  netSendStateToHost,
  netBroadcast,
  netBroadcastSnap,
  netHumanSlots,
  normalizeRoomCode
} from './net.js';
import { MAX_PLAYERS } from './net-sanitize.js';

// ───────────────────────────── Perfil gráfico ─────────────────────────────
// Celular nasce no BAIXO e desktop no ALTO; o botão da pausa cicla os três e a
// escolha fica salva em localStorage. O passo fixo de física acompanha o perfil
// (1/90 no BAIXO, 1/120 nos outros) e a densidade de bots vem do perfil do boot.
const isMobile = window.matchMedia('(pointer: coarse)').matches;

const QUALITY = {
  low: {
    id: 'low',
    label: 'BAIXO',
    pixelRatio: 1.25,
    shadows: 'off',
    shadowSize: 0,
    particles: 0.45,
    bloom: 0.3,
    fixed: 1 / 90,
    bots: 8
  },
  medium: {
    id: 'medium',
    label: 'MÉDIO',
    pixelRatio: 1.5,
    shadows: 'basic',
    shadowSize: 512,
    particles: 0.8,
    bloom: 0.4,
    fixed: 1 / 120,
    bots: 15
  },
  high: {
    id: 'high',
    label: 'ALTO',
    pixelRatio: 2,
    shadows: 'soft',
    shadowSize: 2048,
    particles: 1,
    bloom: 0.42,
    fixed: 1 / 120,
    bots: 15
  }
};
const QUALITY_ORDER = ['low', 'medium', 'high'];

function readQualityId() {
  try {
    const saved = localStorage.getItem(STORAGE.quality);
    if (QUALITY_ORDER.includes(saved)) return saved;
  } catch {
    /* sem storage: cai no padrão do tipo de ponteiro */
  }
  return isMobile ? 'low' : 'high';
}

let qualityId = readQualityId();
const quality = () => QUALITY[qualityId];

const bootQuality = quality();
const BOT_COUNT = bootQuality.bots;

let FIXED = bootQuality.fixed;

// Shake de câmera, FOV kick e bloom são os três efeitos que mais pesam para
// quem pediu menos movimento: uma escala só governa os três.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function motionScale() {
  return reduceMotion.matches ? 0.25 : 1;
}

// ───────────────────────────── Renderer ─────────────────────────────
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  // Antialias custa caro em GPU de celular; o BAIXO do touch abre mão dele.
  antialias: !isMobile,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(bootQuality.pixelRatio, window.devicePixelRatio || 1));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = bootQuality.shadows !== 'off';
renderer.shadowMap.type =
  bootQuality.shadows === 'basic' ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
// Exposição levemente abaixo de 1.2: o céu azul/roxo e as bordas neon da arena
// já são claros; 1.08 mantém o branco do bloom sem estourar o dourado dos
// quebráveis nem apagar as cores chapadas dos blocos sólidos.
// Exposição 1.08 → 1.0: com o emissivo e a luz direta mais baixos, o ganho
// extra só empurrava o branco das skins para o limiar do bloom.
renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x27308f);
scene.fog = new THREE.FogExp2(0x27308f, 0.0085);

const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.1, 400);

const arenaRefs = buildArena(scene);
const fx = createParticles(scene);
fx.setDensity(bootQuality.particles);

// Fundo/ambiente muda de matiz por onda, acompanhando o céu azul → roxo →
// rosa da arena (o domo cobre a tela; estes valores mandam no fog e no tom do
// horizonte). Valores escolhidos a olho; não são dados de engine.
const WAVE_BG = [
  new THREE.Color(0x27308f), new THREE.Color(0x35258f), new THREE.Color(0x1c3a9e),
  new THREE.Color(0x44229a), new THREE.Color(0x1f3f96), new THREE.Color(0x5a2a92),
  new THREE.Color(0x2a2f9c), new THREE.Color(0x4a2a9c)
];
// Céu vibrante do lobby: azul-índigo luminoso; ao começar a partida o lerp
// devolve sozinho pro matiz da onda (sem corte seco).
const MENU_SKY = new THREE.Color(0x2b3fc0);
const WAVE_HEMI = [
  new THREE.Color(0x3b6fa8), new THREE.Color(0x4a4f9e), new THREE.Color(0x3b8fa0),
  new THREE.Color(0x6a4ab0), new THREE.Color(0x3ba07a), new THREE.Color(0xa05a4a),
  new THREE.Color(0x4a5fc0), new THREE.Color(0x8a4ab0)
];
const WAVE_DIR = [
  new THREE.Color(0xbfe6ff), new THREE.Color(0xc9c6ff), new THREE.Color(0xb6fff4),
  new THREE.Color(0xe6c0ff), new THREE.Color(0xc6ffd4), new THREE.Color(0xffd4b6),
  new THREE.Color(0xc6d4ff), new THREE.Color(0xe6b6ff)
];
const WAVE_FLASH = [
  'rgba(46, 230, 255, 0.45)', 'rgba(125, 107, 255, 0.45)', 'rgba(61, 232, 208, 0.45)',
  'rgba(192, 107, 255, 0.45)', 'rgba(157, 255, 107, 0.45)', 'rgba(255, 143, 94, 0.45)',
  'rgba(75, 140, 255, 0.45)', 'rgba(255, 107, 214, 0.45)'
];

const composer = new EffectComposer(renderer);
composer.setPixelRatio(Math.min(bootQuality.pixelRatio, window.devicePixelRatio || 1));
composer.setSize(window.innerWidth, window.innerHeight);
composer.addPass(new RenderPass(scene, camera));
// Bloom contido: o passe roda antes do tone map, então o limiar é medido na
// luminância LINEAR do RenderPass (HalfFloat). 0.72 deixava o branco/amarelo
// das skins (≈0.9 com a luz direta) e o painel dos blocos entrarem no halo;
// 0.86 com strength 0.42 e raio 0.42 mantém só o neon de verdade (beacons,
// arestas, lasers, cristal, emissores) e as gemas, sem lavar a cor chapada.
const BLOOM_BASE = 0.42;
const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), BLOOM_BASE, 0.42, 0.86);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// Bloom por perfil: o BAIXO corta o brilho para poupar fill rate de celular.
function syncBloom() {
  // Perfil BAIXO desliga o passe de uma vez: são vários blur em tela cheia na
  // GPU do celular por frame, e o visual segue limpo sem ele.
  bloom.enabled = qualityId !== 'low';
  bloom.strength = reduceMotion.matches ? 0.2 : quality().bloom;
}
syncBloom();
if (typeof reduceMotion.addEventListener === 'function') {
  reduceMotion.addEventListener('change', syncBloom);
}

// ───────────────────────────── Materiais das paredes ─────────────────────────────
// Bloco quebrável dourado: gradiente de ouro, facetas e rachaduras escuras.
function createBreakTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');

  const grad = g.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#fff6cf');
  grad.addColorStop(0.42, '#ffcf3d');
  grad.addColorStop(1, '#e07a06');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);

  // Facetas claras dão leitura de metal.
  for (let i = 0; i < 24; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    g.fillStyle = `rgba(255, 250, 214, ${0.06 + Math.random() * 0.14})`;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (Math.random() * 2 - 1) * 34, y + Math.random() * 30);
    g.lineTo(x + (Math.random() * 2 - 1) * 30, y + (Math.random() * 2 - 1) * 34);
    g.closePath();
    g.fill();
  }

  // Rachaduras escuras: mais grossas e mais fundas que a versão anterior, para
  // o bloco quebrável se destacar de longe contra os sólidos coloridos.
  g.strokeStyle = 'rgba(22, 10, 0, 0.96)';
  g.lineWidth = 3.8;
  for (let i = 0; i < 12; i++) {
    let x = Math.random() * size;
    let y = Math.random() * size;
    g.beginPath();
    g.moveTo(x, y);
    for (let j = 0; j < 4; j++) {
      x += (Math.random() * 2 - 1) * 27;
      y += (Math.random() * 2 - 1) * 27;
      g.lineTo(x, y);
    }
    g.stroke();
  }

  // Núcleo quente das fissuras: um fio fino dentro do vinco, mais discreto que
  // antes para o contraste escuro mandar na leitura.
  g.strokeStyle = 'rgba(255, 226, 140, 0.68)';
  g.lineWidth = 0.9;
  for (let i = 0; i < 7; i++) {
    let x = Math.random() * size;
    let y = Math.random() * size;
    g.beginPath();
    g.moveTo(x, y);
    for (let j = 0; j < 3; j++) {
      x += (Math.random() * 2 - 1) * 19;
      y += (Math.random() * 2 - 1) * 19;
      g.lineTo(x, y);
    }
    g.stroke();
  }

  // Borda escura e parafusos: o mapa cobre todas as faces do bloco, então a
  // moldura fica bem definida mesmo com o brilho do bloom.
  g.strokeStyle = 'rgba(24, 13, 0, 0.98)';
  g.lineWidth = 9;
  g.strokeRect(4.5, 4.5, size - 9, size - 9);

  g.fillStyle = 'rgba(30, 16, 0, 0.9)';
  for (const [bx, by] of [[11, 11], [size - 11, 11], [11, size - 11], [size - 11, size - 11]]) {
    g.beginPath();
    g.arc(bx, by, 3.4, 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const breakTex = createBreakTexture();

// Textura do bloco hazard: máscara em tons de cinza com listras diagonais de
// perigo. A cor final vem do material (color 0x1f0006, bordô escuro): branco no
// mapa = bordô cheio, cinza = bordô ainda mais fundo. O vermelho forte fica nos
// cones (SPIKE_MAT) e nas arestas; aqui não há emissivo alto. Desenhada uma vez
// no módulo e compartilhada por todos os blocos hazard, como breakTex.
function createHazardTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');

  // Branco = base bordô exata depois da multiplicação pelo color do material.
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, size, size);

  // Listras a 45°: passo 34 px com traço de 18 px. O padrão é invariante na
  // translação do tile, então as bordas fecham sem costura com RepeatWrapping.
  g.strokeStyle = 'rgba(96, 96, 96, 0.92)';
  g.lineWidth = 18;
  for (let i = -size; i < size * 2; i += 34) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i - size, size);
    g.stroke();
  }

  // Fio claro no meio de cada listra: dá relevo sem virar emissivo.
  g.strokeStyle = 'rgba(215, 215, 215, 0.5)';
  g.lineWidth = 3;
  for (let i = -size; i < size * 2; i += 34) {
    g.beginPath();
    g.moveTo(i - 9, 0);
    g.lineTo(i - size - 9, size);
    g.stroke();
  }

  // Vinco escuro nos cantos, mesma linguagem do bloco quebrável.
  g.strokeStyle = 'rgba(18, 18, 18, 0.85)';
  g.lineWidth = 7;
  g.strokeRect(3.5, 3.5, size - 7, size - 7);

  g.fillStyle = 'rgba(10, 10, 10, 0.9)';
  for (const [bx, by] of [[10, 10], [size - 10, 10], [10, size - 10], [size - 10, size - 10]]) {
    g.beginPath();
    g.arc(bx, by, 2.8, 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

const hazardTex = createHazardTexture();

// Paleta vibrante dos blocos sólidos (low, tall, holeBottom, holeTop): uma
// parede inteira sorteia uma destas 4 cores. Materiais e arestas nascem uma
// única vez no módulo e são compartilhados por todas as paredes. Acabamento
// liso: sem textura, cor cheia e emissivo neon para o bloco ler limpo mesmo à
// distância. O amarelo/ouro fica reservado ao bloco quebrável (WALL_MAT.break).
const WALL_SOLID_COLORS = [0x2ee6ff, 0x9d4edd, 0x52ff4d, 0xff3385];
const WALL_SOLID_EDGE_COLORS = [0x9ff8ff, 0xd9a6ff, 0xc4ffb8, 0xffb3d4];
const WALL_SOLID_MATS = WALL_SOLID_COLORS.map(
  (color) =>
    new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.44,
      roughness: 0.32,
      metalness: 0.16
    })
);

const WALL_MAT = {
  break: new THREE.MeshStandardMaterial({
    map: breakTex,
    color: 0xffc23a,
    emissive: 0xff9a12,
    emissiveIntensity: 0.72,
    roughness: 0.24,
    metalness: 0.55,
    transparent: true,
    opacity: 0.97
  }),
  hazard: new THREE.MeshStandardMaterial({
    map: hazardTex,
    // Bordô escuro do corpo; o mapa é a máscara de listras em cinza.
    color: 0x1f0006,
    // Emissivo baixo: o bloco lê como massa escura; o vermelho forte mora nos
    // cones e nas arestas (SPIKE_MAT / EDGE_MAT.hazard).
    emissive: 0x1f0006,
    emissiveIntensity: 0.2,
    roughness: 0.62,
    metalness: 0.34
  }),
  bounce: new THREE.MeshStandardMaterial({
    color: 0x052a26,
    emissive: 0x1de9b6,
    emissiveIntensity: 0.85,
    roughness: 0.26,
    metalness: 0.35
  }),
  laser: new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xff2d6f).multiplyScalar(2.6),
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }),
  laserCore: new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xffd9e6).multiplyScalar(2.2),
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })
};

// Espinhos visuais em cima dos blocos vermelhos. Geometria compartilhada:
// disposeWall não pode descartá-la por parede. Cada espinho ganha uma base
// circular metálica (disco) para ler como peça aparafusada, não como cone solto.
const SPIKE_GEO = new THREE.ConeGeometry(0.13, 0.38, 6);
const SPIKE_BASE_GEO = new THREE.CylinderGeometry(0.19, 0.225, 0.07, 10);
const SPIKE_BASE_MAT = new THREE.MeshStandardMaterial({
  color: 0x3a1420,
  emissive: 0x5a0a16,
  emissiveIntensity: 0.5,
  roughness: 0.42,
  metalness: 0.7
});
const SPIKE_MAT = new THREE.MeshStandardMaterial({
  color: 0xff3648,
  emissive: 0xff1a2e,
  emissiveIntensity: 1.1,
  roughness: 0.3,
  metalness: 0.35
});

// ── Relevo dos blocos: prisma chanfrado + painel frontal + cristal + emissor ──
// Prisma unitário (1×1×1) com bevel: o mesmo scale (w, h, d) de antes vale,
// mas agora as arestas têm chanfro real em vez de um cubo cru.
function chamferUnitGeo(bevel = 0.09, cut = 0.2) {
  const e = 0.5 - bevel;
  const c = cut;
  const s = new THREE.Shape();
  s.moveTo(-e + c, -e);
  s.lineTo(e - c, -e);
  s.lineTo(e, -e + c);
  s.lineTo(e, e - c);
  s.lineTo(e - c, e);
  s.lineTo(-e + c, e);
  s.lineTo(-e, e - c);
  s.lineTo(-e, -e + c);
  s.closePath();
  const depth = 1 - bevel * 2;
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 1
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  return geo;
}

// Painel frontal em relevo: material mais claro e emissivo, um tom acima do
// corpo do bloco; a placa sobressai em Z e dá a leitura de "moldura 3D".
const WALL_SOLID_PANEL_MATS = WALL_SOLID_COLORS.map(
  (color) =>
    new THREE.MeshStandardMaterial({
      // Só 22% de branco: o painel fica um tom acima do corpo sem apagar a
      // cor saturada contra o céu claro; emissivo contido para não estourar
      // no bloom.
      color: new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.22),
      emissive: color,
      emissiveIntensity: 0.46,
      roughness: 0.24,
      metalness: 0.3
    })
);

// Textura do cristal rachado do bloco quebrável: lascas angulosas, fio branco
// de reflexo e rachaduras escuras com núcleo dourado.
function createCrystalTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, 'rgba(255, 250, 224, 0.95)');
  grad.addColorStop(0.5, 'rgba(255, 214, 120, 0.72)');
  grad.addColorStop(1, 'rgba(255, 168, 46, 0.9)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  // Lascas facetadas.
  for (let i = 0; i < 10; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    g.fillStyle = `rgba(255, 255, 255, ${0.1 + Math.random() * 0.22})`;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (Math.random() * 2 - 1) * 46, y + (Math.random() * 2 - 1) * 46);
    g.lineTo(x + (Math.random() * 2 - 1) * 46, y - 20 - Math.random() * 24);
    g.closePath();
    g.fill();
  }
  // Rachaduras radiais partindo do centro.
  g.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + Math.random() * 0.4;
    let x = size / 2 + Math.cos(a) * 8;
    let y = size / 2 + Math.sin(a) * 8;
    g.strokeStyle = 'rgba(60, 26, 0, 0.95)';
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(x, y);
    for (let j = 0; j < 3; j++) {
      x += Math.cos(a + (Math.random() - 0.5) * 0.9) * 22;
      y += Math.sin(a + (Math.random() - 0.5) * 0.9) * 22;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  g.strokeStyle = 'rgba(255, 246, 210, 0.9)';
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(size * 0.16, size * 0.22);
  g.lineTo(size * 0.42, size * 0.1);
  g.stroke();
  g.strokeStyle = 'rgba(92, 44, 0, 0.95)';
  g.lineWidth = 7;
  g.strokeRect(3.5, 3.5, size - 7, size - 7);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const crystalTex = createCrystalTexture();
const CRYSTAL_MAT = new THREE.MeshStandardMaterial({
  map: crystalTex,
  color: 0xfff0b8,
  emissive: 0xffc247,
  emissiveIntensity: 0.9,
  roughness: 0.08,
  metalness: 0.1,
  transparent: true,
  opacity: 0.72,
  depthWrite: false
});

// Emissores cilíndricos nas pontas dos lasers (cápsula metálica + anel neon).
const EMITTER_GEO = new THREE.CylinderGeometry(0.085, 0.13, 0.3, 12);
const EMITTER_RING_GEO = new THREE.TorusGeometry(0.135, 0.035, 8, 16);
const EMITTER_MAT = new THREE.MeshStandardMaterial({
  color: 0x2a2438,
  emissive: 0xff2d6f,
  emissiveIntensity: 0.8,
  roughness: 0.35,
  metalness: 0.8
});
const EMITTER_RING_MAT = new THREE.MeshBasicMaterial({
  color: new THREE.Color(0xff9dc0).multiplyScalar(1.7)
});

function lineMat(hex, mult = 1.8) {
  return new THREE.LineBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(mult) });
}

const WALL_SOLID_EDGE_MATS = WALL_SOLID_EDGE_COLORS.map((hex) => lineMat(hex, 1.9));

const EDGE_MAT = {
  break: lineMat(0x2a1600, 1.0),
  hazard: lineMat(0xff6a7a, 1.9),
  bounce: lineMat(0x9dffe9, 2.2)
};

// Cor base da aresta hazard, guardada para o pulso em updateVisuals: o
// LineBasicMaterial é compartilhado, então multiplicar em cima do próprio
// valor a cada frame escureceria a aresta sem volta.
const HAZARD_EDGE_BASE = new THREE.Color(0xff6a7a);

// ───────────────────────────── Paredes ─────────────────────────────
const walls = [];
// Sequência para id estável de cada parede (usado pelo cérebro do bot).
let wallSeq = 0;

// Só os blocos especiais têm visual fixo; low/tall/holeBottom/holeTop usam a
// cor sorteada para a parede inteira em createWall.
const WALL_LOOK = {
  break: { mat: WALL_MAT.break, edge: EDGE_MAT.break },
  hazard: { mat: WALL_MAT.hazard, edge: EDGE_MAT.hazard },
  bounce: { mat: WALL_MAT.bounce, edge: EDGE_MAT.bounce },
  laser: { mat: WALL_MAT.laser, edge: null },
  laserHigh: { mat: WALL_MAT.laser, edge: null }
};

// Geometria base compartilhada por TODO bloco de parede: prisma chanfrado
// unitário (1×1×1) e a malha de arestas dele. O tamanho de cada bloco vem de
// mesh.scale — nada de BoxGeometry por bloco (GC stutter e perda de
// reaproveitamento de buffer). O limiar de 35° deixa só as arestas fortes no
// contorno (os chanfros de 45° ficam de fora).
const WALL_BOX_GEO = chamferUnitGeo(0.09, 0.2);
const WALL_EDGE_GEO = new THREE.EdgesGeometry(WALL_BOX_GEO, 35);

function createWall(data, speed, startZ = ARENA.spawnZ) {
  const group = new THREE.Group();
  group.position.z = startZ;

  // Índice estável por bloco: o protocolo de quebra usa este número em vez de
  // wall.boxes.indexOf(b) — continua válido mesmo se a ordem do array mudar.
  data.boxes.forEach((b, index) => { b.boxIndex = index; });

  // Uma cor por parede; blocos especiais mantêm a cor funcional.
  const colorIndex = Math.floor(Math.random() * WALL_SOLID_MATS.length);
  const solidMat = WALL_SOLID_MATS[colorIndex];
  const solidEdge = WALL_SOLID_EDGE_MATS[colorIndex];

  for (const b of data.boxes) {
    const look = WALL_LOOK[b.kind] || null;
    const mat = look ? look.mat : solidMat;
    const edgeMat = look ? look.edge : solidEdge;

    // A caixa lógica b continua única para a física; o visual de paredes
    // largas (b.w >= 2.2) é subdividido em cubos menores lado a lado.
    const holder = new THREE.Group();
    holder.position.set(b.x, b.y, b.z);

    const pieces = b.laser
      ? 1
      : b.w >= 2.2
        ? Math.max(2, Math.round(b.w / Math.max(1.25, Math.min(1.8, b.h))))
        : 1;
    const pieceW = b.w / pieces;

    for (let i = 0; i < pieces; i++) {
      const cube = new THREE.Mesh(WALL_BOX_GEO, mat);
      cube.position.x = -b.w / 2 + (i + 0.5) * pieceW;
      cube.scale.set(pieceW, b.h, b.d);
      cube.castShadow = true;
      cube.receiveShadow = true;

      if (edgeMat) {
        cube.add(new THREE.LineSegments(WALL_EDGE_GEO, edgeMat));
      }

      if (b.laser) {
        // Núcleo é filho do bloco: geometria unitária com escala relativa,
        // então herda a escala do pai e sai em b.w*0.985 x b.h*0.34 x b.d*0.3.
        const core = new THREE.Mesh(WALL_BOX_GEO, WALL_MAT.laserCore);
        core.scale.set(0.985, 0.34, 0.3);
        cube.add(core);
      } else if (look === null) {
        // Bloco sólido: painel em relevo (mais claro/emissivo) sobressaindo em
        // Z nas duas faces — dá a moldura/profundidade além do chanfro.
        const panel = new THREE.Mesh(WALL_BOX_GEO, WALL_SOLID_PANEL_MATS[colorIndex]);
        panel.scale.set(0.8, 0.84, 1.08);
        cube.add(panel);
      } else if (look === WALL_LOOK.break) {
        // Quebrável: placa de cristal rachado translúcida nas duas faces.
        for (const sz of [-1, 1]) {
          const plate = new THREE.Mesh(WALL_BOX_GEO, CRYSTAL_MAT);
          plate.scale.set(0.62, 0.66, 0.14);
          plate.position.z = sz * 0.5;
          plate.renderOrder = 2;
          cube.add(plate);
        }
      }

      holder.add(cube);
    }

    if (b.laser) {
      // Emissores cilíndricos nas duas pontas do feixe: cápsula metálica com
      // anel neon, colada na face lateral (dentro do vão jogável).
      for (const sx of [-1, 1]) {
        const emitter = new THREE.Mesh(EMITTER_GEO, EMITTER_MAT);
        emitter.rotation.z = Math.PI / 2;
        emitter.position.set(sx * (b.w / 2 - 0.06), 0, 0);
        const ring = new THREE.Mesh(EMITTER_RING_GEO, EMITTER_RING_MAT);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(sx * (b.w / 2 - 0.16), 0, 0);
        holder.add(emitter, ring);
      }
    }

    if (b.hazard) {
      const cols = Math.max(2, Math.round(b.w / 0.55));
      const rows = Math.max(1, Math.round(b.d / 0.55));
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const sx = -b.w / 2 + (ix + 0.5) * (b.w / cols);
          const sz = -b.d / 2 + (iz + 0.5) * (b.d / rows);
          const spike = new THREE.Mesh(SPIKE_GEO, SPIKE_MAT);
          spike.position.set(sx, b.h / 2 + 0.17, sz);
          spike.castShadow = true;
          holder.add(spike);
          const base = new THREE.Mesh(SPIKE_BASE_GEO, SPIKE_BASE_MAT);
          base.position.set(sx, b.h / 2 + 0.03, sz);
          holder.add(base);
        }
      }
    }

    group.add(holder);
    b.mesh = holder;

    // Bloco hazard alto (hazardgate): cones também na face frontal (+Z, lado
    // de onde o jogador vem), para o perigo aparecer de longe. A base do cone
    // fica colada na face: metade da altura (0.19) desloca o centro para fora.
    if (b.hazard && b.h > 1.3) {
      const faceCols = Math.max(2, Math.round(b.w / 0.7));
      const faceRows = Math.max(2, Math.round(b.h / 0.7));
      const faceZ = b.d / 2 + 0.19;
      for (let ix = 0; ix < faceCols; ix++) {
        for (let iy = 0; iy < faceRows; iy++) {
          const fx = -b.w / 2 + (ix + 0.5) * (b.w / faceCols);
          const fy = -b.h / 2 + (iy + 0.5) * (b.h / faceRows);
          const spike = new THREE.Mesh(SPIKE_GEO, SPIKE_MAT);
          spike.rotation.x = Math.PI / 2;
          spike.position.set(fx, fy, faceZ);
          spike.castShadow = true;
          holder.add(spike);
          const base = new THREE.Mesh(SPIKE_BASE_GEO, SPIKE_BASE_MAT);
          base.rotation.x = Math.PI / 2;
          base.position.set(fx, fy, b.d / 2 + 0.035);
          holder.add(base);
        }
      }
    }
  }

  scene.add(group);
  const wall = { group, boxes: data.boxes, speed, name: data.name, fallVy: 0 };
  wall.id = `${data.name || 'wall'}-${(wallSeq += 1)}`;
  return wall;
}

function disposeWall(wall) {
  scene.remove(wall.group);
  // Nenhuma geometria é descartada aqui: WALL_BOX_GEO (prisma chanfrado),
  // WALL_EDGE_GEO, SPIKE_GEO/SPIKE_BASE_GEO, EMITTER_GEO/EMITTER_RING_GEO são
  // compartilhados por todas as paredes — dispose por parede destruiria as
  // seguintes. Materiais também são compartilhados e vivem até o fim da partida.
}

// ───────────────────────────── Personagens ─────────────────────────────
function createCharacter(isPlayer, color, index) {
  const bean = createBean(color, isPlayer);
  scene.add(bean.group);
  scene.add(bean.shadow);
  if (bean.dashRing) scene.add(bean.dashRing);

  const ch = {
    index,
    isPlayer,
    color,
    bean,
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    prevY: 0,
    grounded: true,
    coyote: 0,
    jumpBuffer: 0,
    dashTime: 0,
    dashCd: 0,
    dashReadyState: true,
    dashUsed: false,
    stun: 0,
    hazardCd: 0,
    bounceCd: 0,
    alive: true,
    deadTimer: 0,
    runSpeed: 0,
    facing: 0,
    trailColor: color,
    skill: 1,
    dashSkill: 1,
    dashRisk: 0.25,
    jumpLead: 2.5,
    jumpError: 0.2,
    reaction: 0.1,
    trailTimer: 0,
    bumpCd: 0,
    lastCause: 'void',
    preferredX: 0,
    lastDecision: null,
    aiTimer: 0,
    celebrating: false,
    dec: { mx: 0, mz: 0, jump: false, dash: false, dx: 0, dz: -1 }
  };

  placeCharacter(ch, 0, 0);
  return ch;
}

function placeCharacter(ch, x, z) {
  ch.pos.set(x, 0, z);
  ch.vel.set(0, 0, 0);
  ch.prevY = 0;
  ch.grounded = true;
  ch.coyote = 0;
  ch.jumpBuffer = 0;
  ch.dashTime = 0;
  ch.dashCd = 0;
  ch.dashReadyState = true;
  ch.dashUsed = false;
  ch.stun = 0;
  ch.hazardCd = 0;
  ch.bounceCd = 0;
  ch.alive = true;
  ch.deadTimer = 0;
  ch.runSpeed = 0;
  ch.facing = 0;
  ch.aiTimer = 0;
  ch.trailTimer = 0;
  ch.bumpCd = 0;
  ch.lastCause = 'void';
  ch.lastDecision = null;
  ch.celebrating = false;
  ch.dec.mx = 0;
  ch.dec.mz = 0;
  ch.dec.jump = false;
  ch.dec.dash = false;

  ch.bean.group.visible = true;
  ch.bean.group.position.set(x, 0, z);
  ch.bean.group.rotation.set(0, 0, 0);
  ch.bean.body.rotation.set(0, 0, 0);
  ch.bean.body.position.y = 0.7;
  ch.bean.armL.rotation.set(0, 0, -0.16);
  ch.bean.armR.rotation.set(0, 0, 0.16);
  ch.bean.legL.rotation.x = 0;
  ch.bean.legR.rotation.x = 0;
  ch.bean.shadow.visible = true;
  ch.bean.shadow.position.set(x, 0.02, z);
}

const BOT_NAMES = [
  'Chunky Lamb', 'SparkzBloss', 'Orange Moose', 'LemonPop', 'NinjaBean',
  'TurboFox', 'PixelKing', 'BouncyBee', 'Captain Wobble', 'SneakyPanda',
  'BloopTrooper', 'MangoMoose', 'DiscoDonkey', 'WaffleWizard', 'TurboTurtle',
  'CosmicCoyote', 'PicklePete', 'JellyJam', 'RocketRaccoon', 'SugarGlider'
];

const player = createCharacter(true, 0x74dcff, 0);
const bots = [];
for (let i = 0; i < BOT_COUNT; i++) {
  // Bots do solo com trajes completos variados (rodízio do catálogo de bots).
  const botSkin = BOT_SKINS[i % BOT_SKINS.length];
  const bot = createCharacter(false, botSkin.body, i + 1);
  applyBeanSkin(bot.bean, botSkin);
  bot.trailColor = botSkin.trail;
  bot.netSkinId = botSkin.id;
  bots.push(bot);
}
const characters = [player, ...bots];

// ───────────────────────────── Estado e UI ─────────────────────────────
const state = {
  mode: 'menu',
  time: 0,
  wave: 1,
  spawnIndex: 0,
  spawnTimer: WAVE.firstDelay,
  winTimer: 0,
  deadTimer: 0,
  deadReason: '',
  endless: false,
  shake: 0,
  fovKick: 0,
  bestTime: 0,
  bestWave: 0,
  selectedSkin: 'cyan',
  deaths: [],
  breakCombo: 0,
  comboTimer: 0,
  quality: qualityId,
  autoplay: false,
  // Espectador online: ligado quando o jogador local morre com humano vivo.
  spectating: false,
  spectateSlot: -1,
  spectatePending: false
};

const ui = {
  hud: document.getElementById('hud'),
  alive: document.getElementById('hud-alive'),
  wave: document.getElementById('hud-wave'),
  time: document.getElementById('hud-time'),
  best: document.getElementById('hud-best'),
  botGen: document.getElementById('bot-gen'),
  mute: document.getElementById('hud-mute'),
  toast: document.getElementById('toast'),
  killFeed: document.getElementById('kill-feed'),
  flash: document.getElementById('wave-flash'),
  impact: document.getElementById('impact-flash'),
  touch: document.getElementById('touch-controls'),
  screens: {
    menu: document.getElementById('screen-menu'),
    pause: document.getElementById('screen-pause'),
    win: document.getElementById('screen-win'),
    dead: document.getElementById('screen-dead')
  },
  menuBest: document.getElementById('menu-best'),
  menuWaveBest: document.getElementById('menu-wave-best'),
  skinHint: document.getElementById('skin-hint'),
  btnQuality: document.getElementById('btn-quality'),
  btnBotReset: document.getElementById('btn-bot-reset'),
  onlinePanel: document.getElementById('online-panel'),
  btnOnline: document.getElementById('btn-online'),
  btnCreateRoom: document.getElementById('btn-create-room'),
  btnCopyRoom: document.getElementById('btn-copy-room'),
  btnJoinRoom: document.getElementById('btn-join-room'),
  btnOnlineBack: document.getElementById('btn-online-back'),
  roomCode: document.getElementById('room-code'),
  roomCount: document.getElementById('room-count'),
  inputRoomCode: document.getElementById('input-room-code'),
  onlineStatus: document.getElementById('online-status'),
  btnStartOnline: document.getElementById('btn-start-online'),
  spectateBar: document.getElementById('spectate-bar'),
  spectateLabel: document.getElementById('spectate-label'),
  btnSpectateSwap: document.getElementById('btn-spectate-next'),
  btnSpectateExit: document.getElementById('btn-spectate-exit'),
  btnAgain: document.getElementById('btn-again'),
  btnRetry: document.getElementById('btn-retry'),
  btnLeaveWin: document.getElementById('btn-leave-win'),
  btnLeaveDead: document.getElementById('btn-leave-dead'),
  btnLeaveMatch: document.getElementById('btn-leave-match'),
  roomScoreboard: document.getElementById('room-scoreboard'),
  emoteBar: document.getElementById('emote-bar'),
  btnPauseLeave: document.getElementById('btn-pause-leave'),
  btnSkinsDrawer: document.getElementById('btn-skins-drawer'),
  skinDrawer: document.getElementById('skin-drawer'),
  btnHowto: document.getElementById('btn-howto'),
  howtoModal: document.getElementById('howto-modal'),
  btnHowtoClose: document.getElementById('btn-howto-close'),
  hudAliveMax: document.getElementById('hud-alive-max'),
  dashMeter: document.getElementById('dash-meter'),
  dashFill: document.getElementById('dash-fill'),
  winWave: document.getElementById('win-wave'),
  winTime: document.getElementById('win-time'),
  winBest: document.getElementById('win-best'),
  deadReason: document.getElementById('dead-reason'),
  deadWave: document.getElementById('dead-wave'),
  deadTime: document.getElementById('dead-time'),
  deadBest: document.getElementById('dead-best')
};

// ───────────────────────────── Módulos: IA e física ─────────────────────────────
// A IA dos bots e a física vivem em módulos próprios (bot-ai.js, physics.js)
// e recebem o estado compartilhado por injeção. main.js continua dono do
// estado, do spawner, do render e da rede; nada aqui importa main.js.
const netFlags = { applyingRemoteBreak: false };

const botAI = createBotAI({
  walls,
  bots,
  onBrainChange: () => {
    if (ui.botGen) setHudText(ui.botGen, 'gen', String(botAI.getBrain().generation));
  }
});

const physics = createPhysics({
  walls,
  characters,
  player,
  fx,
  audio,
  state,
  net,
  netBroadcast,
  netSendToHost,
  netFlags,
  eliminate,
  penalizeLastDecision: botAI.penalizeLastDecision,
  showToast,
  triggerImpact
});

// ───────────────────────────── Qualidade ─────────────────────────────
function qualityRatio() {
  return Math.min(quality().pixelRatio, window.devicePixelRatio || 1);
}

// Aplica um perfil na hora: pixelRatio, sombras, bloom e densidade de
// partículas. O mapa de sombra antigo é descartado para nascer no tamanho novo.
function applyQuality(id, { persist = true } = {}) {
  const q = QUALITY[id] || QUALITY.high;
  qualityId = q.id;
  FIXED = q.fixed;
  state.quality = q.id;

  const ratio = Math.min(q.pixelRatio, window.devicePixelRatio || 1);
  renderer.setPixelRatio(ratio);
  composer.setPixelRatio(ratio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);

  const shadowsOn = q.shadows !== 'off';
  renderer.shadowMap.enabled = shadowsOn;
  renderer.shadowMap.type = q.shadows === 'basic' ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;

  const dir = arenaRefs.dir;
  if (dir) {
    dir.castShadow = shadowsOn;
    if (shadowsOn) dir.shadow.mapSize.set(q.shadowSize, q.shadowSize);
    // Qualquer troca de perfil descarta o shadow map atual (inclusive ao
    // desligar sombras): o Three recria no próximo render no tamanho novo.
    if (dir.shadow.map) {
      dir.shadow.map.dispose();
      dir.shadow.map = null;
    }
  }

  fx.setDensity(q.particles);
  syncBloom();

  // Só o flag do shadow map: o Three atualiza o que precisa sozinho, sem
  // forçar needsUpdate em todos os materiais num traverse da main thread.
  renderer.shadowMap.needsUpdate = true;

  if (ui.btnQuality) ui.btnQuality.textContent = `GRÁFICOS: ${q.label}`;
  if (persist) {
    try {
      localStorage.setItem(STORAGE.quality, q.id);
    } catch {
      /* sem storage: o perfil vale só para esta sessão */
    }
  }
  return q;
}

function cycleQuality() {
  const next = QUALITY_ORDER[(QUALITY_ORDER.indexOf(qualityId) + 1) % QUALITY_ORDER.length];
  applyQuality(next);
  audio.init();
  audio.ui();
  showToast(`GRÁFICOS: ${QUALITY[next].label}`, 'wave');
}

function loadBest() {
  try {
    state.bestTime = parseFloat(localStorage.getItem(STORAGE.bestTime) || '0') || 0;
    state.bestWave = parseInt(localStorage.getItem(STORAGE.bestWave) || '0', 10) || 0;
  } catch {
    state.bestTime = 0;
    state.bestWave = 0;
  }
  state.selectedSkin = readSelectedSkin();
}

function saveBest() {
  try {
    if (state.time > state.bestTime) {
      state.bestTime = state.time;
      localStorage.setItem(STORAGE.bestTime, String(state.bestTime));
    }
    if (state.wave > state.bestWave) {
      state.bestWave = state.wave;
      localStorage.setItem(STORAGE.bestWave, String(state.bestWave));
    }
  } catch {
    /* localStorage indisponível: recorde fica só em memória */
  }
  refreshSkinPicker();
  syncRecordHighlight();
}

// ───────────────────────────── Skins ─────────────────────────────
// Leitura/escrita tolerantes a file:// (localStorage pode lançar).
function readSelectedSkin() {
  try {
    const saved = localStorage.getItem(STORAGE.selectedSkin);
    if (saved && PLAYER_SKINS.some((skin) => skin.id === saved)) return saved;
  } catch {
    /* sem storage: a skin padrão vale para esta sessão */
  }
  return PLAYER_SKINS[0].id;
}

function saveSelectedSkin(id) {
  try {
    localStorage.setItem(STORAGE.selectedSkin, id);
  } catch {
    /* sem storage: a escolha vale só para esta sessão */
  }
}

function skinById(id) {
  return PLAYER_SKINS.find((skin) => skin.id === id) || PLAYER_SKINS[0];
}

function isSkinUnlocked(skin) {
  return skin.unlockWave <= 1 || state.bestWave >= skin.unlockWave;
}

// Cor do rastro do dash segue a skin; o corpo e a faixa vêm do applyBeanSkin.
// No menu a vitrine gira a partir da frente: trocar de skin reinicia o giro.
function applySkinToPlayer(skin) {
  applyBeanSkin(player.bean, skin);
  player.trailColor = skin.trail;
  player.bean.group.rotation.y = Math.PI;
}

function selectSkin(id, { silent = false } = {}) {
  const skin = skinById(id);
  if (!isSkinUnlocked(skin)) {
    if (!silent) {
      showToast(`BLOQUEADA: ONDA ${skin.unlockWave}`, 'wave');
      audio.init();
      audio.ui();
    }
    return false;
  }

  state.selectedSkin = skin.id;
  applySkinToPlayer(skin);
  saveSelectedSkin(skin.id);
  refreshSkinPicker();

  if (!silent) {
    audio.init();
    audio.ui();
  }
  return true;
}

function refreshSkinPicker() {
  const root = document.getElementById('skin-picker');
  if (!root) return;
  for (const dot of root.querySelectorAll('.skin-dot')) {
    const skin = skinById(dot.dataset.skin);
    const unlocked = isSkinUnlocked(skin);
    dot.classList.toggle('locked', !unlocked);
    dot.classList.toggle('active', unlocked && state.selectedSkin === skin.id);
    dot.title = unlocked ? skin.name : `${skin.name} — desbloqueia na onda ${skin.unlockWave}`;
    dot.setAttribute(
      'aria-label',
      unlocked ? skin.name : `${skin.name} (bloqueada, onda ${skin.unlockWave})`
    );
    const lock = dot.querySelector('.skin-lock');
    if (lock) lock.setAttribute('aria-hidden', unlocked ? 'true' : 'false');
  }
  setSkinHint(skinById(state.selectedSkin));
}

// Linha abaixo das bolinhas: requisito da skin bloqueada ou nome da livre.
function setSkinHint(skin) {
  if (!ui.skinHint) return;
  const unlocked = isSkinUnlocked(skin);
  ui.skinHint.textContent = unlocked
    ? skin.tier
      ? `${skin.name} · ${skin.tier}`
      : skin.name
    : `DESBLOQUEIA NA ONDA ${skin.unlockWave}`;
  ui.skinHint.classList.toggle('locked', !unlocked);
}

// Retratos 3D gerados uma vez no boot (renderSkinThumbnails). O mapa id→dataURL
// vive aqui para o mountSkinPicker montar os cards já com a imagem.
let skinThumbs = {};

function mountSkinPicker() {
  const root = document.getElementById('skin-picker');
  if (!root) return;
  root.innerHTML = '';

  for (const skin of PLAYER_SKINS) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'skin-dot skin-card';
    dot.dataset.skin = skin.id;
    dot.dataset.tier = skin.tier || '';
    dot.dataset.unlock = `ONDA ${skin.unlockWave}`;
    dot.style.setProperty('--skin-color', `#${skin.shirt.toString(16).padStart(6, '0')}`);

    const portrait = document.createElement('span');
    portrait.className = 'skin-portrait';
    const src = skinThumbs && skinThumbs[skin.id];
    if (src) {
      const img = document.createElement('img');
      img.className = 'skin-thumb';
      img.src = src;
      img.alt = '';
      img.draggable = false;
      img.decoding = 'async';
      portrait.appendChild(img);
    } else {
      // Fallback sem WebGL: mantém o card legível com a cor da camisa da skin.
      const swatch = document.createElement('span');
      swatch.className = 'skin-swatch';
      portrait.appendChild(swatch);
    }
    dot.appendChild(portrait);

    const name = document.createElement('span');
    name.className = 'skin-card-name';
    name.textContent = skin.name;
    dot.appendChild(name);

    // Cadeado sutil nas bloqueadas; o CSS esconde quando o card perde .locked.
    const lock = document.createElement('span');
    lock.className = 'skin-lock';
    lock.setAttribute('aria-hidden', 'true');
    dot.appendChild(lock);

    dot.addEventListener('click', () => selectSkin(skin.id));
    // Focar ou passar por cima mostra o requisito daquela skin; sair volta
    // para a skin selecionada.
    dot.addEventListener('pointerenter', () => setSkinHint(skin));
    dot.addEventListener('pointerleave', () => setSkinHint(skinById(state.selectedSkin)));
    dot.addEventListener('focus', () => setSkinHint(skin));
    dot.addEventListener('blur', () => setSkinHint(skinById(state.selectedSkin)));
    root.appendChild(dot);
  }

  refreshSkinPicker();
}

function fmt(t) {
  return `${Math.max(0, t).toFixed(1)}s`;
}

// RECORDE em ciano brilhante assim que houver valor real (maior que zero).
function syncRecordHighlight() {
  const hot = state.bestTime > 0;
  const text = hot ? fmt(state.bestTime) : '—';
  ui.menuBest.textContent = text;
  ui.best.textContent = text;
  if (ui.menuWaveBest) ui.menuWaveBest.textContent = String(state.bestWave);
  ui.menuBest.classList.toggle('is-hot', hot);
  ui.best.classList.toggle('is-hot', hot);
}

function showScreen(name) {
  for (const [key, el] of Object.entries(ui.screens)) {
    el.classList.toggle('hidden', key !== name);
  }
  const hudVisible = name === null || name === 'pause';
  ui.hud.classList.toggle('hidden', !hudVisible);
  // O stick e os botões touch só existem durante a partida: no menu e nas
  // telas de fim eles ficariam por cima do texto.
  if (ui.touch) ui.touch.classList.toggle('on', name === null);
  // Música arcade procedural: NÃO inicia automaticamente ao começar/reiniciar
  // a partida (nem em qualquer troca de tela). O padrão é silêncio; o sistema
  // continua em audio.setArcadeMusic(on) para quem quiser ligar de propósito.
  // Efeitos sonoros (SFX) seguem normais.
  audio.setArcadeMusic(false);
}

let toastTimer = null;
function showToast(text, kind = '') {
  ui.toast.textContent = text;
  ui.toast.className = 'toast';
  if (kind) ui.toast.classList.add(kind);
  void ui.toast.offsetWidth;
  ui.toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ui.toast.classList.remove('show'), 2200);
}

// Kill feed discreto: no máximo 3 linhas, cada uma some em 2.5 s. Só textContent.
function pushKillFeed(text) {
  const root = ui.killFeed;
  if (!root) return;
  const line = document.createElement('div');
  line.className = 'kill-line';
  line.textContent = text;
  root.appendChild(line);
  while (root.children.length > 3) root.removeChild(root.firstElementChild);
  setTimeout(() => {
    if (line.parentNode === root) root.removeChild(line);
  }, 2500);
}

// Vinheta vermelha curta no impacto dos espinhos / laser.
function triggerImpact() {
  ui.impact.classList.remove('hit');
  void ui.impact.offsetWidth;
  ui.impact.classList.add('hit');
}

// updateHud roda todo frame; só toca no DOM quando o texto exibido muda.
const hudCache = { alive: '', wave: '', time: '', best: '', gen: '', dashState: '', dashFill: -1 };

function setHudText(node, key, value) {
  if (hudCache[key] === value) return;
  hudCache[key] = value;
  node.textContent = value;
}

function updateHud() {
  // Online a contagem é só de humanos da sala; solo segue 1 + bots.
  let alive;
  let aliveMax = characters.length;
  if (net.role !== 'offline' && onlineHumanChars) {
    alive = 0;
    for (const ch of onlineHumanChars) if (ch.alive) alive++;
    aliveMax = onlineHumanChars.size;
  } else {
    alive = (player.alive ? 1 : 0) + bots.reduce((n, b) => n + (b.alive ? 1 : 0), 0);
  }
  setHudText(ui.alive, 'alive', String(alive));
  if (ui.hudAliveMax) setHudText(ui.hudAliveMax, 'aliveMax', `/${aliveMax}`);
  setHudText(ui.wave, 'wave', String(state.wave));
  setHudText(ui.time, 'time', state.time.toFixed(1));
  setHudText(ui.best, 'best', state.bestTime > 0 ? fmt(state.bestTime) : '—');
  if (ui.botGen) setHudText(ui.botGen, 'gen', String(botAI.getBrain().generation));
}

// ───────────────────────────── Física ─────────────────────────────
// Vetor temporário único dos loops de colisão/partículas: fx.burst e
// fx.shards só leem pos.x/y/z sincronamente (nunca guardam a referência),
// então nenhum `new THREE.Vector3` por impacto entra no GC do passo fixo.
const _tmpVec = new THREE.Vector3();


function eliminate(ch, cause) {
  if (!ch.alive) return;
  // Bot eliminado: a ação da última decisão perde peso.
  if (!ch.isPlayer) botAI.penalizeLastDecision(ch);
  const finalCause = cause || ch.lastCause || 'void';
  ch.lastCause = finalCause;
  ch.alive = false;
  ch.deadTimer = 0;
  ch.dashTime = 0;

  // Eliminação sincronizada (só em partida): o host anuncia as suas e
  // retransmite a dos clientes; o cliente anuncia a própria morte.
  if (state.mode === 'playing' || state.mode === 'dying') {
    if (net.role === 'host') {
      const slot = ch.isPlayer ? 0 : bots.indexOf(ch) + 1;
      if (ch.isPlayer || slot > 0) {
        netBroadcast({ type: 'elim', slot, id: slotOwnerId(slot), cause: finalCause });
      }
    } else if (net.role === 'client' && ch.isPlayer) {
      netSendToHost({
        type: 'elim',
        slot: net.selfSlot,
        id: net.selfId,
        cause: finalCause
      });
    }
  }

  const burstHex =
    finalCause === 'fence'
      ? 0xff6a2a
      : finalCause === 'hazard'
        ? 0xff2d3f
        : ch.isPlayer ? 0xe8fbff : ch.color;
  const burstAt = _tmpVec.set(ch.pos.x, ch.pos.y + 0.6, ch.pos.z);
  fx.burst(burstAt, burstHex, finalCause === 'fence' ? 34 : 22, {
    speed: finalCause === 'fence' ? 9 : 7,
    up: finalCause === 'fence' ? 10 : 8,
    life: 1.1,
    size: 0.17,
    grav: -16
  });
  if (finalCause === 'fence') {
    fx.burst(burstAt, 0xfff1c4, 10, {
      speed: 11,
      up: 11,
      life: 0.5,
      size: 0.1,
      grav: -8,
      glow: true
    });
  } else {
    // Faíscas claras e um clarão central para qualquer causa de eliminação.
    fx.burst(burstAt, 0xffffff, 8, {
      speed: 9,
      up: 9,
      life: 0.4,
      size: 0.085,
      grav: -9,
      glow: true
    });
    fx.emit(ch.pos.x, ch.pos.y + 0.6, ch.pos.z, burstHex, {
      speed: 0.3, up: 0.5, grav: 0, drag: 4, life: 0.3, size: 0.55, glow: true
    });
  }

  // Demo do menu: o corpo sai em partículas, mas sem áudio, kill feed, contagem
  // de mortes ou vitória — menuUpdate devolve o bot para a faixa da demo.
  if (state.mode === 'menu') return;

  if (ch.isPlayer) {
    if (finalCause === 'laser' || finalCause === 'fence') audio.laser();
    audio.eliminate();
    state.shake = 0.9;
    state.fovKick = Math.max(state.fovKick, 6);
    state.mode = 'dying';
    state.deadReason =
      finalCause === 'fence'
        ? 'você tocou na cerca de laser.'
        : finalCause === 'laser'
          ? 'o laser te atingiu.'
          : finalCause === 'hazard'
            ? 'você tocou nos espinhos vermelhos.'
            : 'você caiu no vazio.';
    if (finalCause === 'fence' || finalCause === 'laser') triggerImpact();
    state.deadTimer = 1.15;
    // Online com outro humano vivo: esta morte vira espectador, não tela final
    // (quem decide é o fim do deadTimer, no ramo dying do passo fixo).
    if (net.role !== 'offline' && aliveHumanSlots().length > 0) state.spectatePending = true;
    saveBest();
    updateHud();
  } else {
    const dist = player.alive ? player.pos.distanceTo(ch.pos) : 30;
    audio.eliminate(Math.max(0.1, 0.75 - dist / 70));
    const causeLabel =
      finalCause === 'laser'
        ? 'LASER'
        : finalCause === 'fence'
          ? 'CERCA'
          : finalCause === 'hazard'
            ? 'ESPINHOS'
            : 'VAZIO';
    pushKillFeed(`BOT #${ch.index} → ${causeLabel}`);
    state.deaths.push({
      t: +state.time.toFixed(1),
      bot: ch.index,
      x: +ch.pos.x.toFixed(1),
      y: +ch.pos.y.toFixed(1),
      z: +ch.pos.z.toFixed(1),
      cause: finalCause,
      laser: finalCause === 'laser',
      hazard: finalCause === 'hazard',
      fence: finalCause === 'fence'
    });
    updateHud();
    if (net.role === 'offline' && !state.endless && player.alive && bots.every((b) => !b.alive)) {
      state.winTimer = 1.5;
    }
  }
  checkOnlineHumanWin();
}

function updateDead(ch, h) {
  if (ch.alive) return;
  ch.deadTimer += h;
  ch.vel.y += PHYS.gravity * h;
  ch.pos.addScaledVector(ch.vel, h);
  ch.bean.group.rotation.z += h * 2.2;
  if (ch.deadTimer > 2.4) {
    ch.bean.group.visible = false;
    ch.bean.shadow.visible = false;
  }
}



// ───────────────────────────── Spawner ─────────────────────────────
function triggerWaveFlash() {
  ui.flash.style.setProperty('--wave-color', WAVE_FLASH[(state.wave - 1) % WAVE_FLASH.length]);
  ui.flash.classList.remove('pulse');
  void ui.flash.offsetWidth;
  ui.flash.classList.add('pulse');
  state.fovKick = Math.max(state.fovKick, 3.2);
}

// ───────────────────────────── Multiplayer P2P (PeerJS) ─────────────────────────────
// Papéis: offline = solo intacto; host = simula bots, gera paredes com PRNG
// semeado e retransmite estado dos clientes; client = física local do próprio
// bean, zero IA/spawner local, resto interpolado do snapshot do host a 30 Hz.
// Slots: 0 = host, 1..N = clientes na ordem de entrada, resto = bots.
let hostRng = null;
let clientRng = null;
// Último padrão sorteado em cada lado: entra no pickPattern (nunca repetir o
// mesmo padrão em sequência) e precisa bater entre host e cliente para o
// replay do PRNG online ficar em fase.
let lastHostPattern = null;
let lastClientPattern = null;
let demoLastPattern = null;
let netSpawnSeq = 0;
let netSnapSeq = 0;
let netClientStateSeq = 0;
let netLastSnapSeq = -1;
let netSendAcc = 0;
// Cliente: relógio de simulação do host recebido nos snapshots (msg.t).
// `at` é o performance.now() da chegada para extrapolar o alvo entre pacotes
// de 30 Hz; `active` só liga quando o primeiro snapshot com t chega.
const netClock = { active: false, target: 0, at: 0 };
const clientSlotChars = new Map(); // client: slot remoto -> bean do bot local

// Sala online é 100% humana: este conjunto (montado no início da partida)
// diz quais beans são gente de verdade; o resto fica morto e invisível.
let onlineHumanChars = null;
let onlineWinSent = false;

// Placar de vitórias da sala (slot -> vitórias), persistente entre revanches
// enquanto a mesma sala existir; zera ao criar/entrar/sair (hook onLeave).
const roomScores = new Map();
let lastScoreText = '';

const NET_SNAP_INTERVAL = 1 / 30;

function hostCharForSlot(slot) {
  return slot === 0 ? player : bots[slot - 1] || null;
}

function clientCharForSlot(slot) {
  if (slot === net.selfSlot) return player;
  return clientSlotChars.get(slot) || null;
}

function rebuildClientSlotChars() {
  clientSlotChars.clear();
  let bi = 0;
  for (let slot = 0; slot < net.maxPlayers; slot++) {
    if (slot === net.selfSlot) continue;
    if (bi < bots.length) clientSlotChars.set(slot, bots[bi++]);
  }
}

function slotOwnerId(slot) {
  if (slot === 0) return 'host';
  return net.peerBySlot.get(slot) || `bot:${slot}`;
}

function slotSkin(slot) {
  if (slot === 0) return state.selectedSkin;
  const pid = net.peerBySlot.get(slot);
  return pid ? net.peerSkins.get(pid) || 'cyan' : null;
}

// Estado remoto vira alvo de interpolação; nada teleporta (exceto o primeiro
// contato, absorvido pelo lerp rápido do passo fixo).
function setRemoteTarget(ch, e) {
  if (!ch || !e) return;
  // Defesa em profundidade: net.js já sanea o pacote, mas nenhuma coordenada
  // não finita pode entrar na interpolação e envenenar a posição do corpo.
  if (!Number.isFinite(e.x) || !Number.isFinite(e.y) || !Number.isFinite(e.z)) return;
  if (!ch.netTarget) ch.netTarget = { x: ch.pos.x, y: ch.pos.y, z: ch.pos.z };
  ch.netTarget.x = e.x;
  ch.netTarget.y = e.y;
  ch.netTarget.z = e.z;
  ch.netVy = e.vy || 0;
  ch.netVx = e.vx || 0;
  ch.netVz = e.vz || 0;
  ch.netAt = performance.now() / 1000;
  ch.netRun = e.run || 0;
  ch.netFacing = e.facing || 0;
  ch.netDashing = !!e.dashing;
  if (e.alive === false && ch.alive) {
    ch.alive = false;
    ch.deadTimer = 0;
    ch.dashTime = 0;
  }
}

function interpolateRemoteChar(ch, h) {
  if (!ch.netTarget) return;
  // Extrapolação curta: o alvo anda pela velocidade do pacote por até 0,08 s
  // (idade do snapshot), então o corpo não fica para trás entre pacotes de
  // 30 Hz. O eixo Z converge mais rápido — é nele que as paredes empurram.
  const age = ch.netAt ? Math.min(0.08, Math.max(0, performance.now() / 1000 - ch.netAt)) : 0;
  const tx = ch.netTarget.x + (ch.netVx || 0) * age;
  const ty = ch.netTarget.y + (ch.netVy || 0) * age;
  const tz = ch.netTarget.z + (ch.netVz || 0) * age;
  const k = 1 - Math.exp(-h * 12);
  const kz = 1 - Math.exp(-h * 20);
  ch.pos.x += (tx - ch.pos.x) * k;
  ch.pos.y += (ty - ch.pos.y) * k;
  ch.pos.z += (tz - ch.pos.z) * kz;
  ch.vel.x = 0;
  ch.vel.z = 0;
  ch.vel.y = ch.netVy || 0;
  ch.runSpeed = ch.netRun || 0;
  ch.facing = ch.netFacing || 0;
  ch.grounded = ch.pos.y <= 0.02;
  ch.dashTime = ch.netDashing ? Math.max(ch.dashTime, 0.05) : 0;
}

// Um bot por passo fixo, conforme o dono do slot: cliente recebe interpolado,
// slot de cliente no host recebe o estado que o cliente reportou, o resto
// continua com IA normal.
// Depenetração de parede para personagem remoto: a latência faz o modelo
// afundar na caixa entre dois snapshots, mesmo com a física do dono correta.
// Se o corpo sobrepõe caixa sólida/espinho/quebrável não quebrada, empurra
// suave para a face frontal (bz + d/2 + radius) — ou pousa no topo quando os
// pés já estão acima de 70% dele (pulo por cima da parede, não através dela).
function resolveRemoteWallOverlap(ch) {
  const radius = PHYS.player.radius;
  const bodyH = PHYS.bodyH;
  for (const wall of walls) {
    const wz = wall.group.position.z;
    if (Math.abs(wz - ch.pos.z) > 9) continue;
    for (const b of wall.boxes) {
      if (b.broken || b.laser) continue;
      if (Math.abs(ch.pos.x - b.x) >= b.w / 2 + radius) continue;
      const bz = wz + b.z;
      if (Math.abs(ch.pos.z - bz) >= b.d / 2 + radius) continue;
      const top = b.y + b.h / 2;
      const bottom = b.y - b.h / 2;
      if (ch.pos.y >= top || ch.pos.y + bodyH <= bottom) continue;
      if (ch.pos.y > top * 0.7) {
        ch.pos.y = top;
        if (ch.netTarget) ch.netTarget.y = top;
      } else {
        ch.pos.z = bz + b.d / 2 + radius;
        if (ch.netTarget) ch.netTarget.z = ch.pos.z;
      }
      return; // um empurrão por passo; o resto se resolve nos próximos
    }
  }
}

function resolveRemoteOverlaps() {
  if (net.role === 'offline') return;
  for (let bi = 0; bi < bots.length; bi++) {
    const bot = bots[bi];
    if (!bot.alive) continue;
    if (net.role === 'client') resolveRemoteWallOverlap(bot);
    else if (net.peerBySlot.has(bi + 1)) resolveRemoteWallOverlap(bot);
  }
}

// Etiquetas HOST/P2/P3 sobre os jogadores humanos do online. Bots não têm
// tag; quando um slot humano volta a ser bot (queda de peer), a tag sai.
const clientHumanSlots = new Set();

function clearNameTag(ch) {
  if (!ch || !ch.netTag) return;
  const sprite = ch.netTag;
  if (sprite.parent) sprite.parent.remove(sprite);
  else if (ch.bean && ch.bean.group) ch.bean.group.remove(sprite);
  const mat = sprite.material;
  if (mat) {
    const tex = mat.map;
    // Solta as referências antes do dispose: a textura do canvas e o
    // SpriteMaterial são donos únicos da tag e não podem sobrar no descarte.
    mat.map = null;
    if (tex) tex.dispose();
    mat.dispose();
  }
  ch.netTag = null;
  ch.netTagText = null;
  ch.netTagVariant = null;
}

function clearAllNameTags() {
  for (const ch of characters) clearNameTag(ch);
}

function setNameTag(ch, text, variant = 'human') {
  if (!ch || !ch.bean) return;
  if (text == null) {
    clearNameTag(ch);
    return;
  }
  if (ch.netTag && ch.netTagText === text && ch.netTagVariant === variant) return;
  clearNameTag(ch);
  const sprite = createNameTag(text, variant);
  ch.bean.group.add(sprite);
  ch.netTag = sprite;
  ch.netTagText = text;
  ch.netTagVariant = variant;
}

function syncNameTags() {
  const inMatch = state.mode === 'playing' || state.mode === 'dying';
  if (!inMatch) {
    clearAllNameTags();
    return;
  }
  if (net.role === 'offline') {
    // Solo: apelidos leves nos bots; o jogador local não ganha tag.
    clearNameTag(player);
    for (let bi = 0; bi < bots.length; bi++) {
      setNameTag(bots[bi], BOT_NAMES[bi % BOT_NAMES.length], 'bot');
    }
    return;
  }
  if (net.role === 'host') {
    setNameTag(player, 'HOST');
    for (let bi = 0; bi < bots.length; bi++) {
      const slot = bi + 1;
      if (net.peerBySlot.has(slot)) setNameTag(bots[bi], `P${slot + 1}`);
      else clearNameTag(bots[bi]);
    }
    return;
  }
  for (let slot = 0; slot < net.maxPlayers; slot++) {
    const ch = clientCharForSlot(slot);
    if (!ch) continue;
    if (slot === 0) setNameTag(ch, 'HOST');
    else if (slot === net.selfSlot || clientHumanSlots.has(slot)) setNameTag(ch, `P${slot + 1}`);
    else clearNameTag(ch);
  }
}

// ── Modo espectador (morrer com humano vivo no online) ──
// O slot do jogador local sai de cena, mas a partida continua: a câmera
// persegue o humano vivo escolhido e o banner troca/sai à vontade. Quando o
// último humano cai, stepSpectator encerra e a tela final volta ao normal.
function spectateChar(slot) {
  if (net.role === 'host') return hostCharForSlot(slot);
  if (net.role === 'client') return clientCharForSlot(slot);
  return null;
}

function spectateTag(slot) {
  return slot === 0 ? 'HOST' : `P${slot + 1}`;
}

function humanSlotsAll() {
  if (net.role === 'host') return netHumanSlots();
  if (net.role === 'client') {
    const slots = new Set([0]);
    if (net.selfSlot >= 0) slots.add(net.selfSlot);
    for (const slot of clientHumanSlots) slots.add(slot);
    return [...slots].sort((a, b) => a - b);
  }
  return [];
}

function aliveHumanSlots() {
  return humanSlotsAll().filter((slot) => {
    const ch = spectateChar(slot);
    return ch && ch.alive;
  });
}

function updateSpectateBar() {
  if (!ui.spectateBar) return;
  const show =
    net.role !== 'offline' &&
    state.spectating &&
    (state.mode === 'playing' || state.mode === 'dying');
  ui.spectateBar.classList.toggle('hidden', !show);
  if (!show) return;
  if (ui.spectateLabel) {
    ui.spectateLabel.textContent = `ASSISTINDO: ${spectateTag(state.spectateSlot)}`;
  }
  if (ui.btnSpectateSwap) {
    ui.btnSpectateSwap.style.display = aliveHumanSlots().length >= 2 ? 'inline-flex' : 'none';
  }
}

function cycleSpectate(dir = 1) {
  if (!state.spectating) return;
  const alive = aliveHumanSlots();
  if (alive.length < 2) return;
  const idx = Math.max(0, alive.indexOf(state.spectateSlot));
  state.spectateSlot = alive[(idx + dir + alive.length) % alive.length];
  updateSpectateBar();
}

function enterSpectate() {
  const alive = aliveHumanSlots();
  state.spectatePending = false;
  if (!alive.length) {
    showDead();
    return;
  }
  state.spectating = true;
  state.spectateSlot = alive[0];
  state.mode = 'playing';
  showScreen(null);
  updateSpectateBar();
  showToast(`ASSISTINDO: ${spectateTag(state.spectateSlot)}`);
}

function exitSpectateToMenu() {
  const wasOnline = net.role !== 'offline';
  state.spectating = false;
  state.spectateSlot = -1;
  state.spectatePending = false;
  if (wasOnline) netLeave();
  clearAllNameTags();
  state.mode = 'menu';
  resetDemo();
  showScreen('menu');
  updateSpectateBar();
  syncLeaveMatchBtn();
  showToast(wasOnline ? 'SAIU DA SALA' : 'VOLTOU AO MENU');
}

// SAIR durante a partida: qualquer modo/plataforma (solo incluso), fora do
// espectador (lá o banner já tem SAIR) e fora da pausa (lá quem cobre é o
// botão da tela de pausa). Online, volta ao lobby com o painel da sala aberto.
function syncLeaveMatchBtn() {
  if (!ui.btnLeaveMatch) return;
  const show =
    !state.spectating &&
    (state.mode === 'playing' || state.mode === 'dying');
  ui.btnLeaveMatch.style.display = show ? 'inline-flex' : 'none';
}

function leaveMatchToLobby() {
  const wasOnline = net.role !== 'offline';
  exitSpectateToMenu();
  if (wasOnline) {
    showOnlinePanel(true);
    refreshLobbyUI();
  }
}

// Por passo fixo: alvo eliminado troca para o próximo humano vivo; sem
// humano vivo, o espectador recebe a tela final (quem assiste já morreu).
// Devolve true quando encerrou (o chamador pula o resto do passo).
function stepSpectator() {
  if (!state.spectating) return false;
  const alive = aliveHumanSlots();
  const selfSlot = net.role === 'host' ? 0 : net.selfSlot;
  if (!alive.length || (alive.length === 1 && !alive.includes(selfSlot))) {
    state.spectating = false;
    state.spectateSlot = -1;
    updateSpectateBar();
    showDead();
    return true;
  }
  if (!alive.includes(state.spectateSlot)) {
    state.spectateSlot = alive[0];
    updateSpectateBar();
  }
  return false;
}

// Conjunto de beans humanos da sala, por papel: host = slot 0 + clientes
// conectados; client = eu + slot 0 + humanos dos snapshots/lobby/start.
function computeHumanCharSet() {
  const set = new Set();
  if (net.role === 'host') {
    set.add(player);
    for (const slot of net.peerBySlot.keys()) {
      const ch = bots[slot - 1];
      if (ch) set.add(ch);
    }
  } else if (net.role === 'client') {
    set.add(player);
    const slots = new Set([0]);
    if (net.selfSlot >= 0) slots.add(net.selfSlot);
    for (const slot of clientHumanSlots) slots.add(slot);
    for (const slot of slots) {
      const ch = clientCharForSlot(slot);
      if (ch) set.add(ch);
    }
  }
  return set;
}

// Início de partida online: slot sem humano é desativado de vez (morto e
// invisível) — nada de bot completando a sala.
function applyOnlineHumansOnly() {
  if (net.role === 'offline') {
    onlineHumanChars = null;
    return;
  }
  const set = computeHumanCharSet();
  onlineHumanChars = set;
  for (const ch of characters) {
    if (!set.has(ch)) {
      ch.alive = false;
      ch.bean.group.visible = false;
      ch.bean.shadow.visible = false;
    }
  }
}

// Transição no meio da partida (peer entrou/saiu da sala): humano novo é
// ativado no slot dele; slot abandonado volta a ficar morto e invisível.
function syncHumanSetMidMatch() {
  if (net.role === 'offline') {
    onlineHumanChars = null;
    return;
  }
  const set = computeHumanCharSet();
  const prev = onlineHumanChars;
  onlineHumanChars = set;
  if (state.mode !== 'playing' && state.mode !== 'dying') return;
  for (const ch of characters) {
    const isHuman = set.has(ch);
    const wasHuman = prev ? prev.has(ch) : isHuman;
    if (isHuman && !wasHuman) {
      ch.alive = true;
      ch.deadTimer = 0;
      ch.bean.group.visible = true;
      ch.bean.shadow.visible = true;
    } else if (!isHuman) {
      ch.alive = false;
      ch.bean.group.visible = false;
      ch.bean.shadow.visible = false;
    }
  }
  updateHud();
}

// Vitória online: restou exatamente um humano (sala com 2+) — ele vence.
// O host anuncia para todos; o vencedor local usa o winTimer existente e
// o cliente vencedor mostra a tela assim que o aviso chega.
// Publica o placar pro net.js carregar junto no lobby de quem entrar.
function syncScoresToNet() {
  net.scoresSnapshot = Object.fromEntries(roomScores);
}

function applyScoresObject(scores) {
  if (!scores || typeof scores !== 'object' || Array.isArray(scores)) return;
  const clean = [];
  // MAX_PLAYERS slots: valida chave e vitórias antes de tocar no Map.
  for (let slot = 0; slot < MAX_PLAYERS; slot++) {
    if (!Object.prototype.hasOwnProperty.call(scores, slot)) continue;
    const wins = scores[slot];
    if (!Number.isInteger(wins) || wins < 0 || wins > 999999) continue;
    clean.push([slot, wins]);
  }
  roomScores.clear();
  for (const [slot, wins] of clean) roomScores.set(slot, wins);
  syncScoresToNet();
}

// Pílula do placar: online (partida ou telas finais), logo abaixo do ONDA.
function syncScoreboard() {
  const el = ui.roomScoreboard;
  if (!el) return;
  const show = net.role !== 'offline' && state.mode !== 'menu';
  el.style.display = show ? '' : 'none';
  if (!show) {
    lastScoreText = '';
    return;
  }
  const text = humanSlotsAll()
    .map((slot) => `${spectateTag(slot)} ${roomScores.get(slot) || 0}🏆`)
    .join(' × ');
  if (text !== lastScoreText) {
    lastScoreText = text;
    el.textContent = text;
  }
}

function checkOnlineHumanWin() {
  if (net.role === 'offline' || state.endless) return;
  if (state.mode !== 'playing' && state.mode !== 'dying') return;
  if (humanSlotsAll().length < 2) return;
  const alive = aliveHumanSlots();
  if (alive.length !== 1) return;
  const winnerSlot = alive[0];
  const isSelf = net.role === 'host' ? winnerSlot === 0 : winnerSlot === net.selfSlot;
  if (net.role === 'host') {
    if (onlineWinSent) return;
    onlineWinSent = true;
    roomScores.set(winnerSlot, (roomScores.get(winnerSlot) || 0) + 1);
    syncScoresToNet();
    netBroadcast({
      type: 'win',
      slot: winnerSlot,
      id: slotOwnerId(winnerSlot),
      scores: Object.fromEntries(roomScores)
    });
    if (isSelf) state.winTimer = Math.max(state.winTimer, 1.5);
  } else if (isSelf && player.alive) {
    state.winTimer = Math.max(state.winTimer, 1.5);
  }
}

function onNetWin(msg) {
  // Placar autoritativo do host primeiro (mesmo se a tela final já abriu
  // pelo winTimer local); sem scores no pacote, soma só esta vitória.
  if (msg.scores) applyScoresObject(msg.scores);
  else {
    roomScores.set(msg.slot, (roomScores.get(msg.slot) || 0) + 1);
    syncScoresToNet();
  }
  if (state.mode === 'win' || state.mode === 'dead') return;
  state.spectating = false;
  state.spectateSlot = -1;
  state.spectatePending = false;
  if (msg.slot === net.selfSlot) {
    showWin();
  } else {
    if (!state.deadReason) state.deadReason = 'o último humano da sala venceu.';
    showDead();
  }
  updateSpectateBar();
}

// Botões das telas finais por papel: host revancha, cliente aguarda (e pode
// sair da sala), solo restaura o padrão.
function syncEndScreenButtons() {
  const role = net.role;
  if (ui.btnAgain) {
    if (role === 'host') {
      ui.btnAgain.textContent = 'REVANCHE';
      ui.btnAgain.disabled = false;
    } else if (role === 'client') {
      ui.btnAgain.textContent = 'AGUARDANDO HOST...';
      ui.btnAgain.disabled = true;
    } else {
      ui.btnAgain.textContent = 'JOGAR DE NOVO';
      ui.btnAgain.disabled = false;
    }
  }
  if (ui.btnRetry) {
    if (role === 'host') {
      ui.btnRetry.textContent = 'REVANCHE';
      ui.btnRetry.disabled = false;
    } else if (role === 'client') {
      ui.btnRetry.textContent = 'AGUARDANDO HOST...';
      ui.btnRetry.disabled = true;
    } else {
      ui.btnRetry.innerHTML = 'TENTAR DE NOVO <kbd>R</kbd>';
      ui.btnRetry.disabled = false;
    }
  }
  // SAIR DA PARTIDA vale para host e cliente: online, sempre ao lado do
  // REVANCHE/AGUARDANDO; solo, escondido para manter o menu limpo.
  const showLeave = role !== 'offline';
  if (ui.btnLeaveWin) ui.btnLeaveWin.style.display = showLeave ? 'inline-flex' : 'none';
  if (ui.btnLeaveDead) ui.btnLeaveDead.style.display = showLeave ? 'inline-flex' : 'none';
}

function onAgainClick() {
  if (net.role === 'host') {
    startOnlineMatch();
    return;
  }
  if (net.role === 'client') return; // aguardando o host: botão desabilitado
  startGame();
}


// Chão da arena: 100% sólido e nivelado durante toda a partida (sem painéis
// que caem — o piso é sempre presente dentro de ARENA.halfW/halfL).

function stepBot(bot, index, h) {
  if (!bot.alive) {
    // Slot online sem humano: fica morto e invisível, sem cair eternamente.
    if (onlineHumanChars && !onlineHumanChars.has(bot)) return;
    updateDead(bot, h);
    return;
  }
  if (net.role === 'client') {
    interpolateRemoteChar(bot, h);
    return;
  }
  if (net.role === 'host' && net.peerBySlot.has(index + 1)) {
    interpolateRemoteChar(bot, h);
    return;
  }
  physics.simulateCharacter(bot, h, botAI.botIntent(bot, h));
}

function applyRemoteBreak(wallSeq, boxIndex) {
  const wall = walls.find((w) => w.netSeq === wallSeq);
  if (!wall) return false;
  if (!Number.isInteger(boxIndex) || boxIndex < 0 || boxIndex >= wall.boxes.length) return false;
  const b = wall.boxes[boxIndex];
  if (!b || b.broken || !b.breakable) return false;
  netFlags.applyingRemoteBreak = true;
  try {
    physics.breakBox(wall, b, null);
  } finally {
    netFlags.applyingRemoteBreak = false;
  }
  return true;
}

function applyRemoteElim(msg) {
  const ch = net.role === 'host' ? hostCharForSlot(msg.slot) : clientCharForSlot(msg.slot);
  if (!ch || !ch.alive) return false;
  ch.alive = false;
  ch.deadTimer = 0;
  ch.dashTime = 0;
  checkOnlineHumanWin();
  updateHud();
  return true;
}

// Emojis rápidos: mostram no próprio bean na hora e, online, viajam como
// evento confiável (host retransmite aos outros). Teclas 1-4 ou barra.
const EMOTES = ['😂', '💀', '👑', '🔥'];

function applyRemoteEmote(ch, emoji) {
  if (!ch || !EMOTES.includes(emoji)) return false;
  showBeanEmote(ch.bean, emoji, visualTime);
  return true;
}

function sendEmote(emoji) {
  if (!EMOTES.includes(emoji) || state.spectating) return;
  showBeanEmote(player.bean, emoji, visualTime);
  if (net.role === 'host') {
    netBroadcast({ type: 'emote', slot: 0, emoji });
  } else if (net.role === 'client') {
    netSendToHost({ type: 'emote', slot: net.selfSlot, emoji });
  }
}

function onNetEmote(msg) {
  applyRemoteEmote(clientCharForSlot(msg.slot), msg.emoji);
}

function onNetRemoteEmote(msg, fromPeerId) {
  const slot = net.slotByPeer.get(fromPeerId);
  if (slot == null) return;
  if (applyRemoteEmote(hostCharForSlot(slot), msg.emoji)) {
    netBroadcast(msg, fromPeerId);
  }
}

function syncEmoteBar() {
  if (ui.emoteBar) ui.emoteBar.style.display = state.mode === 'playing' ? 'flex' : 'none';
}

// Skin do remoto: aplica o traje completo quando o id muda (snapshot/state
// trazem a skin a cada pacote; sem mudança, custo zero por pacote).
function applyRemoteSkin(ch, skinId) {
  if (!ch || !skinId || ch.netSkinId === skinId) return;
  ch.netSkinId = skinId;
  const skin = skinById(skinId);
  applyBeanSkin(ch.bean, skin);
  ch.trailColor = skin.trail;
}

function onNetClientState(peerId, msg) {
  const slot = net.slotByPeer.get(peerId);
  if (slot == null) return;
  const ch = bots[slot - 1];
  if (!ch) return;
  setRemoteTarget(ch, msg);
  applyRemoteSkin(ch, msg.skin);
  checkOnlineHumanWin();
}

function onNetSnap(msg) {
  if (net.role !== 'client') return;
  if (msg.seq != null) {
    if (msg.seq <= netLastSnapSeq) return; // snapshot velho: descarta
    netLastSnapSeq = msg.seq;
  }
  // Relógio do host: blocos móveis (sliding/sweeper) usam sin(state.time * speed)
  // nos dois lados, então o cliente precisa acompanhar o tempo do host. O
  // fixedUpdate converge suavemente para este alvo extrapolado.
  if (Number.isFinite(msg.t)) {
    netClock.target = msg.t;
    netClock.at = performance.now();
    netClock.active = true;
  }
  for (const e of msg.p || []) {
    if (e.id && e.id !== 'host' && !String(e.id).startsWith('bot:')) clientHumanSlots.add(e.slot);
    else if (e.id && String(e.id).startsWith('bot:')) clientHumanSlots.delete(e.slot);
    if (e.slot === net.selfSlot) continue;
    const ch = clientSlotChars.get(e.slot);
    setRemoteTarget(ch, e);
    applyRemoteSkin(ch, e.skin);
  }
  checkOnlineHumanWin();
}

function onNetSpawn(msg) {
  if (net.role !== 'client') return;
  // O PRNG do cliente só existe depois do 'start' (onNetStart). Sem ele não há
  // layout para reconstruir: descarta o spawn em vez de semear com zero (o que
  // desincronizava o PRNG e todas as paredes seguintes).
  if (!clientRng) return;
  // Replay do sorteio do host: o host chama pickPattern(wave, hostRng, last) e
  // buildPattern(name, wave, hostRng). pickPattern é determinístico para o
  // mesmo PRNG + mesmo lastPattern, então o cliente consome a mesma quantidade
  // de sorteios e reconstrói caixas idênticas com o nome que veio no pacote.
  pickPattern(msg.wave, clientRng, lastClientPattern);
  lastClientPattern = msg.name;
  const data = buildPattern(msg.name, msg.wave, clientRng);

  // Compensação de latência: a parede nasceu no host em msg.t e já andou
  // speed × (agora_do_host − msg.t) até este pacote chegar. O relógio do
  // cliente converge para o do host via snapshots (netClock); sem isso a
  // parede local ficava atrás por latência × speed e a colisão local não
  // batia com a do host. O avanço é limitado para um pacote atrasado não
  // projetar a parede para dentro da arena de uma vez.
  const hostNow = netClock.active
    ? netClock.target + Math.min(0.25, Math.max(0, (performance.now() - netClock.at) / 1000))
    : msg.t;
  const elapsed = Math.min(3, Math.max(0, hostNow - msg.t));
  const startZ = ARENA.spawnZ + msg.speed * elapsed;
  if (startZ > ARENA.despawnZ) return; // a parede já saiu da arena no host
  const wall = createWall(data, msg.speed, startZ);
  wall.netSeq = msg.seq;
  walls.push(wall);
  if (msg.wave > state.wave) state.wave = msg.wave;
}

function beginOnlineMatch() {
  onlineWinSent = false;
  netSpawnSeq = 0;
  netSnapSeq = 0;
  netLastSnapSeq = -1;
  netClock.active = false;
  netClock.target = 0;
  netClock.at = 0;
  resetGame();
  state.mode = 'playing';
  acc = 0;
  showScreen(null);
  syncRotationPause();
  updateHud();
  hideOnlinePanel();
  showToast('ONLINE — SOBREVIVA', 'wave');
}

function startOnlineMatch() {
  if (net.role !== 'host') return;
  const seed = (Math.random() * 0xffffffff) >>> 0;
  hostRng = createSeededRng(seed);
  physics.resetRandom(seed);
  beginOnlineMatch();
  netBroadcast({ type: 'start', seed, humans: netHumanSlots(), scores: Object.fromEntries(roomScores) });
}

function onNetStart(msg) {
  if (net.role !== 'client') return;
  clientRng = createSeededRng(msg.seed >>> 0);
  physics.resetRandom(msg.seed >>> 0);
  lastClientPattern = null;
  clientHumanSlots.clear();
  if (Array.isArray(msg.humans)) {
    for (const slot of msg.humans) clientHumanSlots.add(slot);
  }
  if (msg.scores) applyScoresObject(msg.scores);
  rebuildClientSlotChars();
  beginOnlineMatch();
}

function onNetDisconnect() {
  netLeave(true);
  clearAllNameTags();
  state.mode = 'menu';
  resetDemo();
  showScreen('menu');
  showOnlinePanel(false);
  refreshLobbyUI();
  showToast('HOST CAIU — DE VOLTA AO MENU');
}

// Envio a 30 Hz a partir do loop de render: host manda snapshot de todos os
// slots; cliente manda o próprio estado. Fora de partida, nada trafega.
function netTick(dt) {
  syncLeaveMatchBtn();
  syncEmoteBar();
  syncScoreboard();
  syncNameTags();
  if (net.role === 'offline') return;
  updateSpectateBar();
  if (state.mode !== 'playing' && state.mode !== 'dying') {
    netSendAcc = 0;
    return;
  }
  netSendAcc += dt;
  if (netSendAcc < NET_SNAP_INTERVAL) return;
  netSendAcc %= NET_SNAP_INTERVAL;

  if (net.role === 'host') {
    const p = characters.map((ch, i) => ({
      slot: i,
      id: slotOwnerId(i),
      x: +ch.pos.x.toFixed(3),
      y: +ch.pos.y.toFixed(3),
      z: +ch.pos.z.toFixed(3),
      vy: +ch.vel.y.toFixed(3),
      vx: +ch.vel.x.toFixed(3),
      vz: +ch.vel.z.toFixed(3),
      dashing: ch.dashTime > 0,
      alive: ch.alive,
      run: +ch.runSpeed.toFixed(2),
      grounded: ch.grounded,
      facing: +ch.facing.toFixed(2),
      skin: slotSkin(i)
    }));
    netBroadcastSnap({ type: 'snap', seq: ++netSnapSeq, t: +state.time.toFixed(2), p });
  } else {
    netSendStateToHost({
      type: 'state',
      seq: ++netClientStateSeq,
      x: +player.pos.x.toFixed(3),
      y: +player.pos.y.toFixed(3),
      z: +player.pos.z.toFixed(3),
      vy: +player.vel.y.toFixed(3),
      vx: +player.vel.x.toFixed(3),
      vz: +player.vel.z.toFixed(3),
      dashing: player.dashTime > 0,
      alive: player.alive,
      run: +player.runSpeed.toFixed(2),
      grounded: player.grounded,
      facing: +player.facing.toFixed(2),
      skin: state.selectedSkin
    });
  }
}

// ── UI do painel de sala ──
function setOnlineStatus(text) {
  if (ui.onlineStatus) ui.onlineStatus.textContent = text;
}

function showOnlinePanel(show) {
  if (ui.onlinePanel) ui.onlinePanel.classList.toggle('hidden', !show);
}

function hideOnlinePanel() {
  showOnlinePanel(false);
}

function refreshLobbyUI(info) {
  let count = 1;
  if (info && Number.isFinite(info.count)) count = info.count;
  else if (net.role === 'host') count = 1 + net.slotByPeer.size;
  if (ui.roomCount) ui.roomCount.textContent = `JOGADORES NA SALA: ${count}/${net.maxPlayers}`;
  if (net.code && ui.roomCode) ui.roomCode.textContent = net.code;
  if (ui.btnStartOnline) ui.btnStartOnline.disabled = net.role !== 'host';
}

function spawnPattern() {
  const spawnWave = state.wave;
  // Host online: o MESMO PRNG semeado alimenta o sorteio do padrão e o layout;
  // o cliente repete os dois sorteios na mesma ordem (onNetSpawn), mantendo as
  // caixas idênticas nas duas pontas.
  const rng = net.role === 'host' && hostRng ? hostRng : Math.random;
  const name = pickPattern(spawnWave, rng, lastHostPattern);
  lastHostPattern = name;
  const data = buildPattern(name, spawnWave, rng);
  const pace = wavePace(state.wave);
  const base = Math.min(
    WAVE.maxSpeed,
    (WAVE.baseSpeed + (state.wave - 1) * WAVE.speedPerWave) * pace.speedFactor
  );
  const wall = createWall(data, base * data.speedMult);
  if (net.role === 'host') {
    wall.netSeq = ++netSpawnSeq;
    netBroadcast({
      type: 'spawn',
      name,
      wave: spawnWave,
      speed: wall.speed,
      seq: wall.netSeq,
      // Tempo de simulação do host em que a parede nasceu: o cliente usa para
      // compensar a latência do pacote e avançar a parede até a posição real.
      t: +state.time.toFixed(3)
    });
  }
  walls.push(wall);

  state.spawnIndex += 1;
  const nextWave = Math.floor(state.spawnIndex / WAVE.perWave) + 1;
  if (nextWave > state.wave) {
    state.wave = nextWave;
    audio.wave();
    triggerWaveFlash();

    // Skin nova: a onda bateu exatamente o unlockWave de uma skin que o
    // recorde anterior ainda não cobria.
    const unlocked = PLAYER_SKINS.find(
      (skin) => skin.unlockWave === state.wave && skin.unlockWave > state.bestWave
    );
    showToast(unlocked ? `NOVA SKIN: ${unlocked.name}` : `ONDA ${state.wave}`, 'wave');
  }

  // O intervalo usa a onda já atualizada, como no spawner original.
  const gapPace = wavePace(state.wave);
  const gap = Math.max(
    WAVE.minGap,
    (WAVE.baseGap - (state.wave - 1) * WAVE.gapPerWave) * gapPace.gapFactor
  );
  state.spawnTimer = gap * (0.85 + Math.random() * 0.3);
}

// ───────────────────────────── Input ─────────────────────────────
const keys = new Set();

// Stick virtual: mx/mz normalizados em -1..1. Fica zerado no desktop, onde
// não há ponteiro grosso, e não interfere em nada do teclado.
const touch = { mx: 0, mz: 0, active: false };

// Preenchido pelo setupTouchControls quando o joystick existe no DOM. O pause
// por rotação usa isto para soltar o dedo que estiver no stick.
let resetTouchStick = () => {};

// ───────────────────────────── Mobile: paisagem ─────────────────────────────
// Em touch, tocar em JOGAR também é o gesto que autoriza a tela cheia. O
// Chrome Android só aceita orientation.lock() com o documento em fullscreen;
// quando alguma das duas APIs não existe (iOS Safari, webview), o overlay de
// retrato assume e segura a partida. As media queries aqui são exatamente as
// mesmas do CSS, então o jogo e o overlay nunca discordam.
const coarsePointer = window.matchMedia('(pointer: coarse)');
const portraitViewport = window.matchMedia('(orientation: portrait)');

// Leitura por função para o gate poder ser exercitado na verificação headless
// (o objeto continua exposto na API de depuração). Em produção é o mesmo
// matchMedia do CSS.
const mediaGate = {
  coarse: () => window.matchMedia('(pointer: coarse)').matches,
  portrait: () => window.matchMedia('(orientation: portrait)').matches
};

let rotatePause = false;
let rotatePrevMode = 'playing';

function lockLandscape() {
  const so = screen.orientation;
  if (!so || typeof so.lock !== 'function') return;
  so.lock('landscape').catch(() => {
    /* lock negado (sem fullscreen ou navegador sem suporte): cai no overlay */
  });
}

async function enterImmersiveMode() {
  if (!mediaGate.coarse()) return;
  const el = document.documentElement;
  try {
    if (!document.fullscreenElement && typeof el.requestFullscreen === 'function') {
      await el.requestFullscreen({ navigationUI: 'hide' });
    }
  } catch {
    /* iOS recusa fullscreen de elemento: o lock falha em seguida e o overlay cobre */
  }
  lockLandscape();
}

// Retrato em touch congela a simulação e devolve o modo anterior ao voltar
// para paisagem. Pausa manual (ESC) é preservada: só o pause da rotação volta.
function syncRotationPause() {
  if (mediaGate.coarse() && mediaGate.portrait()) {
    if (rotatePause) return;
    if (state.mode !== 'playing' && state.mode !== 'dying') return;
    rotatePrevMode = state.mode;
    rotatePause = true;
    state.mode = 'paused';
    showScreen(null);
    keys.clear();
    resetTouchStick();
    return;
  }
  if (!rotatePause) return;
  rotatePause = false;
  if (state.mode === 'paused') {
    state.mode = rotatePrevMode;
    showScreen(null);
  }
  rotatePrevMode = 'playing';
}

portraitViewport.addEventListener('change', syncRotationPause);
coarsePointer.addEventListener('change', syncRotationPause);

// Sair e voltar de fullscreen derruba o lock em alguns navegadores.
document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement && mediaGate.coarse()) lockLandscape();
});

// Campos de texto do mini-player (busca do YouTube) consomem o teclado:
// nenhum atalho ou movimento do jogo dispara enquanto o usuário digita.
function isMusicTextField(target) {
  if (!(target instanceof Element) || !target.closest('#music-panel')) return false;
  if (target instanceof HTMLTextAreaElement) return true;
  if (target instanceof HTMLInputElement) {
    return !['range', 'button', 'checkbox', 'radio', 'submit', 'reset'].includes(target.type);
  }
  return target.isContentEditable;
}

function moveDir() {
  let mx =
    (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) -
    (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  let mz =
    (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) -
    (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0);
  if (touch.active) {
    mx += touch.mx;
    mz += touch.mz;
    const len = Math.hypot(mx, mz);
    if (len > 1) {
      mx /= len;
      mz /= len;
    }
  }
  // Controle direto padrão: W/S em Z e A/D em X, sem rotação pela câmera.
  return { mx, mz };
}

function playerIntent() {
  const d = moveDir();
  return { mx: d.mx, mz: d.mz, jump: false, dash: false, dx: d.mx, dz: d.mz };
}

// Tempo estimado até o chão da plataforma. Usado só para decidir entre buffer
// de pulo e dash quando o Espaço é apertado já na descida.
function predictedGroundTime(ch) {
  if (ch.vel.y >= 0) return Infinity;
  if (Math.abs(ch.pos.x) > ARENA.halfW || Math.abs(ch.pos.z) > ARENA.halfL) return Infinity;
  const g = PHYS.gravity * PHYS.fallMultiplier;
  const disc = ch.vel.y * ch.vel.y - 2 * g * ch.pos.y;
  if (disc < 0) return Infinity;
  return (-ch.vel.y - Math.sqrt(disc)) / g;
}

function playerSpace() {
  if (state.mode !== 'playing' || !player.alive) return;
  audio.init();
  // O input fica registrado por 0,1 s: se o chão chegar nesse intervalo, o
  // pulo sai no mesmo quadro da aterrissagem.
  player.jumpBuffer = PHYS.player.jumpBuffer;
  if (player.grounded || player.coyote > 0) {
    physics.tryJump(player);
    return;
  }
  // Prestes a aterrissar: prioriza o pulo bufferizado em vez de gastar o dash.
  if (predictedGroundTime(player) <= PHYS.player.jumpBuffer) return;
  const d = moveDir();
  physics.tryDash(player, d.mx, d.mz);
}

function playerDashKey() {
  if (state.mode !== 'playing' || !player.alive) return;
  audio.init();
  const d = moveDir();
  physics.tryDash(player, d.mx, d.mz);
}

function toggleMute() {
  audio.init();
  const muted = audio.toggleMute();
  ui.mute.textContent = muted ? 'SOM OFF' : 'SOM ON';
  ui.mute.classList.toggle('off', muted);
}

function togglePause() {
  // Retrato em touch: o overlay de rotação manda no pause; um ESC de teclado
  // físico não pode despausar a partida por baixo dele.
  if (rotatePause) return;
  if (state.mode === 'playing') {
    state.mode = 'paused';
    showScreen('pause');
    audio.ui();
  } else if (state.mode === 'paused') {
    state.mode = 'playing';
    showScreen(null);
    audio.ui();
  }
}

window.addEventListener('keydown', (e) => {
  const code = e.code;
  // Digitando no mini-player: WASD, Espaço, setas, P, M e R ficam com o campo.
  if (isMusicTextField(e.target)) return;
  // Slider de volume focado: as setas ajustam o slider em vez de mover o bean.
  if (e.target instanceof HTMLInputElement && e.target.type === 'range' && code.startsWith('Arrow')) {
    return;
  }
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
    e.preventDefault();
  }
  if (e.repeat) return;

  if (code === 'Space') {
    playerSpace();
    return;
  }
  if (code === 'ShiftLeft' || code === 'ShiftRight') {
    playerDashKey();
    return;
  }
  if (code === 'KeyM') {
    toggleMute();
    return;
  }
  if (code === 'Escape' || code === 'KeyP') {
    togglePause();
    return;
  }
  if (code === 'KeyR') {
    if (state.mode === 'dead' || state.mode === 'win') {
      if (net.role === 'host') startOnlineMatch();
      else if (net.role === 'offline') startGame();
      // client em tela final: aguarda a revanche do host (botão desabilitado)
    }
    return;
  }
  if (state.spectating && (code === 'ArrowLeft' || code === 'ArrowRight')) {
    cycleSpectate(code === 'ArrowRight' ? 1 : -1);
    return;
  }
  if (code === 'Digit1' || code === 'Digit2' || code === 'Digit3' || code === 'Digit4') {
    sendEmote(EMOTES[Number(code.slice(-1)) - 1]);
    return;
  }

  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
    keys.add(code);
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});

// Ao entrar num campo de texto, solta as teclas que estavam pressionadas para
// o bean não continuar andando enquanto o usuário digita.
document.addEventListener('focusin', (e) => {
  if (isMusicTextField(e.target)) keys.clear();
});

// Perder o foco com a run rolando matava o jogador sem ele ver. Pausa ao
// trocar de janela ou esconder a aba; o mini-player do YouTube não pausa,
// porque o documento continua com foco quando o clique cai no iframe.
let focusPauseTimer = 0;

function pauseForFocusLoss() {
  clearTimeout(focusPauseTimer);
  focusPauseTimer = setTimeout(() => {
    if (state.mode !== 'playing') return;
    if (!document.hidden && document.hasFocus()) return;
    togglePause();
  }, 320);
}

window.addEventListener('blur', () => {
  keys.clear();
  pauseForFocusLoss();
});

window.addEventListener('focus', () => clearTimeout(focusPauseTimer));

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    keys.clear();
    pauseForFocusLoss();
  } else {
    clearTimeout(focusPauseTimer);
  }
});

canvas.addEventListener('pointerdown', (e) => {
  // No touch o dash sai do botão único; clique de mouse segue como atalho.
  if (e.pointerType === 'mouse' && e.button === 0) playerDashKey();
});


// Vitrine do lobby: arrastar na tela gira o bean no próprio eixo (o menu não
// captura o toque, então o canvas recebe o gesto inteiro).
let lobbyDragging = false;
let lobbyLastX = 0;

canvas.addEventListener('pointerdown', (e) => {
  if (state.mode !== 'menu') return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  lobbyDragging = true;
  lobbyLastX = e.clientX;
  try {
    canvas.setPointerCapture(e.pointerId);
  } catch {
    /* ponteiro sintético: segue sem captura */
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!lobbyDragging || state.mode !== 'menu') return;
  const dx = e.clientX - lobbyLastX;
  lobbyLastX = e.clientX;
  player.bean.group.rotation.y += dx * 0.012;
});

for (const endType of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  canvas.addEventListener(endType, () => {
    lobbyDragging = false;
  });
}

// ───────────────────────────── Touch ─────────────────────────────
// Joystick à esquerda e um botão único à direita que repete o Espaço: pula no
// chão/coyote e dá dash no ar. O CSS só mostra o bloco em telas com pointer:
// coarse, então no desktop nada disto aparece.
function setupTouchControls() {
  const zone = document.getElementById('touch-zone-left');
  const stick = document.getElementById('touch-stick');
  const knob = document.getElementById('touch-knob');
  const jumpBtn = document.getElementById('touch-jump');
  const pauseBtn = document.getElementById('btn-pause-mobile');
  if (!zone || !stick || !knob || !jumpBtn) return;

  const RADIUS = 46;
  let pointerId = null;
  let originX = 0;
  let originY = 0;

  const apply = (dx, dy) => {
    const len = Math.hypot(dx, dy);
    const clamp = len > RADIUS ? RADIUS / len : 1;
    const nx = (dx * clamp) / RADIUS;
    const ny = (dy * clamp) / RADIUS;
    touch.mx = nx;
    touch.mz = ny;
    touch.active = true;
    knob.style.transform = `translate(calc(-50% + ${nx * RADIUS}px), calc(-50% + ${ny * RADIUS}px))`;
  };

  // Stick nasce no ponto exato do toque: o CSS centraliza o anel nessa
  // coordenada com translate(-50%, -50%).
  const show = (x, y) => {
    stick.style.left = `${x}px`;
    stick.style.top = `${y}px`;
    stick.style.opacity = '1';
  };

  const reset = () => {
    pointerId = null;
    touch.mx = 0;
    touch.mz = 0;
    touch.active = false;
    knob.style.transform = 'translate(-50%, -50%)';
    stick.style.opacity = '0';
  };

  zone.addEventListener('pointerdown', (event) => {
    if (pointerId !== null) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    pointerId = event.pointerId;
    try {
      zone.setPointerCapture(pointerId);
    } catch {
      /* ponteiro sintético ou captura indisponível: o fluxo segue sem captura */
    }
    originX = event.clientX;
    originY = event.clientY;
    show(originX, originY);
    apply(0, 0);
  });

  zone.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointerId) return;
    event.preventDefault();
    apply(event.clientX - originX, event.clientY - originY);
  });

  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    zone.addEventListener(type, (event) => {
      if (event.pointerId !== pointerId) return;
      reset();
    });
  }

  const bindPress = (node, fn) => {
    node.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      fn();
    });
  };

  resetTouchStick = reset;
  // Mesma entrada do Espaço: pulo no chão/coyote, dash quando está no ar.
  bindPress(jumpBtn, playerSpace);

  // Pausa mobile: mesmo togglePause() do ESC/P e do RETOMAR — sem segundo
  // sistema. O pointerdown pausa na hora (sem esperar o click soltar o dedo);
  // um click logo em seguida é ignorado para não pausar e retomar na mesma
  // batida. Click sozinho (teclado, clique sintético) também pausa.
  if (pauseBtn) {
    let lastToggleAt = 0;
    pauseBtn.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      event.stopPropagation();
      lastToggleAt = Date.now();
      keys.clear();
      reset();
      togglePause();
    });
    pauseBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      if (Date.now() - lastToggleAt < 500) return;
      lastToggleAt = Date.now();
      keys.clear();
      reset();
      togglePause();
    });
  }
}

// ───────────────────────────── Fluxo de jogo ─────────────────────────────
function resetGame() {
  for (const wall of walls) disposeWall(wall);
  walls.length = 0;
  fx.clear();

  state.time = 0;
  state.wave = 1;
  state.spawnIndex = 0;
  state.spawnTimer = WAVE.firstDelay;
  state.winTimer = 0;
  state.deadTimer = 0;
  state.deadReason = '';
  state.endless = false;
  state.spectating = false;
  state.spectateSlot = -1;
  state.spectatePending = false;
  state.shake = 0;
  state.fovKick = 0;
  state.deaths.length = 0;
  state.breakCombo = 0;
  state.comboTimer = 0;
  // Nova partida: histórico de padrões zera nas duas pontas para o replay do
  // PRNG online começar em fase (pickPattern usa o último padrão sorteado).
  lastHostPattern = null;
  lastClientPattern = null;
  if (ui.killFeed) ui.killFeed.textContent = '';
  ui.flash.classList.remove('pulse');

  placeCharacter(player, 0, 9);
  player.skill = 1;

  const used = [{ x: 0, z: 9 }];
  for (const bot of bots) {
    let x = 0;
    let z = 0;
    for (let tries = 0; tries < 50; tries++) {
      x = (Math.random() * 2 - 1) * 8.8;
      z = -3 + Math.random() * 17;
      if (used.every((p) => (p.x - x) ** 2 + (p.z - z) ** 2 > 2.4)) break;
    }
    used.push({ x, z });
    placeCharacter(bot, x, z);

    // Três faixas de perícia: novatos que erram tempo e esquecem o dash,
    // intermediários estáveis e veteranos que leem a parede cedo.
    const tier = Math.random();
    const skill = tier < 0.24
      ? 0.3 + Math.random() * 0.14
      : tier < 0.72
        ? 0.48 + Math.random() * 0.2
        : 0.73 + Math.random() * 0.21;
    bot.skill = skill;
    bot.dashSkill = Math.max(0.15, Math.min(0.98, skill + (Math.random() * 0.24 - 0.12)));
    bot.dashRisk = 0.12 + Math.random() * 0.5;
    bot.jumpLead = 2.1 + Math.random() * 0.9;
    bot.jumpError = 0.18 + (1 - skill) * 0.8;
    bot.reaction = 0.055 + (1 - skill) * 0.11 + Math.random() * 0.035;
    bot.preferredX = (Math.random() * 2 - 1) * 6;
  }

  // Online não tem bot completando a sala: só humano conectado fica em cena.
  applyOnlineHumansOnly();
  updateHud();
}

function startGame() {
  // Recomeço solo abandona a sala online (host incluso): ninguém fica preso
  // num papel fantasma de uma partida que os outros não estão mais jogando.
  if (net.role !== 'offline') netLeave();
  clearAllNameTags();
  // Gesto do toque em JOGAR: tela cheia e lock de paisagem. Sem suporte, o
  // overlay de retrato segura o jogo até o aparelho deitar.
  void enterImmersiveMode();
  audio.init();
  audio.ui();
  physics.resetRandom();
  resetGame();
  state.mode = 'playing';
  acc = 0;
  showScreen(null);
  syncRotationPause();
  updateHud();
  showToast('SOBREVIVA', 'wave');
}

// ───────────────────────────── Demo do menu ─────────────────────────────
// Menu: os bots correm no fundo da plataforma contra ondas lentas, com a mesma
// física e a mesma IA da partida. Sem áudio de colisão, sem kill feed, sem game
// over e sem tocar no recorde. O bean do jogador fica no centro como vitrine da
// skin, fora da faixa da demo: nada passa de DEMO.zFloor.
const DEMO = {
  zHome: -9.5,
  zFloor: -4.2,
  despawnZ: -4.4,
  speedScale: 0.5,
  firstDelay: 1.2,
  gapMin: 2.4,
  gapMax: 3.6,
  waveMax: 5
};

const demo = { timer: DEMO.firstDelay, spawnIndex: 0, wave: 1, clock: 0 };

function demoHomeZ(bot) {
  return DEMO.zHome - (bot.index % 4) * 2.1;
}

function resetDemo() {
  for (const wall of walls) disposeWall(wall);
  walls.length = 0;
  fx.clear();

  demo.timer = DEMO.firstDelay;
  demo.spawnIndex = 0;
  demo.wave = 1;
  demo.clock = 0;
  demoLastPattern = null;

  placeCharacter(player, 0, 0);
  player.skill = 1;

  bots.forEach((bot, i) => {
    placeCharacter(bot, ((i % 5) - 2) * 3.2 + (Math.random() * 2 - 1) * 0.8, demoHomeZ(bot));
    bot.aiTimer = 0;
    bot.preferredX = (Math.random() * 2 - 1) * 6;
    bot.skill = 0.55 + Math.random() * 0.35;
    bot.dashSkill = 0.5 + Math.random() * 0.45;
    bot.dashRisk = 0.15 + Math.random() * 0.3;
    bot.jumpError = 0.2;
    bot.reaction = 0.08;
  });
}

function demoSpawn() {
  const wave = demo.wave;
  const name = pickPattern(wave, Math.random, demoLastPattern);
  demoLastPattern = name;
  const data = buildPattern(name, wave, Math.random);
  const base =
    Math.min(WAVE.maxSpeed, WAVE.baseSpeed + (wave - 1) * WAVE.speedPerWave) * DEMO.speedScale;
  const wall = createWall(data, base * data.speedMult);
  walls.push(wall);

  demo.spawnIndex += 1;
  // A onda da demo cicla (1..waveMax) em vez de subir até o teto e ficar presa
  // nele para sempre: o lobby mantém variedade de padrões e velocidade baixa.
  demo.wave = 1 + (Math.floor(demo.spawnIndex / 2) % DEMO.waveMax);
  demo.timer = DEMO.gapMin + Math.random() * (DEMO.gapMax - DEMO.gapMin);
}

function menuUpdate(h) {
  demo.timer -= h;
  demo.clock += h;
  if (demo.timer <= 0) demoSpawn();

  updateMovingBoxes(demo.clock);

  for (const bot of bots) {
    if (bot.alive) {
      const intent = botAI.botIntent(bot, h);
      // Mesmo entra-e-sai da partida, preso na faixa de trás do menu.
      const home = demoHomeZ(bot);
      if (bot.pos.z > home + 1) intent.mz = -1;
      else if (bot.pos.z < home - 2.6) intent.mz = 0.6;

      physics.simulateCharacter(bot, h, intent);

      // Parede invisível: nada cruza a frente do bean do menu.
      if (bot.pos.z > DEMO.zFloor) {
        bot.pos.z = DEMO.zFloor;
        if (bot.vel.z > 0) bot.vel.z = 0;
      }
    } else {
      updateDead(bot, h);
      if (bot.deadTimer > 1.2) {
        placeCharacter(bot, (Math.random() * 2 - 1) * 8.2, demoHomeZ(bot));
        // Respawn da demo: decisão velha (e wallRef de parede já descartada)
        // não pode ser recompensada na vida nova do bot.
        bot.lastDecision = null;
      }
    }
  }

  physics.resolveCharacterCollisions();

  for (let i = walls.length - 1; i >= 0; i--) {
    const wall = walls[i];
    wall.group.position.z += wall.speed * h;
    // Borda traseira da plataforma: a parede não fica flutuando no ar —
    // solta a gravidade e tomba para frente enquanto ainda anda em z.
    if (wall.group.position.z > ARENA.halfL) {
      wall.fallVy -= 32 * h;
      wall.group.position.y += wall.fallVy * h;
      wall.group.rotation.x += 1.35 * h;
    }
    if (wall.group.position.y < -10 || wall.group.position.z > DEMO.despawnZ) {
      disposeWall(wall);
      walls.splice(i, 1);
    }
  }
}

function showDead() {
  state.mode = 'dead';
  state.spectating = false;
  state.spectateSlot = -1;
  state.spectatePending = false;
  saveBest();
  botAI.saveBotBrain();
  ui.deadReason.textContent = state.deadReason;
  ui.deadWave.textContent = String(state.wave);
  ui.deadTime.textContent = fmt(state.time);
  ui.deadBest.textContent = fmt(state.bestTime);
  showScreen('dead');
  syncEndScreenButtons();
}

// Pódio da vitória: o vencedor local sobe no palco da arena (topo do segundo
// degrau em y = 0.44), o resto da cena sai de cena e a câmera fica no
// updateCamera. As rajadas de partículas são emitidas no updateVisuals.
let winFxTimer = 0;
let winFxStep = 0;

function stageWinnerOnPodium() {
  for (const wall of walls) disposeWall(wall);
  walls.length = 0;
  fx.clear();
  clearAllNameTags();

  for (const ch of characters) {
    if (ch === player) continue;
    ch.celebrating = false;
    ch.alive = false;
    ch.bean.group.visible = false;
    ch.bean.shadow.visible = false;
    if (ch.bean.dashRing) ch.bean.dashRing.visible = false;
  }

  player.alive = true;
  player.celebrating = true;
  player.pos.set(0, 0.44, 0);
  player.prevY = 0.44;
  player.vel.set(0, 0, 0);
  player.grounded = true;
  player.runSpeed = 0;
  player.dashTime = 0;
  player.dashCd = 0;
  player.stun = 0;
  player.hazardCd = 0;
  player.dec.mx = 0;
  player.dec.mz = 0;
  player.dec.jump = false;
  player.dec.dash = false;
  player.bean.group.visible = true;
  player.bean.group.position.set(0, 0.44, 0);
  // Frente do bean é -Z; girar PI olha para a câmera (+Z) e o updateBean
  // aplica o giro lento da comemoração a partir daqui.
  player.bean.group.rotation.set(0, Math.PI, 0);
  player.bean.shadow.visible = false;
  if (player.bean.dashRing) player.bean.dashRing.visible = false;
  winFxTimer = 0;
  winFxStep = 0;
}

function showWin() {
  state.mode = 'win';
  state.spectating = false;
  state.spectateSlot = -1;
  state.spectatePending = false;
  if (toastTimer) clearTimeout(toastTimer);
  ui.toast.classList.remove('show');
  saveBest();
  botAI.saveBotBrain();
  audio.victory();
  stageWinnerOnPodium();
  ui.winWave.textContent = String(state.wave);
  ui.winTime.textContent = fmt(state.time);
  ui.winBest.textContent = fmt(state.bestTime);
  showScreen('win');
  syncEndScreenButtons();
}

function continueEndless() {
  audio.ui();
  state.endless = true;
  state.mode = 'playing';
  state.winTimer = 0;
  state.spawnTimer = Math.min(state.spawnTimer, 1.4);
  if (arenaRefs.podium) arenaRefs.podium.visible = false;
  placeCharacter(player, 0, 0);
  player.skill = 1;
  acc = 0;
  showScreen(null);
  showToast('MODO INFINITO', 'wave');
}

netOnHandlers({
  onStatus: setOnlineStatus,
  onLobby: (info) => {
    if (net.role === 'client' && info && info.slots) {
      for (const slot of Object.values(info.slots)) clientHumanSlots.add(slot);
      if (info.scores) applyScoresObject(info.scores);
    }
    refreshLobbyUI(info);
    syncHumanSetMidMatch();
  },
  onWin: onNetWin,
  onLeave: () => {
    roomScores.clear();
    syncScoresToNet();
    net.maxPlayers = Math.min(MAX_PLAYERS, characters.length);
  },
  onWelcome: () => {
    // Sala nova pra este cliente: placar zerado (o lobby seguinte repõe o do host).
    roomScores.clear();
    syncScoresToNet();
    rebuildClientSlotChars();
    refreshLobbyUI();
    setOnlineStatus(`NA SALA ${net.code} — AGUARDANDO O HOST INICIAR.`);
  },
  onStart: onNetStart,
  onSpawn: onNetSpawn,
  onBreak: (msg) => applyRemoteBreak(msg.wallSeq, msg.boxIndex),
  onElim: (msg) => applyRemoteElim(msg),
  onEmote: onNetEmote,
  onRemoteEmote: onNetRemoteEmote,
  onSnap: onNetSnap,
  onClientState: onNetClientState,
  onRemoteBreak: (msg, fromPeerId) => {
    if (applyRemoteBreak(msg.wallSeq, msg.boxIndex)) netBroadcast(msg, fromPeerId);
  },
  onRemoteElim: (msg, fromPeerId) => {
    if (applyRemoteElim(msg)) netBroadcast(msg, fromPeerId);
  },
  onPeerGone: (peerId, slot) => {
    const ch = bots[slot - 1];
    if (ch) ch.netTarget = null;
    // Sem o peer, o slot deixa de ser humano: morto e invisível na partida.
    syncHumanSetMidMatch();
    refreshLobbyUI();
  },
  onDisconnect: onNetDisconnect
});

if (ui.btnSkinsDrawer) {
  ui.btnSkinsDrawer.addEventListener('click', () => {
    if (ui.skinDrawer) ui.skinDrawer.classList.toggle('hidden');
  });
}
if (ui.btnHowto) {
  ui.btnHowto.addEventListener('click', () => {
    if (ui.howtoModal) ui.howtoModal.classList.remove('hidden');
  });
}
if (ui.btnHowtoClose) {
  ui.btnHowtoClose.addEventListener('click', () => {
    if (ui.howtoModal) ui.howtoModal.classList.add('hidden');
  });
}

if (ui.btnOnline) {
  ui.btnOnline.addEventListener('click', () => {
    showOnlinePanel(true);
    refreshLobbyUI();
  });
}
if (ui.btnCreateRoom) {
  ui.btnCreateRoom.addEventListener('click', async () => {
    ui.btnCreateRoom.disabled = true;
    setOnlineStatus('CRIANDO SALA…');
    try {
      net.maxPlayers = Math.min(MAX_PLAYERS, characters.length);
      await netCreateRoom();
      roomScores.clear();
      syncScoresToNet();
    } catch {
      /* status já foi emitido pelo net.js */
    }
    ui.btnCreateRoom.disabled = false;
    refreshLobbyUI();
  });
}
if (ui.btnCopyRoom) {
  ui.btnCopyRoom.addEventListener('click', async () => {
    if (!net.code) {
      setOnlineStatus('CRIE UMA SALA PRIMEIRO.');
      return;
    }
    const link = `${window.location.origin}${window.location.pathname}?sala=${net.code}`;
    try {
      await navigator.clipboard.writeText(link);
      setOnlineStatus(`LINK DA SALA ${net.code} COPIADO.`);
    } catch {
      setOnlineStatus(`LINK: ${link}`);
    }
  });
}
if (ui.btnJoinRoom) {
  ui.btnJoinRoom.addEventListener('click', () => {
    const code = ui.inputRoomCode ? ui.inputRoomCode.value : '';
    setOnlineStatus('ENTRANDO…');
    netJoinRoom(code).catch(() => {});
    refreshLobbyUI();
  });
}
if (ui.inputRoomCode) {
  ui.inputRoomCode.addEventListener('input', () => {
    ui.inputRoomCode.value = normalizeRoomCode(ui.inputRoomCode.value);
  });
}
if (ui.btnStartOnline) {
  ui.btnStartOnline.addEventListener('click', () => startOnlineMatch());
}
if (ui.btnOnlineBack) {
  ui.btnOnlineBack.addEventListener('click', () => {
    netLeave();
    showOnlinePanel(false);
    refreshLobbyUI();
    setOnlineStatus('OFFLINE — CRIE UMA SALA OU ENTRE COM UM CÓDIGO.');
  });
}

if (ui.btnSpectateSwap) {
  ui.btnSpectateSwap.addEventListener('click', () => cycleSpectate(1));
}
if (ui.btnSpectateExit) {
  ui.btnSpectateExit.addEventListener('click', () => exitSpectateToMenu());
}
for (const btn of document.querySelectorAll('.emote-btn')) {
  btn.addEventListener('click', () => sendEmote(btn.dataset.emoji));
}
if (ui.btnLeaveWin) {
  ui.btnLeaveWin.addEventListener('click', () => exitSpectateToMenu());
}
if (ui.btnLeaveDead) {
  ui.btnLeaveDead.addEventListener('click', () => exitSpectateToMenu());
}
if (ui.btnLeaveMatch) {
  ui.btnLeaveMatch.addEventListener('click', () => leaveMatchToLobby());
}
if (ui.btnPauseLeave) {
  ui.btnPauseLeave.addEventListener('click', () => leaveMatchToLobby());
}

document.getElementById('btn-play').addEventListener('click', startGame);
document.getElementById('btn-resume').addEventListener('click', togglePause);
document.getElementById('btn-endless').addEventListener('click', continueEndless);
document.getElementById('btn-again').addEventListener('click', onAgainClick);
document.getElementById('btn-retry').addEventListener('click', onAgainClick);
document.getElementById('btn-quality').addEventListener('click', cycleQuality);
if (ui.btnBotReset) ui.btnBotReset.addEventListener('click', () => botAI.resetBotBrain());

// ───────────────────────────── Passo fixo ─────────────────────────────
// Blocos móveis: posição derivada do tempo de simulação, não acumulada. A
// caixa lógica b continua sendo a fonte para física e IA; o mesh só copia
// b.x/b.y em updateVisuals. baseX/baseY ficam salvos na primeira iteração.
function updateMovingBoxes(time = state.time) {
  for (const wall of walls) {
    for (const b of wall.boxes) {
      if (!b.moveX && !b.moveY) continue;
      if (b.baseX === undefined) {
        b.baseX = b.x;
        b.baseY = b.y;
      }
      const s = Math.sin(time * b.moveSpeed + b.movePhase);
      if (b.moveX) b.x = b.baseX + s * b.moveX;
      if (b.moveY) b.y = b.baseY + s * b.moveY;
    }
  }
}

function fixedUpdate(h) {
  const running = state.mode === 'playing' || state.mode === 'dying';
  if (!running) return;

  if (state.mode === 'playing') {
    state.time += h;

    // Cliente online: o relógio local converge para o tempo do host recebido
    // nos snapshots. O alvo extrapola entre pacotes (intervalo de 30 Hz);
    // diferença grande cola direto (entrada atrasada), o resto entra suave
    // por passo para não teleportar obstáculo móvel.
    if (net.role === 'client' && netClock.active) {
      const elapsed = Math.min(0.25, Math.max(0, (performance.now() - netClock.at) / 1000));
      const target = netClock.target + elapsed;
      const diff = target - state.time;
      if (Math.abs(diff) > 1) state.time = target;
      else state.time += diff * 0.08;
    }

    // Combo de quebra: 3.2 s sem quebrar zera a sequência.
    if (state.comboTimer > 0) {
      state.comboTimer -= h;
      // Tolerância de 1e-9: 384 passos de 1/120 s fecham 3.2 s com resíduo
      // de ponto flutuante; sem isso o combo só zeraria no passo seguinte.
      if (state.comboTimer <= 1e-9) {
        state.comboTimer = 0;
        state.breakCombo = 0;
      }
    }

    state.spawnTimer -= h;
    // Cliente não tem spawner local: parede só nasce do evento spawn do host.
    if (state.spawnTimer <= 0 && net.role !== 'client') spawnPattern();

    updateMovingBoxes();

    physics.simulateCharacter(player, h, state.autoplay ? botAI.botIntent(player, h) : playerIntent());

    for (let bi = 0; bi < bots.length; bi++) stepBot(bots[bi], bi, h);

    physics.resolveCharacterCollisions();
    resolveRemoteOverlaps();
    if (stepSpectator()) return;

    if (state.winTimer > 0) {
      state.winTimer -= h;
      if (state.winTimer <= 0) showWin();
    }
  } else {
    // Jogador eliminado: mundo continua por um instante enquanto ele cai.
    updateMovingBoxes();
    updateDead(player, h);
    for (let bi = 0; bi < bots.length; bi++) stepBot(bots[bi], bi, h);
    physics.resolveCharacterCollisions();
    resolveRemoteOverlaps();
    state.deadTimer -= h;
    if (state.deadTimer <= 0) {
      if (state.spectatePending) enterSpectate();
      else showDead();
    }
  }

  for (let i = walls.length - 1; i >= 0; i--) {
    const wall = walls[i];
    wall.group.position.z += wall.speed * h;
    // Passou da borda traseira (z > halfL): cai no vazio com gravidade e
    // inclinação para frente, em vez de flutuar sobre a arena.
    if (wall.group.position.z > ARENA.halfL) {
      wall.fallVy -= 32 * h;
      wall.group.position.y += wall.fallVy * h;
      wall.group.rotation.x += 1.35 * h;
    }
    if (wall.group.position.y < -10 || wall.group.position.z > ARENA.despawnZ) {
      disposeWall(wall);
      walls.splice(i, 1);
    }
  }
}

// ───────────────────────────── Visual ─────────────────────────────
let visualTime = 0;

function updateVisuals(dt) {
  visualTime += dt;

  // Palco vivo: nuvens derivando e torcida pulando no ritmo (visual apenas).
  if (arenaRefs.clouds) arenaRefs.clouds.rotation.y += dt * 0.006;
  if (arenaRefs.updateCrowd) arenaRefs.updateCrowd(visualTime);
  if (arenaRefs.updateSkyLasers) arenaRefs.updateSkyLasers(visualTime);

  for (const ch of characters) {
    const bean = ch.bean;
    bean.group.position.set(ch.pos.x, ch.pos.y, ch.pos.z);

    if (ch.runSpeed > 0.45 && ch.alive && !ch.celebrating) {
      let d = ch.facing - bean.group.rotation.y;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      bean.group.rotation.y += d * Math.min(1, dt * 13);
    }

    updateBean(bean, dt, {
      speed: ch.runSpeed,
      grounded: ch.grounded,
      vy: ch.vel.y,
      dashing: ch.dashTime > 0,
      stunned: ch.stun > 0,
      celebrating: ch.celebrating === true,
      dashReady: !ch.celebrating && ch.dashCd <= 0 && (ch.grounded || !ch.dashUsed),
      alive: ch.alive,
      t: visualTime
    });

    bean.shadow.position.set(ch.pos.x, 0.02, ch.pos.z);
    if (bean.dashRing) bean.dashRing.position.set(ch.pos.x, 0.03, ch.pos.z);
    syncShadow(bean, Math.max(0, ch.pos.y));
    bean.shadow.visible =
      !ch.celebrating &&
      ch.alive &&
      Math.abs(ch.pos.x) < ARENA.halfW + 1.2 &&
      Math.abs(ch.pos.z) < ARENA.halfL + 1.2;
  }

  // Pódio da vitória: rajadas periódicas de partículas douradas/coloridas
  // subindo ao redor do palco enquanto a tela de vitória está aberta.
  if (state.mode === 'win') {
    winFxTimer -= dt;
    if (winFxTimer <= 0) {
      winFxTimer = 0.16 + Math.random() * 0.12;
      const palette = [0xffd166, 0xffe066, 0xff2d6f, 0x2ee6ff, 0x9dff6b, 0xc06bff, 0xff8f5e];
      const hex = palette[winFxStep % palette.length];
      const ang = winFxStep * 2.39996; // passo áureo distribui as rajadas ao redor do pódio
      const rad = 1.35 + (winFxStep % 3) * 0.45;
      _tmpVec.set(Math.cos(ang) * rad, 0.15 + (winFxStep % 2) * 0.35, Math.sin(ang) * rad);
      fx.burst(_tmpVec, hex, 14, {
        speed: 1.7,
        up: 8.4,
        grav: -11,
        drag: 1.1,
        life: 1.05 + Math.random() * 0.5,
        size: 0.1 + Math.random() * 0.09,
        glow: true
      });
      winFxStep += 1;
    }
  }

  fx.update(dt);

  // Blocos móveis: o mesh acompanha a caixa lógica já atualizada no passo fixo.
  for (const wall of walls) {
    for (const b of wall.boxes) {
      if (b.mesh && (b.moveX || b.moveY)) {
        b.mesh.position.set(b.x, b.y, b.z);
      }
    }
  }

  // Pulso do laser, das cercas de borda e dos espinhos.
  const pulse = 0.8 + Math.sin(visualTime * 9) * 0.14;
  WALL_MAT.laser.opacity = pulse;
  arenaRefs.fenceMat.opacity = 0.72 + Math.sin(visualTime * 9) * 0.18;
  arenaRefs.fenceCoreMat.opacity = 0.82 + Math.sin(visualTime * 9 + 1.2) * 0.12;
  const hazardPulse = 0.8 + Math.sin(visualTime * 6.5) * 0.22;
  // Vermelho forte do hazard vive nos cones e nas arestas; o bloco base é
  // grafite escuro e não pulsa mais em emissivo.
  EDGE_MAT.hazard.color.copy(HAZARD_EDGE_BASE).multiplyScalar(1.7 + (hazardPulse - 0.8) * 1.1);
  SPIKE_MAT.emissiveIntensity = 1.05 + (hazardPulse - 0.8) * 0.9;
  // Cristal do quebrável e emissores do laser respiram junto com o pulso.
  CRYSTAL_MAT.emissiveIntensity = 0.82 + Math.sin(visualTime * 4.2) * 0.22;
  EMITTER_MAT.emissiveIntensity = 0.7 + (pulse - 0.8) * 1.4;

  // Barra de recarga do DASH no HUD (lê o cooldown real do jogador local).
  // ready = pronto (ciano); cool = enchendo durante dashCd; air = dash aéreo
  // já gasto e ainda no ar (espera pousar). Só toca no DOM quando o estado ou a
  // fração (3 casas) muda.
  if (ui.dashMeter && ui.dashFill) {
    const cd = PHYS.dash.cooldown;
    const airLocked = !player.grounded && player.dashUsed && player.dashCd <= 0;
    const ratio = player.dashCd > 0 ? 1 - player.dashCd / cd : 1;
    const fill = Math.max(0, Math.min(1, airLocked ? 1 : ratio));
    const stateKey = airLocked ? 'air' : player.dashCd > 0 ? 'cool' : 'ready';
    if (hudCache.dashState !== stateKey) {
      hudCache.dashState = stateKey;
      ui.dashMeter.dataset.state = stateKey;
    }
    const rounded = Math.round(fill * 1000) / 1000;
    if (hudCache.dashFill !== rounded) {
      hudCache.dashFill = rounded;
      ui.dashFill.style.transform = `scaleX(${rounded.toFixed(3)})`;
    }
  }

  // Cada onda puxa o ambiente para um matiz diferente, de forma sutil; no
  // menu o céu é o azul-índigo vibrante do palco do lobby.
  const wi = (state.wave - 1) % WAVE_BG.length;
  const tintK = 1 - Math.exp(-2.4 * dt);
  scene.background.lerp(state.mode === 'menu' || state.mode === 'win' ? MENU_SKY : WAVE_BG[wi], tintK);
  scene.fog.color.copy(scene.background);
  arenaRefs.hemi.color.lerp(WAVE_HEMI[wi], tintK);
  arenaRefs.dir.color.lerp(WAVE_DIR[wi], tintK);

  state.shake = Math.max(0, state.shake - dt * 1.7);
  state.fovKick = Math.max(0, state.fovKick - dt * 9);
}

const camLook = new THREE.Vector3(0, 1.6, 0);
const camTarget = new THREE.Vector3();
const camDesired = new THREE.Vector3();

function updateCamera(dt) {
  if (state.mode === 'menu') {
    // Bean do jogador no centro da arena, parado, para a troca de skin ser
    // visível em tempo real atrás do painel do menu. A órbita é deslocada para
    // trás para enquadrar também a faixa onde a demo acontece.
    player.pos.set(0, 0.44, 0);
    player.vel.set(0, 0, 0);
    player.runSpeed = 0;
    player.grounded = true;
    // Palco do lobby: boneco de frente pra câmera sobre o pódio elevado, sem
    // giro automático — só o arrasto horizontal gira (drag no canvas).
    camDesired.set(0, 1.75, 3.2);
    camTarget.set(0, 0.92, 0);
    if (arenaRefs.podium) {
      arenaRefs.podium.visible = true;
      const pulse = Math.sin(visualTime * 2.2);
      const mats = arenaRefs.podiumMats;
      if (mats) {
        mats[0].opacity = 0.5 + pulse * 0.16;
        mats[1].opacity = 0.75 + Math.sin(visualTime * 2.2 + 1) * 0.18;
        mats[2].opacity = 0.09 + pulse * 0.035;
      }
    }
  } else if (state.mode === 'win') {
    // Vitória no palco: pódio aceso e câmera em três-quartos de frente para o
    // vencedor; uma oscilação lateral curta dá vida sem tirar o foco.
    if (arenaRefs.podium) {
      arenaRefs.podium.visible = true;
      const pulse = Math.sin(visualTime * 2.2);
      const mats = arenaRefs.podiumMats;
      if (mats) {
        mats[0].opacity = 0.5 + pulse * 0.16;
        mats[1].opacity = 0.75 + Math.sin(visualTime * 2.2 + 1) * 0.18;
        mats[2].opacity = 0.09 + pulse * 0.035;
      }
    }
    // Em tela larga o card ocupa a direita; deslocar câmera e alvo para +X
    // mantém o vencedor à esquerda do card, com o pódio inteiro visível.
    // Em tela estreita (card embaixo) o enquadramento fica centralizado.
    const pan = window.innerWidth > 760 ? 1.25 : 0;
    const orbit = Math.sin(visualTime * 0.45) * 0.35;
    camDesired.set(pan + 0.32 + orbit, 2.0, 3.8);
    camTarget.set(pan, 1.34, 0);
  } else {
    if (arenaRefs.podium) arenaRefs.podium.visible = false;

    const spectated = state.spectating ? spectateChar(state.spectateSlot) : null;
    const p = spectated && spectated.alive ? spectated.pos : player.pos;

    // Câmera fixa clássica: centralizada atrás do alvo, 9,8 m de z atrás e
    // 6,4 m de altura, olhando o corredor à frente.
    camDesired.set(p.x * 0.55, 6.4 + Math.max(-1, p.y) * 0.28, p.z + 9.8);
    camTarget.set(p.x * 0.72, 1.2 + Math.max(0, p.y) * 0.4, p.z - 5.5);
  }

  const shake = state.shake * state.shake * motionScale();
  if (shake > 0.0001) {
    camDesired.x += (Math.random() * 2 - 1) * shake * 1.4;
    camDesired.y += (Math.random() * 2 - 1) * shake * 0.9;
  }

  const k = 1 - Math.exp(-8 * dt);
  camera.position.lerp(camDesired, k);
  camLook.lerp(camTarget, 1 - Math.exp(-10 * dt));
  camera.lookAt(camLook);

  const targetFov = 64 + state.fovKick * motionScale();
  if (Math.abs(camera.fov - targetFov) > 0.004) {
    camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 10);
    camera.updateProjectionMatrix();
  }
}

// ───────────────────────────── Loop ─────────────────────────────
let acc = 0;
let last = performance.now();

function animate(now) {
  requestAnimationFrame(animate);

  let dt = (now - last) / 1000;
  last = now;
  if (!Number.isFinite(dt) || dt < 0) dt = 0;
  if (dt > 0.2) dt = 0.2;

  if (state.mode === 'playing' || state.mode === 'dying') {
    acc += dt;
    let steps = 0;
    while (acc >= FIXED && steps < 12) {
      fixedUpdate(FIXED);
      acc -= FIXED;
      steps += 1;
      if (state.mode !== 'playing' && state.mode !== 'dying') break;
    }
    if (steps >= 12) acc = 0;
  } else if (state.mode === 'menu') {
    // Demo do menu no mesmo passo fixo, limitada a 4 passos por frame.
    acc += dt;
    let steps = 0;
    while (acc >= FIXED && steps < 4) {
      menuUpdate(FIXED);
      acc -= FIXED;
      steps += 1;
    }
    if (steps >= 4) acc = 0;
  } else {
    acc = 0;
  }

  netTick(dt);
  updateVisuals(dt);
  updateCamera(dt);
  updateHud();
  composer.render();
}

// ───────────────────────────── Boot ─────────────────────────────
loadBest();
resetGame();
resetDemo();
applyQuality(qualityId, { persist: false });
showScreen('menu');
skinThumbs = renderSkinThumbnails(renderer, PLAYER_SKINS);
mountSkinPicker();
selectSkin(state.selectedSkin, { silent: true });
mountMusic();
setupTouchControls();
syncRecordHighlight();
net.maxPlayers = Math.min(MAX_PLAYERS, characters.length);
net.localSkin = () => state.selectedSkin;
refreshLobbyUI();
// Link de convite direto: ?sala=XXXX abre o painel e entra na sala sozinho.
const salaParam = normalizeRoomCode(new URLSearchParams(window.location.search).get('sala') || '');
if (salaParam.length === 4) {
  showOnlinePanel(true);
  if (ui.inputRoomCode) ui.inputRoomCode.value = salaParam;
  setOnlineStatus(`ENTRANDO NA SALA ${salaParam}…`);
  netJoinRoom(salaParam).catch(() => {});
}
camLook.set(0, 0.92, 0);
camera.position.set(0, 1.75, 3.2);
camera.lookAt(camLook);

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(qualityRatio());
  renderer.setSize(w, h);
  composer.setPixelRatio(qualityRatio());
  composer.setSize(w, h);
  bloom.setSize(w, h);
});

requestAnimationFrame(animate);

// API de depuração/verificação headless.
window.BlockDash = {
  state,
  player,
  bots,
  walls,
  characters,
  scene,
  camera,
  renderer,
  PHYS,
  ARENA,
  WAVE,
  wavePace,
  audio,
  syncShadow,
  touch,
  startGame,
  resetGame,
  resetDemo,
  menuUpdate,
  applyQuality,
  cycleQuality,
  isMobile,
  get fixed() {
    return FIXED;
  },
  qualityState() {
    return { ...quality(), ratio: qualityRatio(), botCount: bots.length, fixed: FIXED };
  },
  bloom,
  arenaRefs,
  net,
  startOnlineMatch,
  spectateChar,
  aliveHumanSlots,
  enterImmersiveMode,
  togglePause,
  getBotBrain() {
    return JSON.parse(JSON.stringify(botAI.getBrain()));
  },
  resetBotBrain() {
    botAI.resetBotBrain();
  },
  botAI,
  physics,
  syncRotationPause,
  mediaGate,
  rotationState() {
    return {
      coarse: mediaGate.coarse(),
      portrait: mediaGate.portrait(),
      rotatePause,
      mode: state.mode
    };
  },
  spawnPattern,
  tryJump: physics.tryJump,
  tryDash: physics.tryDash,
  playerSpace,
  simulateCharacter: physics.simulateCharacter,
  resolveCharacterCollisions: physics.resolveCharacterCollisions,
  breakBox: physics.breakBox,
  tryHeadBounce: physics.tryHeadBounce,
  eliminate,
  hitHazard: physics.hitHazard,
  fx,
  pickPattern,
  buildPattern,
  PLAYER_SKINS,
  selectSkin,
  showWin,
  skinThumbs() {
    return Object.keys(skinThumbs);
  },
  fixedUpdate,
  debugWall(name, wave = state.wave, z = 0, speed = 4) {
    const data = buildPattern(name, wave, Math.random);
    const wall = createWall(data, speed);
    wall.group.position.z = z;
    walls.push(wall);
    return wall;
  },
  step(n = 1) {
    for (let i = 0; i < n; i++) fixedUpdate(FIXED);
  },
  setMode(mode) {
    state.mode = mode;
    showScreen(mode === 'playing' ? null : mode);
  }
};
