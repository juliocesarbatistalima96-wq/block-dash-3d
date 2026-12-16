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
import { createBean, updateBean, syncShadow, applyBeanSkin, createNameTag, showBeanEmote } from './character.js';
import { buildArena } from './arena.js';
import { pickPattern, buildPattern, createSeededRng } from './waves.js';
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
    bloom: 0.5,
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
    bloom: 0.62,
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
    bloom: 0.7,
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
renderer.toneMappingExposure = 1.2;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x04060d);
scene.fog = new THREE.FogExp2(0x04060d, 0.014);

const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.1, 400);

const arenaRefs = buildArena(scene);
const fx = createParticles(scene);
fx.setDensity(bootQuality.particles);

// Fundo/ambiente muda de matiz por onda. Valores escolhidos a olho; não são
// dados de engine e podem ser ajustados sem tocar na física.
const WAVE_BG = [
  new THREE.Color(0x04060d), new THREE.Color(0x070614), new THREE.Color(0x04101a),
  new THREE.Color(0x0b0514), new THREE.Color(0x02120f), new THREE.Color(0x0e0810),
  new THREE.Color(0x040a1a), new THREE.Color(0x0a0412)
];
// Céu vibrante do lobby: no menu o fundo puxa pro azul-índigo; ao começar a
// partida o lerp devolve sozinho pro matiz da onda (sem corte seco).
const MENU_SKY = new THREE.Color(0x0c1b3a);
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
const BLOOM_BASE = 0.7;
const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), BLOOM_BASE, 0.5, 0.62);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// Bloom por perfil: o BAIXO corta o brilho para poupar fill rate de celular.
function syncBloom() {
  // Perfil BAIXO desliga o passe de uma vez: são vários blur em tela cheia na
  // GPU do celular por frame, e o visual segue limpo sem ele.
  bloom.enabled = qualityId !== 'low';
  bloom.strength = reduceMotion.matches ? 0.32 : quality().bloom;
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

// Textura de bloco empilhado: moldura chanfrada escura nas 4 bordas com luz
// em cima/esquerda, sombra embaixo/direita e brilho sutil no centro. Quase
// branca de propósito — a cor final vem do material sólido multiplicado.
function createBlockTileTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');

  g.fillStyle = '#eef3fb';
  g.fillRect(0, 0, size, size);
  const grad = g.createRadialGradient(64, 56, 8, 64, 64, 96);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  grad.addColorStop(1, 'rgba(158, 176, 205, 0.95)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);

  // Chanfro: aresta clara em cima/esquerda, sombra embaixo/direita.
  g.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(6, size - 6);
  g.lineTo(6, 6);
  g.lineTo(size - 6, 6);
  g.stroke();
  g.strokeStyle = 'rgba(44, 60, 92, 0.95)';
  g.beginPath();
  g.moveTo(size - 6, 6);
  g.lineTo(size - 6, size - 6);
  g.lineTo(6, size - 6);
  g.stroke();

  g.strokeStyle = 'rgba(20, 28, 44, 0.9)';
  g.lineWidth = 5;
  g.strokeRect(2.5, 2.5, size - 5, size - 5);

  g.fillStyle = 'rgba(20, 28, 44, 0.85)';
  for (const [bx, by] of [[11, 11], [size - 11, 11], [11, size - 11], [size - 11, size - 11]]) {
    g.beginPath();
    g.arc(bx, by, 2.6, 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = 4;
  return tex;
}

const blockTileTex = createBlockTileTexture();

// Paleta vibrante dos blocos sólidos (low, tall, holeBottom, holeTop): uma
// parede inteira sorteia uma destas 4 cores. Materiais e arestas nascem uma
// única vez no módulo e são compartilhados por todas as paredes. O amarelo/ouro
// fica reservado ao bloco quebrável (WALL_MAT.break): aqui o segundo tom é roxo
// neon, que casa com a grade da arena.
const WALL_SOLID_COLORS = [0x2ee6ff, 0x9d4edd, 0x52ff4d, 0xff3385];
const WALL_SOLID_EDGE_COLORS = [0x9ff8ff, 0xd9a6ff, 0xc4ffb8, 0xffb3d4];
const WALL_SOLID_MATS = WALL_SOLID_COLORS.map(
  (color) =>
    new THREE.MeshStandardMaterial({
      map: blockTileTex,
      color,
      emissive: color,
      emissiveIntensity: 0.26,
      roughness: 0.28,
      metalness: 0.15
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
// disposeWall não pode descartá-la por parede.
const SPIKE_GEO = new THREE.ConeGeometry(0.13, 0.38, 6);
const SPIKE_MAT = new THREE.MeshStandardMaterial({
  color: 0xff3648,
  emissive: 0xff1a2e,
  emissiveIntensity: 1.1,
  roughness: 0.3,
  metalness: 0.35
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

// Geometria base compartilhada por TODO bloco de parede: um cubo unitário e a
// malha de arestas dele. O tamanho de cada bloco vem de mesh.scale — antes cada
// bloco criava um BoxGeometry e um EdgesGeometry próprios, o que dava GC stutter
// em onda cheia (até ~90 blocos por parede, várias paredes vivas) e impedia o
// renderer de reaproveitar buffer de geometria entre blocos.
const WALL_BOX_GEO = new THREE.BoxGeometry(1, 1, 1);
const WALL_EDGE_GEO = new THREE.EdgesGeometry(WALL_BOX_GEO);

function createWall(data, speed) {
  const group = new THREE.Group();
  group.position.z = ARENA.spawnZ;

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
      }

      holder.add(cube);
    }

    if (b.hazard) {
      const cols = Math.max(2, Math.round(b.w / 0.55));
      const rows = Math.max(1, Math.round(b.d / 0.55));
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const spike = new THREE.Mesh(SPIKE_GEO, SPIKE_MAT);
          spike.position.set(
            -b.w / 2 + (ix + 0.5) * (b.w / cols),
            b.h / 2 + 0.17,
            -b.d / 2 + (iz + 0.5) * (b.d / rows)
          );
          spike.castShadow = true;
          holder.add(spike);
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
          const spike = new THREE.Mesh(SPIKE_GEO, SPIKE_MAT);
          spike.rotation.x = Math.PI / 2;
          spike.position.set(
            -b.w / 2 + (ix + 0.5) * (b.w / faceCols),
            -b.h / 2 + (iy + 0.5) * (b.h / faceRows),
            faceZ
          );
          spike.castShadow = true;
          holder.add(spike);
        }
      }
    }
  }

  scene.add(group);
  const wall = { group, boxes: data.boxes, speed, name: data.name };
  wall.id = `${data.name || 'wall'}-${(wallSeq += 1)}`;
  return wall;
}

function disposeWall(wall) {
  scene.remove(wall.group);
  // Nenhuma geometria é descartada aqui: WALL_BOX_GEO, WALL_EDGE_GEO e SPIKE_GEO
  // são compartilhadas por todas as paredes — dispose por parede destruiria as
  // seguintes. Materiais também são compartilhados e vivem até o fim da partida.
}

// ───────────────────────────── Personagens ─────────────────────────────
function createCharacter(isPlayer, color, index) {
  const bean = createBean(color, isPlayer);
  scene.add(bean.group);
  scene.add(bean.shadow);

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
  ch.dec.mx = 0;
  ch.dec.mz = 0;
  ch.dec.jump = false;
  ch.dec.dash = false;

  ch.bean.group.visible = true;
  ch.bean.group.position.set(x, 0, z);
  ch.bean.group.rotation.set(0, 0, 0);
  ch.bean.body.rotation.set(0, 0, 0);
  ch.bean.body.position.y = 0.7;
  ch.bean.armL.rotation.x = 0;
  ch.bean.armR.rotation.x = 0;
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
  winWave: document.getElementById('win-wave'),
  winTime: document.getElementById('win-time'),
  winBest: document.getElementById('win-best'),
  deadReason: document.getElementById('dead-reason'),
  deadWave: document.getElementById('dead-wave'),
  deadTime: document.getElementById('dead-time'),
  deadBest: document.getElementById('dead-best')
};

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
    if (shadowsOn) {
      dir.shadow.mapSize.set(q.shadowSize, q.shadowSize);
      if (dir.shadow.map) {
        dir.shadow.map.dispose();
        dir.shadow.map = null;
      }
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

function mountSkinPicker() {
  const root = document.getElementById('skin-picker');
  if (!root) return;
  root.innerHTML = '';

  for (const skin of PLAYER_SKINS) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'skin-dot';
    dot.dataset.skin = skin.id;
    dot.dataset.tier = skin.tier || '';
    dot.style.setProperty('--skin-color', `#${skin.shirt.toString(16).padStart(6, '0')}`);

    // Cadeado sutil nas bloqueadas; o CSS esconde quando a bolinha perde .locked.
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
  // Música arcade procedural: ligada só com a tela de jogo na frente
  // (playing/dying compartilham a tela nula); menu, pausa e telas finais
  // desligam — o gain dela vive no master, então MUTE/volume mandam junto.
  audio.setArcadeMusic(name === null);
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
const hudCache = { alive: '', wave: '', time: '', best: '', gen: '' };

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
  if (ui.botGen) setHudText(ui.botGen, 'gen', String(botBrain.generation));
}

// ───────────────────────────── Física ─────────────────────────────
// Vetor temporário único dos loops de colisão/partículas: fx.burst e
// fx.shards só leem pos.x/y/z sincronamente (nunca guardam a referência),
// então nenhum `new THREE.Vector3` por impacto entra no GC do passo fixo.
const _tmpVec = new THREE.Vector3();

function tryJump(ch) {
  if (!ch.alive || ch.dashTime > 0 || ch.stun > 0) return false;
  if (!(ch.grounded || ch.coyote > 0)) return false;

  const P = ch.isPlayer ? PHYS.player : PHYS.bot;
  ch.vel.y = P.jump;
  ch.grounded = false;
  ch.coyote = 0;
  ch.jumpBuffer = 0;

  if (ch.isPlayer) {
    audio.jump();
    fx.dust(ch.pos, 8, 0xd8fbff);
    fx.burst(ch.pos, 0x9ff8ff, 6, {
      speed: 2.2,
      up: 1.5,
      grav: -5,
      drag: 2.6,
      life: 0.4,
      size: 0.08,
      glow: true
    });
  } else if (Math.abs(ch.pos.z - player.pos.z) < 24) {
    fx.dust(ch.pos, 2, ch.color);
  }
  return true;
}

function tryDash(ch, dx, dz) {
  if (!ch.alive || ch.dashCd > 0) return false;
  if (!ch.grounded && ch.dashUsed) return false;
  if (ch.stun > 0) return false;

  let len = Math.hypot(dx, dz);
  if (len < 1e-4) {
    dx = 0;
    dz = -1;
    len = 1;
  }
  dx /= len;
  dz /= len;

  // Dash é um impulso horizontal limpo: sem subida e sem gravidade enquanto
  // durar. No ar isso evita a parábola que atrapalhava alinhar o bloco dourado.
  const airDash = !ch.grounded;
  ch.vel.x = dx * PHYS.dash.speed;
  ch.vel.z = dz * PHYS.dash.speed;
  ch.vel.y = 0;
  ch.dashTime = PHYS.dash.time;
  ch.dashCd = PHYS.dash.cooldown;
  ch.trailTimer = 0;
  if (airDash) ch.dashUsed = true;
  ch.grounded = false;

  if (ch.isPlayer) {
    audio.dash();
    fx.dust(ch.pos, 9);
    state.shake = Math.max(state.shake, 0.2);
    state.fovKick = Math.max(state.fovKick, 3.4);
  }
  return true;
}

// Espinhos não matam: arremessam para trás e para cima e atordoam por 0,5 s.
// A eliminação só vem depois, se o corpo cair da plataforma ou tocar no laser.
function hitHazard(ch, wall, b) {
  if (ch.hazardCd > 0) return;
  // Bot que alcançou um bloco de espinho: a ação da decisão daquela parede
  // perde peso (uma vez só — a decisão é limpa no reforço).
  if (!ch.isPlayer) penalizeLastDecision(ch, wall.id);
  ch.hazardCd = PHYS.hazard.cooldown;
  ch.stun = PHYS.hazard.stun;
  ch.dashTime = 0;
  ch.grounded = false;
  ch.dashUsed = false;

  // Devolve o corpo para trás da face do bloco, no sentido +Z (o mesmo para
  // onde a parede viaja), e soma o empurrão à velocidade dela.
  const bz = wall.group.position.z + b.z;
  const bodyRadius = ch.isPlayer ? PHYS.player.radius : PHYS.bot.radius;
  const rear = bz + b.d / 2 + bodyRadius + 0.03;
  if (ch.pos.z < rear) ch.pos.z = rear;

  ch.vel.z = Math.max(ch.vel.z, wall.speed + PHYS.hazard.knockZ);
  ch.vel.y = Math.max(ch.vel.y, PHYS.hazard.knockY);
  ch.vel.x += (Math.random() * 2 - 1) * 2.2;

  const at = _tmpVec.set(ch.pos.x, ch.pos.y + 0.55, ch.pos.z);
  fx.burst(at, 0xff3345, 16, {
    speed: 7,
    up: 6,
    life: 0.5,
    size: 0.14,
    glow: true
  });
  fx.burst(at, 0xfff0c0, 8, {
    speed: 4,
    up: 5,
    life: 0.3,
    size: 0.09,
    glow: true
  });

  if (ch.isPlayer) {
    audio.spike();
    state.shake = Math.max(state.shake, 0.55);
    state.fovKick = Math.max(state.fovKick, 4.2);
    triggerImpact();
  }
}

function breakBox(wall, b, source) {
  if (b.broken) return;
  b.broken = true;
  if (b.mesh) b.mesh.visible = false;

  // Quebra sincronizada: host propaga a própria (bots/host) e retransmite a
  // dos clientes; cliente avisa o host, que aplica e retransmite aos outros.
  if (wall.netSeq != null && !applyingRemoteBreak) {
    const msg = { type: 'break', wallSeq: wall.netSeq, boxIndex: wall.boxes.indexOf(b) };
    if (net.role === 'host') netBroadcast(msg);
    else if (net.role === 'client') netSendToHost(msg);
  }

  const wp = _tmpVec.set(b.x, b.y, wall.group.position.z + b.z);
  fx.shards(wp, 0xffc23a, 18);
  fx.burst(wp, 0xfff3c4, 8, {
    speed: 9,
    up: 8,
    life: 0.45,
    size: 0.07,
    vz: wall.speed * 0.35,
    grav: -10,
    glow: true
  });

  const dist = player.alive ? player.pos.distanceTo(wp) : 20;

  if (source && source.isPlayer) {
    state.breakCombo += 1;
    state.comboTimer = 3.2;
    audio.comboBreak(state.breakCombo);
    if (state.breakCombo >= 2) showToast(`COMBO ${state.breakCombo}X`);
    state.shake = Math.max(state.shake, 0.34);
    state.fovKick = Math.max(state.fovKick, 2.4);
  } else if (state.mode !== 'menu') {
    // Demo do menu: a quebra aparece, mas sem áudio nem tremor de câmera.
    audio.breakBlock(Math.max(0.18, 1 - dist / 45));
    if (player.alive && dist < 14) {
      state.shake = Math.max(state.shake, 0.1);
    }
  }
}

function eliminate(ch, cause) {
  if (!ch.alive) return;
  // Bot eliminado: a ação da última decisão perde peso.
  if (!ch.isPlayer) penalizeLastDecision(ch);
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

function simulateCharacter(ch, h, intent) {
  if (!ch.alive) return;

  const P = ch.isPlayer ? PHYS.player : PHYS.bot;
  ch.prevY = ch.pos.y;
  const prevX = ch.pos.x;
  const prevZ = ch.pos.z;

  // Recarga do dash: som só na borda ready=false→true. A flag por personagem
  // impede repetir o blip enquanto dashCd fica em 0.
  const dashReadyBefore = ch.dashReadyState;
  if (ch.dashCd > 0) ch.dashCd = Math.max(0, ch.dashCd - h);
  ch.dashReadyState = ch.dashCd <= 0;
  if (ch.dashReadyState && !dashReadyBefore && ch.isPlayer && ch.grounded) audio.dashReady();
  if (ch.hazardCd > 0) ch.hazardCd = Math.max(0, ch.hazardCd - h);
  if (ch.bounceCd > 0) ch.bounceCd = Math.max(0, ch.bounceCd - h);
  if (ch.jumpBuffer > 0) ch.jumpBuffer = Math.max(0, ch.jumpBuffer - h);
  if (ch.bumpCd > 0) ch.bumpCd -= h;
  if (ch.stun > 0) {
    ch.stun -= h;
    intent.mx = 0;
    intent.mz = 0;
    intent.jump = false;
    intent.dash = false;
  }

  // Jump buffer: se o pulo foi apertado um pouco antes do chão, ele dispara
  // no primeiro passo com piso disponível (inclusive no coyote time).
  if (ch.jumpBuffer > 0 && ch.stun <= 0 && ch.dashTime <= 0 && (ch.grounded || ch.coyote > 0)) {
    tryJump(ch);
  }
  if (intent.jump) tryJump(ch);
  if (intent.dash) tryDash(ch, intent.dx, intent.dz);

  let mx = intent.mx;
  let mz = intent.mz;
  const len = Math.hypot(mx, mz);
  if (len > 1e-4) {
    mx /= len;
    mz /= len;
  } else {
    mx = 0;
    mz = 0;
  }

  if (ch.dashTime > 0) {
    ch.trailTimer -= h;
    if (ch.trailTimer <= 0) {
      ch.trailTimer = 0.026;
      const sp = Math.hypot(ch.vel.x, ch.vel.z);
      if (sp > 1 && (ch.isPlayer || Math.abs(ch.pos.z - player.pos.z) < 24)) {
        const inv = 1 / sp;
        fx.dashTrail(
          ch.pos.x,
          ch.pos.y + 0.55,
          ch.pos.z,
          ch.isPlayer ? ch.trailColor : ch.color,
          ch.vel.x * inv,
          ch.vel.z * inv,
          ch.isPlayer ? 3 : 1
        );
        // Mergulho do jogador levanta poeira/faísca por baixo do corpo.
        if (ch.isPlayer) fx.dust(ch.pos, 2, 0xd8fbff);
      }
    }
    ch.dashTime -= h;
  } else {
    const accel = ch.grounded ? P.accelGround : P.accelAir;
    const k = 1 - Math.exp(-accel * h);
    ch.vel.x += (mx * P.speed - ch.vel.x) * k;
    ch.vel.z += (mz * P.speed - ch.vel.z) * k;
  }

  // Dash aéreo ignora a gravidade para manter a linha reta; fora dele, a queda
  // recebe o multiplicador de aterrissagem firme.
  if (ch.dashTime <= 0) {
    const fall = ch.vel.y < 0 ? PHYS.fallMultiplier : 1;
    ch.vel.y += PHYS.gravity * fall * h;
  }
  ch.pos.x += ch.vel.x * h;
  ch.pos.z += ch.vel.z * h;
  ch.pos.y += ch.vel.y * h;

  let grounded = false;
  let carried = 0;
  // Raio da entidade: player e bot têm o mesmo valor hoje, mas a física lê o
  // raio do tipo certo (P) para não quebrar se um deles mudar.
  const r = P.radius;
  const bodyH = 1.14;
  const hitInset = PHYS.hitInset;

  for (const wall of walls) {
    const wz = wall.group.position.z;
    if (wz < ch.pos.z - 10 || wz > ch.pos.z + 10) continue;

    for (const b of wall.boxes) {
      if (b.broken) continue;

      const bx = b.x;
      const bz = wz + b.z;
      // 12% de margem a menos em X/Z mata o encostão fantasma. Durante o
      // dash, bloco quebrável ganha caixa frontal maior para o break perdoar
      // raspar de lado; o resto do mundo continua com a caixa reduzida.
      const inset = ch.dashTime > 0 && b.breakable ? PHYS.dashHitInset : hitInset;
      const hw = (b.w / 2) * inset;
      const hd = (b.d / 2) * inset;
      // Limite lateral de ejeção: em caixa larga o limite encolhido (hw + r)
      // cai DENTRO do visual da parede, e o corpo desliza "através" da quina
      // por dentro do modelo. Ejetar pelo menos até a face visual + folga
      // mantém o centro fora do footprint desenhado em qualquer largura.
      const sideBound = Math.max(hw + r, b.w / 2 + r * 0.55);
      const hh = b.h / 2;
      const top = b.y + hh;
      const bottom = b.y - hh;
      // Laser e espinho também perdem 12% no eixo Y: passar raspando por cima
      // ou por baixo não mata nem empurra.
      const yPad = hh * (1 - hitInset);

      // Faixa visual fora da hitbox: em caixa larga, hw + r < b.w/2 e o centro
      // entra no desenho da parede deslizando pela quina sem nunca colidir
      // (o bean da foto, encostado na quina interna do vão). Se o centro está
      // dentro do footprint visual — e não é pouso no topo — ejeta pela face
      // visual mais próxima antes dos testes de colisão de baixo.
      if (!b.laser && !b.hazard && !b.bounce && !(ch.dashTime > 0 && b.breakable)) {
        const landingNow =
          ch.vel.y <= 0.01 && ch.prevY >= top - 0.04 && ch.pos.y <= top + 0.03;
        if (
          !landingNow &&
          Math.abs(ch.pos.x - bx) < b.w / 2 &&
          Math.abs(ch.pos.z - bz) < b.d / 2 &&
          ch.pos.y < top - 0.01 &&
          ch.pos.y + bodyH > bottom + 0.01
        ) {
          const vPenX = b.w / 2 - Math.abs(ch.pos.x - bx);
          const vPenZ = b.d / 2 - Math.abs(ch.pos.z - bz);
          if (vPenX < vPenZ) {
            const side = ch.pos.x >= bx ? 1 : -1;
            ch.pos.x = bx + side * (b.w / 2 + r * 0.55);
            if (ch.vel.x * side < 0) ch.vel.x = 0;
          } else {
            const sideZ = ch.pos.z >= bz ? 1 : -1;
            ch.pos.z = bz + sideZ * (b.d / 2 + r * 0.55);
            if (sideZ > 0) ch.vel.z = Math.max(ch.vel.z, wall.speed);
            else ch.vel.z = Math.min(ch.vel.z, wall.speed);
          }
          if (Math.abs(ch.pos.x - bx) >= hw + r || Math.abs(ch.pos.z - bz) >= hd + r) continue;
        }
      }

      if (Math.abs(ch.pos.x - bx) >= hw + r) continue;
      if (Math.abs(ch.pos.z - bz) >= hd + r) continue;

      const yOverlap = ch.pos.y < top - 0.01 && ch.pos.y + bodyH > bottom + 0.01;
      const yOverlapTight = ch.pos.y < top - yPad && ch.pos.y + bodyH > bottom + yPad;

      if (b.laser) {
        // Laser é letal: encostar elimina na hora.
        if (yOverlapTight) {
          eliminate(ch, 'laser');
          return;
        }
        continue;
      }

      // Espinhos: qualquer contato (inclusive pousar em cima) dá knockback.
      if (b.hazard) {
        if (ch.pos.y < top - yPad + 0.06 && ch.pos.y + bodyH > bottom + yPad + 0.01) {
          hitHazard(ch, wall, b);
        }
        continue;
      }

      // Pad de impulso: encostar lança o corpo para cima com a mola e devolve
      // o dash aéreo. O cooldown evita re-trigger a cada passo do passo fixo
      // (o pad tem 1,6 m de profundidade e a parede anda ~0,05 m por passo).
      if (b.bounce) {
        if (yOverlap && ch.bounceCd <= 0) {
          ch.bounceCd = 0.25;
          ch.vel.y = P.jump * 1.58;
          ch.grounded = false;
          ch.coyote = 0;
          ch.dashUsed = false;

          const at = _tmpVec.set(ch.pos.x, ch.pos.y + 0.35, ch.pos.z);
          fx.burst(at, 0x1de9b6, 12, {
            speed: 4.5,
            up: 7,
            life: 0.45,
            size: 0.1,
            glow: true
          });

          if (ch.isPlayer) {
            audio.bounce();
            state.fovKick = Math.max(state.fovKick, 2.2);
          } else if (player.alive && ch.pos.distanceTo(player.pos) < 14) {
            audio.bounce(0.35);
          }
        }
        continue;
      }

      if (yOverlap && ch.dashTime > 0 && b.breakable) {
        breakBox(wall, b, ch);
        continue;
      }

      // Pousar em cima do bloco.
      if (ch.vel.y <= 0.01 && ch.prevY >= top - 0.04 && ch.pos.y <= top + 0.03) {
        ch.pos.y = top;
        ch.vel.y = 0;
        grounded = true;
        carried = Math.max(carried, wall.speed);
        continue;
      }

      if (yOverlap) {
        // Depenetração pelo eixo de menor penetração. Bater de frente tem penZ
        // pequeno e resolve em Z, como sempre. Raspar a quina tem penX pequeno e
        // resolve em X: a posição sai pela lateral e a velocidade em Z fica
        // intacta — atrito zero no contato lateral, então o corpo desliza pela
        // quina sem frear (side clutch) em vez de ser jogado para trás.
        const penX = hw + r - Math.abs(ch.pos.x - bx);
        const penZ = hd + r - Math.abs(ch.pos.z - bz);

        if (penX < penZ) {
          const side = ch.pos.x >= bx ? 1 : -1;
          ch.pos.x = bx + side * sideBound;
          // Só cancela o componente que entra no bloco; o que sai continua.
          if (ch.vel.x * side < 0) ch.vel.x = 0;
          // Quina: quem entrou pela frente/trás NÃO desliza para dentro do
          // canal lateral — segurando diagonal no canto, o corpo era ejetado
          // pra lateral com o Z ainda dentro da parede e atravessava o bloco
          // deslizando por dentro da profundidade dele. Volta pra face de
          // origem; contornar a quina só por fora do footprint continua livre.
          if (prevZ >= bz + hd + r) {
            ch.pos.z = bz + hd + r;
            ch.vel.z = Math.max(ch.vel.z, wall.speed);
          } else if (prevZ <= bz - hd - r) {
            ch.pos.z = bz - hd - r;
            ch.vel.z = Math.min(ch.vel.z, wall.speed);
          }
        } else {
          if (ch.isPlayer && ch.bumpCd <= 0) {
            const closing = Math.abs(ch.vel.z - wall.speed);
            if (closing > 4) {
              ch.bumpCd = 0.4;
              const force = Math.min(1, (closing - 4) / 12);
              state.shake = Math.max(state.shake, 0.16 + force * 0.34);
              state.fovKick = Math.max(state.fovKick, 1.4 + force * 2);
              audio.bump();
              fx.dust(ch.pos, 3, 0x9fd8ff);
            }
          }
          if (ch.pos.z >= bz) {
            ch.pos.z = bz + hd + r;
            ch.vel.z = Math.max(ch.vel.z, wall.speed);
          } else {
            ch.pos.z = bz - hd - r;
            ch.vel.z = Math.min(ch.vel.z, wall.speed);
          }
          // Quina simétrica: quem entrou pela lateral não fura pela frente —
          // volta também pra face lateral de origem, sem deslizar por dentro.
          if (prevX >= bx + sideBound) {
            ch.pos.x = bx + sideBound;
            if (ch.vel.x < 0) ch.vel.x = 0;
          } else if (prevX <= bx - sideBound) {
            ch.pos.x = bx - sideBound;
            if (ch.vel.x > 0) ch.vel.x = 0;
          }
        }
      }
    }
  }

  if (carried > 0) ch.pos.z += carried * h;

  // Plataforma: só há chão dentro dos limites — e o painel sob os pés
  // precisa estar solid/warning; falling/gone é buraco de verdade (killY).
  const floorTile = arenaRefs.tileAt ? arenaRefs.tileAt(ch.pos.x, ch.pos.z) : null;
  const hasFloor =
    !floorTile || floorTile.state === 'solid' || floorTile.state === 'warning';
  if (hasFloor && Math.abs(ch.pos.x) <= ARENA.halfW && Math.abs(ch.pos.z) <= ARENA.halfL) {
    if (ch.pos.y <= 0) {
      ch.pos.y = 0;
      if (ch.vel.y < 0) ch.vel.y = 0;
      grounded = true;
    }
  }

  // Cerca de laser lateral: encostar nas bordas esquerda/direita elimina na
  // hora. O corpo encosta no plano quando o centro chega a um raio da borda;
  // acima dos feixes passa. Fundo e traseira não têm cerca — ali é queda.
  if (ch.pos.y < 1.32 && Math.abs(ch.pos.x) > ARENA.halfW - r) {
    eliminate(ch, 'fence');
    return;
  }

  if (grounded) {
    if (!ch.grounded && ch.isPlayer && ch.vel.y <= 0) {
      // aterrissagem
      audio.land();
      fx.dust(ch.pos, 6);
    }
    ch.grounded = true;
    ch.coyote = P.coyote;
    ch.dashUsed = false;

    // Pulo bufferizado dispara já no quadro da aterrissagem.
    if (ch.jumpBuffer > 0 && ch.stun <= 0 && ch.dashTime <= 0) {
      tryJump(ch);
    }
  } else {
    ch.grounded = false;
    ch.coyote = Math.max(0, ch.coyote - h);
  }

  ch.runSpeed = Math.hypot(ch.vel.x, ch.vel.z);
  if (ch.runSpeed > 0.45) {
    ch.facing = Math.atan2(-ch.vel.x, -ch.vel.z);
  }

  if (ch.pos.y < PHYS.killY) {
    eliminate(ch);
  }
}

// Colisão jogador x bots e bot x bot. Separa os corpos e converte o dash em
// empurrão: quem está em dash tem "peso" e arremessa o outro para o lado.
// Head Bounce: quem cai de cabeça em outro personagem quica como trampolim
// (impulsão maior que o pulo e dash aéreo devolvido); quem está embaixo
// recebe um leve empurrão para baixo.
function tryHeadBounce(topCh, botCh) {
  if (!topCh || !botCh || !topCh.alive || !botCh.alive) return false;
  if (topCh.vel.y >= -1) return false;
  if (topCh.pos.y <= botCh.pos.y + 0.75 || topCh.pos.y >= botCh.pos.y + 1.25) return false;
  topCh.vel.y = PHYS.player.jump * 1.15;
  topCh.grounded = false;
  topCh.dashUsed = false;
  botCh.vel.y -= 3;
  if (topCh.isPlayer) {
    audio.bounce();
    fx.burst(
      _tmpVec.set(
        (topCh.pos.x + botCh.pos.x) / 2,
        topCh.pos.y + 0.05,
        (topCh.pos.z + botCh.pos.z) / 2
      ),
      0x2ee6ff,
      10,
      { speed: 3, up: 2, life: 0.4, size: 0.1, glow: true }
    );
  } else if (player.alive && topCh.pos.distanceTo(player.pos) < 14) {
    audio.bounce(0.3);
  }
  return true;
}

function resolveCharacterCollisions() {
  const C = PHYS.collide;

  for (let i = 0; i < characters.length; i++) {
    const a = characters[i];
    if (!a.alive) continue;

    for (let j = i + 1; j < characters.length; j++) {
      const b = characters[j];
      if (!b.alive) continue;
      if (Math.abs(b.pos.y - a.pos.y) > 1.05) continue;

      // Soma dos raios reais de cada corpo; C.gap continua sendo a folga.
      const minDist =
        (a.isPlayer ? PHYS.player.radius : PHYS.bot.radius) +
        (b.isPlayer ? PHYS.player.radius : PHYS.bot.radius) +
        C.gap;

      const dx = b.pos.x - a.pos.x;
      const dz = b.pos.z - a.pos.z;
      const d2 = dx * dx + dz * dz;

      // Head Bounce tem alcance horizontal próprio (raios + 0,12): testado
      // antes da separação normal, que ele substitui neste passo quando pega.
      const rA = a.isPlayer ? PHYS.player.radius : PHYS.bot.radius;
      const rB = b.isPlayer ? PHYS.player.radius : PHYS.bot.radius;
      const bounceReach = rA + rB + 0.12;
      if (d2 < bounceReach * bounceReach && (tryHeadBounce(a, b) || tryHeadBounce(b, a))) {
        continue;
      }

      if (d2 >= minDist * minDist) continue;

      let d = Math.sqrt(d2);
      let nx;
      let nz;
      if (d < 1e-4) {
        const angle = Math.random() * Math.PI * 2;
        nx = Math.cos(angle);
        nz = Math.sin(angle);
        d = 0;
      } else {
        nx = dx / d;
        nz = dz / d;
      }

      const overlap = minDist - d;
      const aDash = a.dashTime > 0;
      const bDash = b.dashTime > 0;
      const aShare = aDash && !bDash ? 0.16 : bDash && !aDash ? 0.84 : 0.5;
      const bShare = 1 - aShare;

      a.pos.x -= nx * overlap * aShare;
      a.pos.z -= nz * overlap * aShare;
      b.pos.x += nx * overlap * bShare;
      b.pos.z += nz * overlap * bShare;

      const impulse = aDash !== bDash ? C.dashImpulse : C.normalImpulse;
      a.vel.x -= nx * impulse * aShare;
      a.vel.z -= nz * impulse * aShare;
      b.vel.x += nx * impulse * bShare;
      b.vel.z += nz * impulse * bShare;

      if (aDash !== bDash) {
        const victim = aDash ? b : a;
        const dasher = aDash ? a : b;
        victim.vel.y = Math.max(victim.vel.y, 1.6);
        victim.grounded = false;
        if (victim.isPlayer || dasher.isPlayer) {
          state.shake = Math.max(state.shake, 0.2);
          state.fovKick = Math.max(state.fovKick, 1.2);
        }
        if (dasher.isPlayer && dasher.bumpCd <= 0) {
          dasher.bumpCd = 0.25;
          audio.bump(0.45);
        }
        fx.burst(_tmpVec.set(victim.pos.x, victim.pos.y + 0.6, victim.pos.z), victim.color, 5, {
          speed: 3.4,
          up: 3,
          life: 0.35,
          size: 0.1,
          glow: true
        });
      }
    }
  }
}

// ───────────────────────────── Bot brain (cérebro Q-learning) ─────────────────────────────
// O cérebro do bot vive em localStorage (blockdash_bot_brain_v1): pesos por
// kind de parede e por ação, mais geração e contagem de sucessos. A decisão
// de ação é sorteada por peso combinado com a skill individual do bot.
const BOT_BRAIN_KEY = STORAGE.botBrain || 'blockdash_bot_brain_v1';
const BOT_ACTIONS = ['jump', 'dash', 'dodgeX', 'stayLow'];
const DEFAULT_ACTION_WEIGHT = 1;
const MIN_ACTION_WEIGHT = 0.15;
const MAX_ACTION_WEIGHT = 3.5;
const NEG_DECAY = 0.25;
const NEG_REDISTRIBUTE = 0.08;
const POS_INCREASE = 0.14;
const POS_PASS_Z = 1.5;

// Kinds do cérebro: os nomes de padrão de onda (wall.name) — low, gap,
// breakable, spikes, laser, hazardgate, sliding, sweeper, gauntlet são os
// pedidos; o restante da rotação normal entra junto para nenhum padrão ficar
// fora do aprendizado. Todo kind nasce com peso 1 nas quatro ações.
const BRAIN_KINDS = [
  'low', 'gap', 'breakable', 'spikes', 'laser', 'hazardgate', 'sliding',
  'sweeper', 'gauntlet', 'highhole', 'double', 'glassgate', 'trampoline',
  'slalom', 'stairs', 'floatingSpike', 'maze', 'mix', 'solid'
];

function defaultActionWeights() {
  const w = {};
  for (const a of BOT_ACTIONS) w[a] = DEFAULT_ACTION_WEIGHT;
  return w;
}

function createDefaultBrain() {
  const weights = {};
  for (const kind of BRAIN_KINDS) weights[kind] = defaultActionWeights();
  return { generation: 0, successCount: 0, weights };
}

function loadBotBrain() {
  try {
    const raw = localStorage.getItem(BOT_BRAIN_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const brain = createDefaultBrain();
        if (Number.isFinite(parsed.generation)) brain.generation = parsed.generation;
        if (Number.isFinite(parsed.successCount)) brain.successCount = parsed.successCount;
        if (parsed.weights && typeof parsed.weights === 'object') {
          for (const [kind, saved] of Object.entries(parsed.weights)) {
            if (!saved || typeof saved !== 'object') continue;
            const w = defaultActionWeights();
            for (const a of BOT_ACTIONS) {
              if (Number.isFinite(saved[a])) {
                w[a] = Math.max(MIN_ACTION_WEIGHT, Math.min(MAX_ACTION_WEIGHT, saved[a]));
              }
            }
            brain.weights[kind] = w;
          }
        }
        return brain;
      }
    }
  } catch {
    /* storage indisponível: cérebro padrão */
  }
  return createDefaultBrain();
}

let botBrain = loadBotBrain();

function brainKindWeights(kind) {
  if (!botBrain.weights[kind]) {
    const w = {};
    for (const a of BOT_ACTIONS) w[a] = DEFAULT_ACTION_WEIGHT;
    botBrain.weights[kind] = w;
  }
  // Garante as quatro ações mesmo em cérebro carregado de um formato antigo.
  const w = botBrain.weights[kind];
  for (const a of BOT_ACTIONS) {
    if (typeof w[a] !== 'number') w[a] = DEFAULT_ACTION_WEIGHT;
  }
  return w;
}

function brainActionWeight(kind, action) {
  const w = brainKindWeights(kind);
  return typeof w[action] === 'number' ? w[action] : DEFAULT_ACTION_WEIGHT;
}

function setBrainActionWeight(kind, action, value) {
  const w = brainKindWeights(kind);
  w[action] = Math.max(MIN_ACTION_WEIGHT, Math.min(MAX_ACTION_WEIGHT, value));
}

// A ação da decisão pesa menos; as alternativas ganham +0.08 (redistribuição).
function penalizeBotAction(kind, action) {
  const w = brainKindWeights(kind);
  for (const a of BOT_ACTIONS) {
    const cur = typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT;
    if (a === action) {
      w[a] = Math.max(MIN_ACTION_WEIGHT, cur - NEG_DECAY);
    } else {
      w[a] = Math.min(MAX_ACTION_WEIGHT, cur + NEG_REDISTRIBUTE);
    }
  }
  botBrain.generation++;
  scheduleBotBrainSave();
}

// A decisão anterior vale mais; clamp no topo.
function rewardBotAction(kind, action) {
  setBrainActionWeight(kind, action, brainActionWeight(kind, action) + POS_INCREASE);
  botBrain.successCount++;
  scheduleBotBrainSave();
}

// Escolha da ação: combina os pesos do cérebro com a skill do bot sobre o
// conjunto viável para a ameaça da vez (mascaramento por física). Com
// probabilidade igual à skill, o bot explora o cérebro e pega a ação viável
// de maior peso; fora isso, sorteia proporcional ao peso. Veterano quase
// sempre faz o que o cérebro já aprendeu; novato explora mais — e o reforço
// (positivo ou negativo) é que move os pesos.
function selectBotAction(bot, kind, feasible = BOT_ACTIONS) {
  const options = feasible.filter((a) => BOT_ACTIONS.includes(a));
  const pool = options.length ? options : BOT_ACTIONS;
  const w = brainKindWeights(kind);
  const skill = Math.max(0, Math.min(1, Number(bot.skill) || 0));

  if (Math.random() < skill) {
    let best = -Infinity;
    for (const a of pool) {
      const value = typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT;
      if (value > best) best = value;
    }
    const winners = pool.filter(
      (a) => (typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT) === best
    );
    return winners[Math.floor(Math.random() * winners.length)];
  }

  let total = 0;
  for (const a of pool) total += typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT;
  if (total <= 0) return pool[0];
  let r = Math.random() * total;
  for (const a of pool) {
    r -= typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT;
    if (r < 0) return a;
  }
  return pool[pool.length - 1];
}

// Reforço negativo atribuído à última decisão: penaliza a ação salva e limpa
// a decisão para o mesmo erro não contar duas vezes (espinho → eliminação).
// Se `wallId` for informado, só penaliza quando a decisão era para aquela
// parede — espinho de uma parede não pode queimar crédito de outra.
function penalizeLastDecision(bot, wallId = null) {
  const ld = bot ? bot.lastDecision : null;
  if (!ld) return false;
  if (wallId != null && ld.wallId != null && ld.wallId !== wallId) return false;
  penalizeBotAction(ld.kind || 'solid', ld.action || 'stayLow');
  bot.lastDecision = null;
  return true;
}

// Reforço positivo O(1): a decisão guarda a referência direta da parede
// (wallRef), então conferir a passagem é uma leitura, não uma varredura pelo
// array walls a cada sub-step de cada bot. Parede já descartada sai da cena
// (disposeWall remove o grupo), e aí não há o que recompensar.
function reinforcePassedWalls(bot) {
  if (!bot || bot.isPlayer) return;
  const ld = bot.lastDecision;
  if (!ld || ld.wallId == null) return;
  const wall = ld.wallRef;
  if (!wall || !wall.group || !wall.group.parent) return;
  if (wall.group.position.z > bot.pos.z + POS_PASS_Z) {
    rewardBotAction(ld.kind || 'solid', ld.action || 'stayLow');
    bot.lastDecision = null;
  }
}

// Persistência com debounce (~2 s) para não custar FPS no loop; o fim da
// partida chama saveBotBrain diretamente.
let botBrainSaveTimer = null;
function scheduleBotBrainSave() {
  if (botBrainSaveTimer) clearTimeout(botBrainSaveTimer);
  botBrainSaveTimer = setTimeout(saveBotBrain, 2000);
}
function saveBotBrain() {
  botBrainSaveTimer = null;
  try {
    localStorage.setItem(BOT_BRAIN_KEY, JSON.stringify(botBrain));
  } catch {
    /* sem storage: o cérebro vale só para a sessão */
  }
}

function resetBotBrain() {
  botBrain = createDefaultBrain();
  for (const bot of bots) bot.lastDecision = null;
  saveBotBrain();
  updateHud();
}

// ───────────────────────────── IA dos bots ─────────────────────────────
function findSafeX(px, pz, r, bot) {
  let bestX = px;
  let bestScore = Infinity;

  for (let x = -ARENA.halfW + 0.75; x <= ARENA.halfW - 0.75; x += 0.55) {
    let blocked = false;
    let tilePenalty = 0;
    for (const wall of walls) {
      const wz = wall.group.position.z;
      if (wz > pz + 2.5 || wz < pz - 8) continue;
      for (const b of wall.boxes) {
        if (b.broken || b.laser) continue;
        if (b.hazard) {
          // Espinho é sempre evitado na escolha de faixa quando existe vão
          // livre; o pulo fica como plano B para quem escolheu mal.
          const hTop = b.y + b.h / 2;
          if (hTop > 0.5 && Math.abs(x - b.x) < b.w / 2 + r + 0.1) {
            blocked = true;
            break;
          }
          continue;
        }
        if (b.breakable) {
          // Bloco dourado é passável para quem confia no dash; bots fracos
          // tratam como parede e, em onda rápida, às vezes esquecem de quebrar.
          const canBreak = bot.dashSkill >= 0.34 && !(wall.speed > 18 && bot.dashSkill < 0.62);
          if (!canBreak) {
            blocked = true;
            break;
          }
          continue;
        }
        // Pad de impulso: passagem válida. O próprio contato lança o bot acima
        // da parede alta que vem atrás.
        if (b.bounce) continue;
        const top = b.y + b.h / 2;
        if (top < 1.1) continue;
        if (Math.abs(x - b.x) < b.w / 2 + r + 0.12) {
          blocked = true;
          break;
        }
      }
      if (blocked) break;
    }
    // Painéis desmoronando à frente: buraco bloqueia a faixa; warning apenas
    // encarece a faixa no score (o pulo de fuga é do decideBot).
    if (!blocked && arenaRefs.tileAt) {
      const ahead = arenaRefs.tileAt(x, pz - 2.2);
      if (ahead && (ahead.state === 'gone' || ahead.state === 'falling')) blocked = true;
      else if (ahead && ahead.state === 'warning') tilePenalty = 2.5;
    }
    if (blocked) continue;

    const score = Math.abs(x - px) + Math.abs(x - bot.preferredX) * 0.22 + tilePenalty;
    if (score < bestScore) {
      bestScore = score;
      bestX = x;
    }
  }

  // Erro natural: bot com pouca perícia escolhe um vão pior.
  if (Math.random() > bot.skill) {
    bestX += (Math.random() * 2 - 1) * 1.6;
    bestX = Math.max(-ARENA.halfW + 0.75, Math.min(ARENA.halfW - 0.75, bestX));
  }
  return bestX;
}

function decideBot(bot, dec) {
  dec.mx = 0;
  dec.mz = 0;
  dec.jump = false;
  dec.dash = false;
  dec.dx = 0;
  dec.dz = -1;

  const px = bot.pos.x;
  const pz = bot.pos.z;
  const r = PHYS.bot.radius + 0.1;

  let threat = null;
  let threatGap = Infinity;

  for (const wall of walls) {
    const wz = wall.group.position.z;
    if (wz > pz + 2.5 || wz < pz - 12) continue;
    for (const b of wall.boxes) {
      if (b.broken) continue;
      if (Math.abs(px - b.x) > b.w / 2 + r + 0.5) continue;
      const bz = wz + b.z;
      const gap = pz - (bz + b.d / 2);
      if (gap < -2.0 || gap > 9) continue;
      if (gap < threatGap) {
        threatGap = gap;
        threat = { b, bz, wall };
      }
    }
  }

  // Cérebro: a ação sai por seleção ponderada pelos pesos do padrão da parede
  // (wall.name) combinada com a skill, restrita ao que a física da ameaça
  // permite agora — pulo só com o topo alcançável, dash só em bloco quebrável
  // ou no vão aéreo, dodgeX só quando existe faixa segura, stayLow quando dá
  // para passar por baixo (ou quando nada mais é viável). A decisão fica salva
  // para o reforço: penaliza no espinho/eliminação, recompensa quando a parede
  // passa. Sem ameaça, a decisão pendente não é apagada — quem passou foi a
  // última parede, não uma nova.
  const safeX = threat ? findSafeX(px, pz, r, bot) : px;
  let action = 'stayLow';
  if (threat) {
    const tb = threat.b;
    const tTop = tb.y + tb.h / 2;
    const tLaserBottom = tb.laser ? tb.y - tb.h / 2 : Infinity;
    const feasible = [];
    if (
      !tb.bounce &&
      bot.grounded &&
      (tTop <= 1.25 || (tb.laser && tLaserBottom <= 1.15) || tb.kind === 'holeBottom')
    ) {
      feasible.push('jump');
    }
    if (bot.dashCd <= 0 && (tb.breakable || (tb.kind === 'holeBottom' && !bot.grounded))) {
      feasible.push('dash');
    }
    if (Math.abs(safeX - px) > 0.35) feasible.push('dodgeX');
    if ((tb.laser && tLaserBottom > 1.15) || feasible.length === 0) feasible.push('stayLow');

    const kind = threat.wall.name || tb.kind || 'solid';
    action = selectBotAction(bot, kind, feasible);
    bot.lastDecision = { kind, action, wallId: threat.wall.id, wallRef: threat.wall };
  }

  const zHome = 1.5 + (bot.index % 5) * 1.5;
  if (!threat || threatGap > 4.5) {
    if (pz > zHome + 1) dec.mz = -1;
    else if (pz < zHome - 2.5) dec.mz = 0.6;
  } else if (pz > ARENA.halfL - 4) {
    // Perto da borda traseira só resta correr para dentro da arena.
    dec.mz = -1;
  } else {
    // Com ameaça à vista, segura a posição: andar contra a parede dobra a
    // velocidade de aproximação e estraga o tempo do pulo.
    dec.mz = 0;
  }

  dec.mx = Math.max(-1, Math.min(1, (safeX - px) * 1.8));

  // Chão desmoronando sob os pés ou buraco logo à frente: pula para sair —
  // bots fracos às vezes não reagem a tempo (erro natural de perícia).
  if (bot.grounded && arenaRefs.tileAt && Math.random() < 0.35 + bot.skill * 0.6) {
    const underTile = arenaRefs.tileAt(px, pz);
    const aheadTile = arenaRefs.tileAt(px, pz - 2.2);
    if (
      (underTile && underTile.state === 'warning') ||
      (aheadTile && (aheadTile.state === 'gone' || aheadTile.state === 'falling'))
    ) {
      dec.jump = true;
    }
  }

  if (!threat) return;

  const b = threat.b;
  if (b.laser) {
    // Laser oscilante: usa a altura atual da caixa. Se o fundo já passou da
    // altura do corpo (~1.15), passa por baixo de pé; se está baixo, a ação
    // sorteada do cérebro decide o pulo.
    const laserBottom = b.y - b.h / 2;
    if (laserBottom > 1.15) return;
    if (threatGap < 2.5 && threatGap > -0.5 && bot.grounded && action === 'jump') {
      dec.jump = true;
    }
    return;
  }

  if (b.kind === 'holeBottom') {
    if (threatGap < 3.9 && threatGap > 1.2 && bot.grounded && action === 'jump') {
      dec.jump = true;
    } else if (!bot.grounded && bot.dashCd <= 0 && threatGap < 1.1 && action === 'dash') {
      dec.dash = true;
      dec.dx = 0;
      dec.dz = -1;
    }
    return;
  }

  if (b.breakable) {
    if (threatGap < 2.9 && threatGap > -0.1 && bot.dashCd <= 0 && action === 'dash') {
      dec.dash = true;
      dec.dx = 0;
      dec.dz = -1;
    }
    return;
  }

  if (b.hazard) {
    const top = b.y + b.h / 2;
    // Espinho baixo se pula; o ponto do pulo vem do tempo de subida até
    // passar da altura do bloco, não de um número fixo. Espinho alto é
    // parede: só resta trocar de faixa (tratado em findSafeX).
    if (top <= 1.25) {
      // Janela útil do pulo: subir até passar da altura do espinho antes do
      // contato. O 1.0 de folga cobre a latência de reação do bot.
      const lead = 0.11 * threat.wall.speed + 1.0;
      const jitter = bot.jumpError * (Math.random() * 2 - 1);
      if (threatGap < lead + jitter && threatGap > -0.15 && bot.grounded && action === 'jump') {
        dec.jump = true;
      }
    }
    return;
  }

  // Pad de impulso: o contato já lança o bot; pular antes dele só tira o corpo
  // de cima do pad e deixa a parede alta atrás intacta. A faixa fica onde está.
  if (b.bounce) return;

  const top = b.y + b.h / 2;
  if (top <= 1.2) {
    const lead = 2.5 + bot.jumpError * (Math.random() * 2 - 1);
    if (threatGap < lead && threatGap > -0.4 && bot.grounded && action === 'jump') {
      dec.jump = true;
    }
  }
}

function botIntent(bot, h) {
  bot.aiTimer -= h;
  if (bot.aiTimer <= 0) {
    bot.aiTimer = bot.reaction * (0.75 + Math.random() * 0.55);
    decideBot(bot, bot.dec);
  }
  reinforcePassedWalls(bot);
  return bot.dec;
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
let netSpawnSeq = 0;
let netSnapSeq = 0;
let netClientStateSeq = 0;
let netLastSnapSeq = -1;
let netSendAcc = 0;
let applyingRemoteBreak = false;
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
  const bodyH = 1.14;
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
  ch.bean.group.remove(sprite);
  if (sprite.material) {
    if (sprite.material.map) sprite.material.map.dispose();
    sprite.material.dispose();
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
  if (!scores || typeof scores !== 'object') return;
  roomScores.clear();
  for (const [slot, wins] of Object.entries(scores)) {
    roomScores.set(Number(slot), Number(wins) || 0);
  }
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

// ── Chão que desmorona (painéis dinâmicos da arena) ──
// Ciclo por painel: solid → warning (1,6s piscando) → falling (0,8s) → gone
// (até completar 4,5s de queda) → rising (0,9s) → solid. Os sorteios usam um
// PRNG dedicado semeado da semente da partida — stream SEPARADO do de spawns
// para o consumo não dessincronizar entre host e clientes.
let tileTimer = 3.8;
let tileRng = null;
const TILE_WARNING_T = 1.6;
const TILE_FALL_T = 0.8;
const TILE_FALLEN_T = 4.5;
const TILE_RISE_T = 0.9;

function tileInterval() {
  return Math.max(2.4, 3.8 - Math.max(0, state.wave - 3) * 0.12);
}

function triggerTileCycle() {
  const tiles = arenaRefs.tiles;
  if (!tiles || !tiles.length) return;
  const rng = tileRng || Math.random;
  let active = 0;
  for (const t of tiles) if (t.state !== 'solid') active++;
  let want = 2 + Math.floor(rng() * 3);
  want = Math.min(want, Math.max(0, Math.floor(tiles.length * 0.3) - active));
  let guard = 0;
  while (want > 0 && guard++ < 40) {
    const t = tiles[Math.floor(rng() * tiles.length)];
    if (t.state !== 'solid') continue;
    t.state = 'warning';
    t.timer = 0;
    want--;
  }
}

function updateTiles(h) {
  const tiles = arenaRefs.tiles;
  if (!tiles) return;
  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i];
    if (t.state === 'solid') continue;
    t.timer += h;
    if (t.state === 'warning') {
      t.mat.emissive.setHex(0xff4400);
      t.mat.emissiveIntensity = 0.55 + Math.sin(state.time * 16 + i) * 0.45;
      t.mesh.position.y = t.baseY + Math.sin(state.time * 38 + i * 1.7) * 0.04;
      if (t.timer >= TILE_WARNING_T) {
        t.state = 'falling';
        t.timer = 0;
        fx.burst(_tmpVec.set(t.cx, 0.15, t.cz), 0xff9d2e, 12, {
          speed: 4, up: 3, life: 0.5, size: 0.12, glow: true
        });
      }
    } else if (t.state === 'falling') {
      const p = Math.min(1, t.timer / TILE_FALL_T);
      t.mesh.position.y = t.baseY - 2.4 * p * p;
      t.mesh.rotation.x = p * 0.4 * t.tiltDir;
      t.mat.emissiveIntensity = Math.max(0, 0.8 - p);
      if (t.timer >= TILE_FALL_T) {
        t.state = 'gone';
        t.timer = 0;
        t.mesh.visible = false;
      }
    } else if (t.state === 'gone') {
      if (t.timer >= TILE_FALLEN_T - TILE_FALL_T) {
        t.state = 'rising';
        t.timer = 0;
        t.mesh.visible = true;
        t.mesh.position.y = t.baseY - 2.4;
        t.mesh.rotation.x = 0.4 * t.tiltDir;
      }
    } else if (t.state === 'rising') {
      const p = Math.min(1, t.timer / TILE_RISE_T);
      const ease = 1 - (1 - p) * (1 - p);
      t.mesh.position.y = t.baseY - 2.4 * (1 - ease);
      t.mesh.rotation.x = 0.4 * t.tiltDir * (1 - ease);
      t.mat.emissive.setHex(0x2ee6ff);
      t.mat.emissiveIntensity = (1 - p) * 0.9;
      if (t.timer >= TILE_RISE_T) {
        t.state = 'solid';
        t.timer = 0;
        t.mesh.position.y = t.baseY;
        t.mesh.rotation.x = 0;
        t.mat.emissiveIntensity = 0;
      }
    }
  }
}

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
  simulateCharacter(bot, h, botIntent(bot, h));
}

function applyRemoteBreak(wallSeq, boxIndex) {
  const wall = walls.find((w) => w.netSeq === wallSeq);
  if (!wall) return false;
  const b = wall.boxes[boxIndex];
  if (!b || b.broken) return false;
  applyingRemoteBreak = true;
  try {
    breakBox(wall, b, null);
  } finally {
    applyingRemoteBreak = false;
  }
  return true;
}

function applyRemoteElim(msg) {
  const ch = net.role === 'host' ? hostCharForSlot(msg.slot) : clientCharForSlot(msg.slot);
  if (!ch || !ch.alive) return;
  ch.alive = false;
  ch.deadTimer = 0;
  ch.dashTime = 0;
  checkOnlineHumanWin();
  updateHud();
}

// Emojis rápidos: mostram no próprio bean na hora e, online, viajam como
// evento confiável (host retransmite aos outros). Teclas 1-4 ou barra.
const EMOTES = ['😂', '💀', '👑', '🔥'];

function applyRemoteEmote(ch, emoji) {
  if (ch && EMOTES.includes(emoji)) showBeanEmote(ch.bean, emoji, visualTime);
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
  if (slot != null) applyRemoteEmote(hostCharForSlot(slot), msg.emoji);
  netBroadcast(msg, fromPeerId);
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
  if (!clientRng) clientRng = createSeededRng(0);
  const data = buildPattern(msg.name, msg.wave, clientRng);
  const wall = createWall(data, msg.speed);
  wall.netSeq = msg.seq;
  walls.push(wall);
  if (msg.wave > state.wave) state.wave = msg.wave;
}

function beginOnlineMatch() {
  onlineWinSent = false;
  netSpawnSeq = 0;
  netSnapSeq = 0;
  netLastSnapSeq = -1;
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
  tileRng = createSeededRng((seed ^ 0x9e3779b9) >>> 0);
  beginOnlineMatch();
  netBroadcast({ type: 'start', seed, humans: netHumanSlots(), scores: Object.fromEntries(roomScores) });
}

function onNetStart(msg) {
  if (net.role !== 'client') return;
  clientRng = createSeededRng(msg.seed >>> 0);
  tileRng = createSeededRng((msg.seed ^ 0x9e3779b9) >>> 0);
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
  syncNameTags();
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
  const name = pickPattern(state.wave, Math.random);
  const spawnWave = state.wave;
  // Host online: layout sai do PRNG semeado da partida — o cliente reconstrói
  // caixas idênticas ecoando a mesma sequência no próprio PRNG.
  const data = buildPattern(
    name,
    spawnWave,
    net.role === 'host' && hostRng ? hostRng : Math.random
  );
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
      seq: wall.netSeq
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

// Órbita livre da câmera ao redor do personagem. yaw/pitch em radianos;
// pitch 0.42 + yaw 0 é o enquadramento clássico atrás do bean.
const camOrbit = { yaw: 0, pitch: 0.42, dragging: false, pointerId: null, lastX: 0, lastY: 0 };
const CAM_ORBIT = {
  dist: 7.2,
  pitchHome: 0.42,
  pitchMin: 0.15,
  pitchMax: 1.15,
  yawSpeed: 2.1,
  keySens: 0.0065,
  touchSens: 0.0075,
  pitchKey: 0.004
};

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
  // Gira o vetor local (mx direita, mz ré) pelo yaw da câmera: W / stick para
  // cima sempre aponta para onde a câmera olha, como no Stumble Guys.
  const c = Math.cos(camOrbit.yaw);
  const s = Math.sin(camOrbit.yaw);
  return { mx: mx * c + mz * s, mz: -mx * s + mz * c };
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
    tryJump(player);
    return;
  }
  // Prestes a aterrissar: prioriza o pulo bufferizado em vez de gastar o dash.
  if (predictedGroundTime(player) <= PHYS.player.jumpBuffer) return;
  const d = moveDir();
  tryDash(player, d.mx, d.mz);
}

function playerDashKey() {
  if (state.mode !== 'playing' || !player.alive) return;
  audio.init();
  const d = moveDir();
  tryDash(player, d.mx, d.mz);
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
    endCamOrbitDrag();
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
  if (code === 'KeyC') {
    camOrbit.yaw = 0;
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

  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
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

window.addEventListener('blur', () => keys.clear());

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
  endCamOrbitDrag();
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

// ───────────────────────────── Câmera orbital ─────────────────────────────
// PC: botão direito arrasta. Mobile: dedo na metade direita do canvas, longe
// do joystick (metade esquerda) e dos botões, que capturam o próprio toque.
const camOrbitEl = canvas;
camOrbitEl.addEventListener('contextmenu', (e) => e.preventDefault());

function endCamOrbitDrag() {
  if (camOrbit.pointerId !== null) {
    try {
      camOrbitEl.releasePointerCapture(camOrbit.pointerId);
    } catch {
      /* já liberado ou ponteiro sintético */
    }
  }
  camOrbit.dragging = false;
  camOrbit.pointerId = null;
}

function applyCamOrbitDelta(dx, dy, sens) {
  camOrbit.yaw -= dx * sens;
  camOrbit.pitch = Math.max(CAM_ORBIT.pitchMin, Math.min(CAM_ORBIT.pitchMax, camOrbit.pitch + dy * sens * 0.72));
}

camOrbitEl.addEventListener('pointerdown', (e) => {
  if (state.mode !== 'playing' || camOrbit.dragging) return;
  const mouseRight = e.pointerType === 'mouse' && e.button === 2;
  const touchRightHalf =
    e.pointerType !== 'mouse' && e.clientX >= window.innerWidth * 0.5;
  if (!mouseRight && !touchRightHalf) return;
  camOrbit.dragging = true;
  camOrbit.pointerId = e.pointerId;
  camOrbit.lastX = e.clientX;
  camOrbit.lastY = e.clientY;
  try {
    camOrbitEl.setPointerCapture(e.pointerId);
  } catch {
    /* ponteiro sintético: segue sem captura */
  }
  e.preventDefault();
});

camOrbitEl.addEventListener('pointermove', (e) => {
  if (!camOrbit.dragging || e.pointerId !== camOrbit.pointerId) return;
  const dx = e.clientX - camOrbit.lastX;
  const dy = e.clientY - camOrbit.lastY;
  camOrbit.lastX = e.clientX;
  camOrbit.lastY = e.clientY;
  applyCamOrbitDelta(dx, dy, e.pointerType === 'mouse' ? CAM_ORBIT.keySens : CAM_ORBIT.touchSens);
});

for (const endType of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  camOrbitEl.addEventListener(endType, (e) => {
    if (!camOrbit.dragging || e.pointerId !== camOrbit.pointerId) return;
    camOrbit.dragging = false;
    camOrbit.pointerId = null;
  });
}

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
  camOrbit.yaw = 0;
  camOrbit.pitch = CAM_ORBIT.pitchHome;
  endCamOrbitDrag();
  tileTimer = 3.8;
  if (arenaRefs.resetTiles) arenaRefs.resetTiles();
  state.shake = 0;
  state.fovKick = 0;
  state.deaths.length = 0;
  state.breakCombo = 0;
  state.comboTimer = 0;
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
  waveMax: 9
};

const demo = { timer: DEMO.firstDelay, spawnIndex: 0, wave: 1, clock: 0 };

function demoHomeZ(bot) {
  return DEMO.zHome - (bot.index % 4) * 2.1;
}

function resetDemo() {
  for (const wall of walls) disposeWall(wall);
  walls.length = 0;
  fx.clear();
  // Menu sempre com o chão inteiro: ciclo de painéis só roda em partida.
  tileTimer = 3.8;
  if (arenaRefs.resetTiles) arenaRefs.resetTiles();

  demo.timer = DEMO.firstDelay;
  demo.spawnIndex = 0;
  demo.wave = 1;
  demo.clock = 0;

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
  const name = pickPattern(wave, Math.random);
  const data = buildPattern(name, wave, Math.random);
  const base =
    Math.min(WAVE.maxSpeed, WAVE.baseSpeed + (wave - 1) * WAVE.speedPerWave) * DEMO.speedScale;
  const wall = createWall(data, base * data.speedMult);
  walls.push(wall);

  demo.spawnIndex += 1;
  demo.wave = Math.min(DEMO.waveMax, 1 + Math.floor(demo.spawnIndex / 2));
  demo.timer = DEMO.gapMin + Math.random() * (DEMO.gapMax - DEMO.gapMin);
}

function menuUpdate(h) {
  demo.timer -= h;
  demo.clock += h;
  if (demo.timer <= 0) demoSpawn();

  updateMovingBoxes(demo.clock);

  for (const bot of bots) {
    if (bot.alive) {
      const intent = botIntent(bot, h);
      // Mesmo entra-e-sai da partida, preso na faixa de trás do menu.
      const home = demoHomeZ(bot);
      if (bot.pos.z > home + 1) intent.mz = -1;
      else if (bot.pos.z < home - 2.6) intent.mz = 0.6;

      simulateCharacter(bot, h, intent);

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

  resolveCharacterCollisions();

  for (let i = walls.length - 1; i >= 0; i--) {
    const wall = walls[i];
    wall.group.position.z += wall.speed * h;
    if (wall.group.position.z > DEMO.despawnZ) {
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
  saveBotBrain();
  ui.deadReason.textContent = state.deadReason;
  ui.deadWave.textContent = String(state.wave);
  ui.deadTime.textContent = fmt(state.time);
  ui.deadBest.textContent = fmt(state.bestTime);
  showScreen('dead');
  syncEndScreenButtons();
}

function showWin() {
  state.mode = 'win';
  state.spectating = false;
  state.spectateSlot = -1;
  state.spectatePending = false;
  saveBest();
  saveBotBrain();
  audio.victory();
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
    applyRemoteBreak(msg.wallSeq, msg.boxIndex);
    netBroadcast(msg, fromPeerId);
  },
  onRemoteElim: (msg, fromPeerId) => {
    applyRemoteElim(msg);
    netBroadcast(msg, fromPeerId);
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
if (ui.btnBotReset) ui.btnBotReset.addEventListener('click', resetBotBrain);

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

  // Painéis avançam em playing e dying (a morte curta não congela o chão).
  updateTiles(h);

  if (state.mode === 'playing') {
    state.time += h;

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

    // Chão que desmorona a partir da onda 3: ciclo temporizado, sorteio pelo
    // PRNG dedicado (idêntico nos clientes assemblados na mesma semente).
    if (state.wave >= 3) {
      tileTimer -= h;
      if (tileTimer <= 0) {
        triggerTileCycle();
        tileTimer = tileInterval();
      }
    }

    updateMovingBoxes();

    simulateCharacter(player, h, state.autoplay ? botIntent(player, h) : playerIntent());

    for (let bi = 0; bi < bots.length; bi++) stepBot(bots[bi], bi, h);

    resolveCharacterCollisions();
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
    resolveCharacterCollisions();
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
    if (wall.group.position.z > ARENA.despawnZ + 8) {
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

    if (ch.runSpeed > 0.45 && ch.alive) {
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
      dashReady: ch.dashCd <= 0 && (ch.grounded || !ch.dashUsed),
      alive: ch.alive,
      t: visualTime
    });

    bean.shadow.position.set(ch.pos.x, 0.02, ch.pos.z);
    syncShadow(bean, Math.max(0, ch.pos.y));
    bean.shadow.visible =
      ch.alive &&
      Math.abs(ch.pos.x) < ARENA.halfW + 1.2 &&
      Math.abs(ch.pos.z) < ARENA.halfL + 1.2;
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

  // Cada onda puxa o ambiente para um matiz diferente, de forma sutil; no
  // menu o céu é o azul-índigo vibrante do palco do lobby.
  const wi = (state.wave - 1) % WAVE_BG.length;
  const tintK = 1 - Math.exp(-2.4 * dt);
  scene.background.lerp(state.mode === 'menu' ? MENU_SKY : WAVE_BG[wi], tintK);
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
  } else {
    if (arenaRefs.podium) arenaRefs.podium.visible = false;
    // Q/E giram suave enquanto seguradas; só em partida viva (inclui espectador).
    if (state.mode === 'playing') {
      const turn = (keys.has('KeyQ') ? 1 : 0) - (keys.has('KeyE') ? 1 : 0);
      if (turn !== 0) camOrbit.yaw += turn * CAM_ORBIT.yawSpeed * dt;
    }
    // Mantém o yaw limitado a uma volta para não perder precisão depois de
    // muitas rotações.
    camOrbit.yaw = Math.atan2(Math.sin(camOrbit.yaw), Math.cos(camOrbit.yaw));

    const spectated = state.spectating ? spectateChar(state.spectateSlot) : null;
    const p = spectated && spectated.alive ? spectated.pos : player.pos;

    // Órbita esférica em torno de um pivô elevado: com yaw=0 e pitch=0.42 o
    // resultado cai no mesmo enquadramento clássico atrás do bean
    // (câmera em x*0.65, y 4.1, z+6.2; olhando para z-6.5).
    const cosP = Math.cos(camOrbit.pitch);
    const sinP = Math.sin(camOrbit.pitch);
    // Compensa a diferença entre 7.2*cos(0.42) e os 6.2 m do enquadramento
    // clássico: o pivô fica 0.37 m à frente do bean, girado junto com o yaw,
    // então yaw 0 / pitch 0.42 reproduz a câmera original exata.
    const zComp = CAM_ORBIT.dist * Math.cos(CAM_ORBIT.pitchHome) - 6.2;
    const centerX = p.x * 0.65 - Math.sin(camOrbit.yaw) * zComp;
    const centerY = 4.1 + Math.max(-0.5, p.y) * 0.35 - CAM_ORBIT.dist * Math.sin(CAM_ORBIT.pitchHome);
    const centerZ = p.z - Math.cos(camOrbit.yaw) * zComp;
    camDesired.set(
      centerX + Math.sin(camOrbit.yaw) * cosP * CAM_ORBIT.dist,
      centerY + sinP * CAM_ORBIT.dist,
      centerZ + Math.cos(camOrbit.yaw) * cosP * CAM_ORBIT.dist
    );
    camTarget.set(
      p.x * 0.8 - Math.sin(camOrbit.yaw) * 6.5,
      1.35 + Math.max(0, p.y) * 0.4,
      p.z - Math.cos(camOrbit.yaw) * 6.5
    );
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
mountSkinPicker();
selectSkin(state.selectedSkin, { silent: true });
mountMusic();
setupTouchControls();
syncRecordHighlight();
net.maxPlayers = characters.length;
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
  camOrbit,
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
    return JSON.parse(JSON.stringify(botBrain));
  },
  resetBotBrain,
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
  tryJump,
  tryDash,
  playerSpace,
  simulateCharacter,
  resolveCharacterCollisions,
  breakBox,
  eliminate,
  hitHazard,
  fx,
  pickPattern,
  buildPattern,
  PLAYER_SKINS,
  selectSkin,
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
