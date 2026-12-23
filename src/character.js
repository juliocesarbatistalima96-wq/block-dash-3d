// character.js — Personagem chibi estilo Stumble Guys.
// Toon (gradiente 3 tons) + outline BackSide escuro; cabeça larga, tronco em
// pera, luvas e tênis arredondados, 12 acessórios de cabeça e 5 de costas.
// O grupo é posicionado nos pés (y = 0 no chão). Frente local = -Z.
// A hitbox física NÃO muda (PHYS.bodyH em constants.js).

import * as THREE from 'three';

// ───────────────────────────── Toon / outline ─────────────────────────────
function makeToonGradient(steps) {
  const data = new Uint8Array(steps.length * 4);
  steps.forEach((v, i) => {
    const c = Math.round(v * 255);
    data[i * 4] = c;
    data[i * 4 + 1] = c;
    data[i * 4 + 2] = c;
    data[i * 4 + 3] = 255;
  });
  const tex = new THREE.DataTexture(data, steps.length, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

// Sombra / meio / luz: banding cartunizado. O degrau de luz fica em 0.90 (não
// 1.0): o material branco não encosta no limiar do bloom nem sob a luz direta,
// e a razão 0.32 / 0.68 / 0.90 mantém os três tons legíveis.
const TOON_GRAD = makeToonGradient([0.32, 0.68, 0.9]);
const OUTLINE_MAT = new THREE.MeshBasicMaterial({ color: 0x0b1020, side: THREE.BackSide });

// Emissivo padrão baixo: o toon já responde à luz; o emissivo só segura a cor
// nas sombras. Valores altos (0.15..0.42) somavam à luz e lavavam a cor.
function toonMat(color, emissiveScale = 0.05, opts = {}) {
  const c = new THREE.Color(color);
  return new THREE.MeshToonMaterial({
    color: c,
    gradientMap: TOON_GRAD,
    emissive: c.clone().multiplyScalar(emissiveScale),
    ...opts
  });
}

function addOutline(mesh, inflate = 1.04) {
  const outline = new THREE.Mesh(mesh.geometry, OUTLINE_MAT);
  outline.scale.setScalar(inflate);
  outline.castShadow = false;
  outline.receiveShadow = false;
  mesh.add(outline);
  return mesh;
}

function latheGeo(profile, segments = 30) {
  return new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(r, y)),
    segments
  );
}

function tubeGeo(points, radius, tubular = 18, radial = 8) {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  return new THREE.TubeGeometry(curve, tubular, radius, radial, false);
}

// Emissivos por peça: acessórios claros (aço, solado, branco dos olhos, ouro)
// ficam abaixo de 0.15; peças escuras (couro, crista) em 0.07 — o bastante para
// não virar silhueta e longe do limiar de bloom. Brilhos dos olhos são Basic em
// cinza-claro (luminância < 0.86) para não gerar halo branco sobre a íris.
const MAT_SHARED = {
  steel: toonMat(0xd6dee8, 0.045),
  dark: toonMat(0x1a2030, 0.02),
  leather: toonMat(0x7a4632, 0.06),
  crest: toonMat(0xd32f44, 0.07),
  sole: toonMat(0xf8fafc, 0.05),
  brow: toonMat(0x14181f, 0.0),
  eyeWhite: toonMat(0xffffff, 0.14),
  eyeDark: new THREE.MeshBasicMaterial({ color: 0x0b1020 }),
  glint: new THREE.MeshBasicMaterial({ color: 0xeaf1fb }),
  glint2: new THREE.MeshBasicMaterial({ color: 0xeaf1fb, transparent: true, opacity: 0.55 }),
  blush: new THREE.MeshBasicMaterial({ color: 0xff7fa8, transparent: true, opacity: 0.5, depthWrite: false }),
  glass: new THREE.MeshStandardMaterial({
    color: 0xdff4ff, transparent: true, opacity: 0.22, roughness: 0.16, metalness: 0.04, depthWrite: false
  }),
  visorGlass: new THREE.MeshStandardMaterial({
    color: 0x39d5ff, emissive: 0x39d5ff, emissiveIntensity: 0.22,
    transparent: true, opacity: 0.3, roughness: 0.18, metalness: 0.05, depthWrite: false, side: THREE.DoubleSide
  }),
  visor: new THREE.MeshBasicMaterial({ color: 0x2ee6ff }),
  neon: new THREE.MeshBasicMaterial({ color: new THREE.Color(0x39d5ff).multiplyScalar(1.1) }),
  spark: new THREE.MeshBasicMaterial({ color: new THREE.Color(0xbfe9ff).multiplyScalar(1.1) })
};

// Cabeça: raio 0.335 * escala (1.08, 0.96, 1.02) → semi-eixos 0.3618/0.3216/0.3417.
// Centro em world y 1.04 → topo em 1.3616. No espaço do hatGroup (y = 1.34),
// o centro da cabeça fica em (0, -0.30, 0). Olhos: centro y 1.08 (local -0.26),
// frente do globo em z ≈ -0.35; íris/pupila/brilhos em z -0.335..-0.362.
const HEAD_SCALE = [1.08, 0.96, 1.02];
const HEAD_R = 0.335;
const HC = -0.3; // y local do centro da cabeça dentro do hatGroup

const GEO = {
  eye: new THREE.SphereGeometry(0.072, 18, 14),
  iris: new THREE.SphereGeometry(0.04, 14, 12),
  pupil: new THREE.SphereGeometry(0.021, 10, 8),
  glint: new THREE.SphereGeometry(0.018, 8, 6),
  glint2: new THREE.SphereGeometry(0.01, 8, 6),
  shadow: new THREE.CircleGeometry(0.6, 32)
};

// Geometrias do corpo (compartilhadas entre todos os beans).
const GEO2 = {
  head: new THREE.SphereGeometry(HEAD_R, 30, 24),
  // Tronco em pera: quadril largo (raio 0.375 em y local -0.08) afina até o
  // pescoço (0.13 em y 0.325). Posição do mesh: body.position.y = 0.70.
  torso: latheGeo([
    [0.0, -0.36], [0.18, -0.355], [0.29, -0.31], [0.35, -0.21], [0.375, -0.08],
    [0.362, 0.04], [0.325, 0.14], [0.275, 0.22], [0.225, 0.28], [0.13, 0.325], [0.0, 0.34]
  ], 32),
  // Shorts: mesma silhueta do tronco com +0.01 de raio, cobrindo y local
  // -0.367..-0.012 (mundo 0.333..0.688), sem z-fighting com o tronco.
  shorts: latheGeo([
    [0.0, -0.367], [0.19, -0.362], [0.30, -0.317], [0.36, -0.217], [0.385, -0.085],
    [0.382, -0.03], [0.374, -0.012]
  ], 32),
  hem: new THREE.TorusGeometry(0.376, 0.02, 8, 36),
  belt: new THREE.TorusGeometry(0.368, 0.028, 8, 28),
  brow: new THREE.BoxGeometry(0.16, 0.038, 0.03),
  mouth: new THREE.TorusGeometry(0.056, 0.013, 8, 18, Math.PI * 0.78),
  cheek: new THREE.SphereGeometry(0.045, 12, 10),
  arm: new THREE.CapsuleGeometry(0.085, 0.18, 6, 14),
  cuff: new THREE.TorusGeometry(0.09, 0.026, 8, 20),
  glove: new THREE.CapsuleGeometry(0.09, 0.08, 6, 14).rotateX(Math.PI / 2),
  leg: new THREE.CapsuleGeometry(0.095, 0.1, 6, 14),
  shoe: new THREE.CapsuleGeometry(0.085, 0.12, 6, 16).rotateX(Math.PI / 2),
  sole: new THREE.CapsuleGeometry(0.085, 0.14, 6, 16).rotateX(Math.PI / 2),
  star: new THREE.OctahedronGeometry(0.055, 0)
};

function accMesh(geo, mat, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

// ───────────────────────────── Coroa (REI) ─────────────────────────────
// Ouro compartilhado (coroa, elmos, chapéu pirata, mago, samurai, escudo, capa
// real): emissivo 0.10 em vez de 0.42 — o amarelo lia quase branco no bloom.
const CROWN_GOLD_MAT = toonMat(0xffc83b, 0.1, { side: THREE.DoubleSide });
// Gema: metalness/roughness de pedra polida (reflexo suave, não espelho) e
// emissivo 0.45 para ficar viva sem estourar o ciano.
const CROWN_GEM_MAT = new THREE.MeshStandardMaterial({
  color: 0x2ee6ff, emissive: 0x2ee6ff, emissiveIntensity: 0.45,
  metalness: 0.2, roughness: 0.3, flatShading: true
});

// ───────────────────────────── Geometrias dos acessórios ─────────────────────────────
// Todas as calotas/elmos têm raio >= 0.39 (folga mínima de 3 cm sobre o
// semi-eixo X da cabeça, 0.3618) e param acima das sobrancelhas (y local
// -0.10 / world 1.24) ou abrem na frente, nunca cortando olhos/bochechas.
const ACC = {
  // boné (cap): calota raio 0.39, borda em y local -0.071 (raio 0.315);
  // aba meia-lua frontal em cilindro parcial + toro de borda arredondada.
  capDome: new THREE.SphereGeometry(0.39, 30, 16, 0, Math.PI * 2, 0, Math.PI * 0.30),
  capRim: new THREE.TorusGeometry(0.315, 0.02, 8, 36),
  capBrim: new THREE.CylinderGeometry(0.30, 0.345, 0.035, 24, 1, false, Math.PI * 0.5, Math.PI),
  capBrimEdge: new THREE.TorusGeometry(0.33, 0.022, 8, 24, Math.PI),
  button: new THREE.SphereGeometry(0.045, 12, 10),

  // ninja: capuz raio 0.39 (borda y local -0.08), faixa raio 0.395
  // (theta 0.99..1.18 → y -0.085..-0.150, logo acima do topo dos olhos -0.156).
  hood: new THREE.SphereGeometry(0.39, 30, 16, 0, Math.PI * 2, 0, 0.99),
  band: new THREE.SphereGeometry(0.395, 30, 5, 0, Math.PI * 2, 0.99, 0.19),
  plate: new THREE.BoxGeometry(0.17, 0.065, 0.035),
  knot: new THREE.SphereGeometry(0.062, 12, 10),
  tail: tubeGeo([[0, 0, 0], [0.05, -0.13, 0.08], [0.11, -0.27, 0.12], [0.14, -0.40, 0.11]], 0.036, 14, 8),

  // visor cyber: cilindro parcial raio 0.385 cobrindo a região dos olhos
  // (y local -0.365..-0.155), translúcido para os olhos continuarem visíveis.
  visorGlass: new THREE.CylinderGeometry(0.385, 0.375, 0.225, 26, 1, true, Math.PI - 0.95, 1.9),
  visorTrim: new THREE.CylinderGeometry(0.392, 0.388, 0.024, 26, 1, true, Math.PI - 0.95, 1.9),
  earPod: new THREE.CylinderGeometry(0.06, 0.06, 0.055, 16),
  antenna: new THREE.CylinderGeometry(0.016, 0.02, 0.26, 8),
  antennaBase: new THREE.SphereGeometry(0.045, 10, 8),
  tip: new THREE.SphereGeometry(0.038, 12, 10),

  // elmo cavaleiro: cúpula raio 0.40 (borda y local -0.055), saia lateral/
  // traseira com abertura frontal de ~109°, viseira basculante levantada.
  helmDome: new THREE.SphereGeometry(0.40, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.29),
  helmSkirt: new THREE.SphereGeometry(0.40, 32, 14, Math.PI * 1.5 + 0.95, Math.PI * 2 - 1.9, Math.PI * 0.29, Math.PI * 0.34),
  helmRim: new THREE.TorusGeometry(0.318, 0.024, 8, 40),
  visorPlate: new THREE.CylinderGeometry(0.412, 0.412, 0.16, 22, 1, true, Math.PI - 0.9, 1.8),
  visorLip: new THREE.BoxGeometry(0.28, 0.045, 0.05),
  plume: tubeGeo([[0, 0.08, 0.08], [0, 0.24, 0.14], [0, 0.36, 0.26], [0, 0.33, 0.42], [0, 0.18, 0.52], [0, 0.02, 0.56]], 0.052, 22, 8),
  hilt: new THREE.SphereGeometry(0.06, 12, 10),

  // astronauta: bolha raio 0.43 e colar metálico toro raio 0.33.
  glassBall: new THREE.SphereGeometry(0.43, 32, 22),
  collar: new THREE.TorusGeometry(0.33, 0.05, 10, 36),

  // dragão: chifres curvos (tubo), orelhas em cone achatado e escamas.
  horn: tubeGeo([[0, 0, 0], [0.08, 0.14, -0.01], [0.14, 0.28, 0.03], [0.14, 0.40, 0.12], [0.10, 0.47, 0.20]], 0.055, 18, 10),
  hornBase: new THREE.SphereGeometry(0.078, 12, 10),
  earFin: new THREE.ConeGeometry(0.09, 0.24, 10),
  scale: new THREE.SphereGeometry(0.05, 10, 8),

  // coroa: aro fechado de parede dupla + base acolchoada + pontas com esferas.
  bandOuter: new THREE.CylinderGeometry(0.335, 0.365, 0.19, 32, 1, true),
  bandInner: new THREE.CylinderGeometry(0.295, 0.325, 0.19, 32, 1, true),
  rimTop: new THREE.TorusGeometry(0.315, 0.035, 10, 36),
  rimBottom: new THREE.TorusGeometry(0.348, 0.032, 10, 36),
  cushion: new THREE.TorusGeometry(0.36, 0.055, 12, 36),
  crownSpike: new THREE.ConeGeometry(0.075, 0.26, 14),
  crownTip: new THREE.SphereGeometry(0.048, 12, 10),
  gem: new THREE.OctahedronGeometry(0.07, 0),

  // pirata: bandana raio 0.395 (borda em y local -0.146) + chapéu de aba
  // curva (lathe) raio 0.562, copa raio 0.40 e tapa-olho.
  bandanaDome: new THREE.SphereGeometry(0.395, 30, 18, 0, Math.PI * 2, 0, 1.17),
  brimPirate: latheGeo([
    [0.0, -0.088], [0.30, -0.088], [0.46, -0.072], [0.55, -0.108],
    [0.562, -0.095], [0.55, -0.068], [0.46, -0.032], [0.30, -0.044], [0.0, -0.044]
  ], 34),
  hatCrown: new THREE.SphereGeometry(0.40, 30, 16, 0, Math.PI * 2, 0, Math.PI * 0.27),
  trim: new THREE.TorusGeometry(0.30, 0.024, 8, 36),
  emblem: new THREE.SphereGeometry(0.07, 12, 10),
  patch: new THREE.CylinderGeometry(0.108, 0.108, 0.05, 20),
  patchStrap: new THREE.TorusGeometry(0.365, 0.012, 6, 36),

  // samurai: kabuto raio 0.405 com abertura frontal e meia-lua dourada.
  sDome: new THREE.SphereGeometry(0.405, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.29),
  sSkirt: new THREE.SphereGeometry(0.405, 32, 14, Math.PI * 1.5 + 0.95, Math.PI * 2 - 1.9, Math.PI * 0.29, Math.PI * 0.36),
  sRim: new THREE.TorusGeometry(0.322, 0.024, 8, 40),
  crescent: new THREE.TorusGeometry(0.17, 0.036, 8, 26, Math.PI * 1.3),

  // mago: aba curva (lathe) raio 0.562 + cone curvo em 6 segmentos.
  brimWizard: latheGeo([
    [0.0, -0.055], [0.32, -0.055], [0.46, -0.04], [0.55, -0.085],
    [0.562, -0.072], [0.55, -0.045], [0.46, -0.004], [0.32, -0.018], [0.0, -0.018]
  ], 34),
  wizBand: new THREE.TorusGeometry(0.30, 0.03, 8, 30),
  wizTip: new THREE.SphereGeometry(0.05, 12, 10),

  // yeti: touca de pelo raio 0.39 (borda y local -0.091), tufos e chifres de gelo.
  furCap: new THREE.SphereGeometry(0.39, 30, 16, 0, Math.PI * 2, 0, Math.PI * 0.32),
  tuft: new THREE.SphereGeometry(0.058, 10, 8),
  iceHorn: tubeGeo([[0, 0, 0], [0.06, 0.14, -0.01], [0.10, 0.28, 0.03], [0.08, 0.39, 0.10]], 0.05, 16, 8),
  yetiEar: new THREE.SphereGeometry(0.06, 10, 8),

  // auréola (trovão): anel + gemas + raios.
  haloRing: new THREE.TorusGeometry(0.26, 0.038, 10, 36),
  bolt: tubeGeo([[0, 0, 0], [0.05, -0.09, 0], [-0.01, -0.15, 0], [0.04, -0.25, 0]], 0.022, 10, 6),

  // costas: katana com bainha curva, jetpack, escudo, asas, capa.
  saya: tubeGeo([[0, -0.56, 0], [0.04, -0.30, 0.02], [0.08, -0.06, 0.04], [0.11, 0.18, 0.05], [0.13, 0.40, 0.05]], 0.038, 20, 10),
  tsuba: new THREE.CylinderGeometry(0.078, 0.078, 0.03, 18),
  tsuka: new THREE.CapsuleGeometry(0.034, 0.2, 5, 10),
  pommel: new THREE.SphereGeometry(0.042, 10, 8),
  pack: new THREE.BoxGeometry(0.28, 0.34, 0.12),
  tank: new THREE.CapsuleGeometry(0.095, 0.26, 6, 14),
  nozzle: new THREE.ConeGeometry(0.075, 0.14, 14),
  jetGlow: new THREE.SphereGeometry(0.07, 12, 10),
  shieldFace: new THREE.CylinderGeometry(0.34, 0.34, 0.055, 30),
  shieldRim: new THREE.TorusGeometry(0.34, 0.042, 8, 32),
  shieldBoss: new THREE.SphereGeometry(0.11, 14, 10),
  feather: new THREE.CapsuleGeometry(0.05, 0.4, 5, 10),
  wingJoint: new THREE.SphereGeometry(0.07, 12, 10),
  cape: new THREE.CylinderGeometry(0.30, 0.60, 0.95, 22, 1, true, -0.85, 1.7),
  capeCollar: tubeGeo([[-0.32, 0.97, 0.02], [-0.22, 1.01, 0.2], [0, 1.035, 0.29], [0.22, 1.01, 0.2], [0.32, 0.97, 0.02]], 0.05, 18, 8)
};

// Cone do chapéu do mago: 6 frustums encadeados inclinando para trás (+Z).
ACC.wizSegs = (() => {
  const segs = [];
  const n = 6;
  const H = 0.13;
  const p = new THREE.Vector3(0, -0.03, 0.0);
  for (let i = 0; i < n; i++) {
    const t0 = i / n;
    const t1 = (i + 1) / n;
    const rBot = 0.30 - 0.275 * t0;
    const rTop = 0.30 - 0.275 * t1;
    const a = 0.115 * i;
    const d = new THREE.Vector3(0, Math.cos(a), Math.sin(a));
    const geo = new THREE.CylinderGeometry(rTop, rBot, H + 0.012, 22, 1, false);
    const pos = p.clone().addScaledVector(d, H / 2);
    segs.push({ geo, pos, rx: a });
    p.addScaledVector(d, H);
  }
  segs.push({ tip: true, pos: p.clone() });
  return segs;
})();

// ───────────────────────────── Coroa (export) ─────────────────────────────
// Aro sólido de parede dupla (centrado em y local -0.05 → world 1.29), aros
// toros selando topo/base, base acolchoada (toro raio 0.36 em y -0.15) e 8
// pontas com esfera na ponta. Raio interno 0.295 > cabeça (0.321 em y -0.15
// fica embutido na almofada, não na cabeça).
export function buildCrownMesh() {
  const crown = new THREE.Group();

  const band = new THREE.Group();
  band.position.y = -0.05;
  band.add(new THREE.Mesh(ACC.bandOuter, CROWN_GOLD_MAT));
  band.add(new THREE.Mesh(ACC.bandInner, CROWN_GOLD_MAT));
  const rimTop = new THREE.Mesh(ACC.rimTop, CROWN_GOLD_MAT);
  rimTop.position.y = 0.095;
  rimTop.rotation.x = Math.PI / 2;
  band.add(rimTop);
  const rimBottom = new THREE.Mesh(ACC.rimBottom, CROWN_GOLD_MAT);
  rimBottom.position.y = -0.095;
  rimBottom.rotation.x = Math.PI / 2;
  band.add(rimBottom);
  crown.add(band);

  const cushion = new THREE.Mesh(ACC.cushion, CROWN_GOLD_MAT);
  cushion.position.y = -0.15;
  cushion.rotation.x = Math.PI / 2;
  crown.add(cushion);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const spike = new THREE.Mesh(ACC.crownSpike, CROWN_GOLD_MAT);
    spike.position.set(Math.sin(a) * 0.30, 0.17, Math.cos(a) * 0.30);
    spike.rotation.y = a;
    crown.add(spike);
    const tip = new THREE.Mesh(ACC.crownTip, CROWN_GOLD_MAT);
    tip.position.set(Math.sin(a) * 0.30, 0.31, Math.cos(a) * 0.30);
    crown.add(tip);
  }

  // Cristais encravados no aro (frente -Z, trás +Z, laterais ±X).
  const gems = [
    [0, -0.352, 1, 0.55],
    [0, 0.352, 1, 0.55],
    [-0.352, 0, 0.55, 1],
    [0.352, 0, 0.55, 1]
  ];
  for (const [x, z, sx, sz] of gems) {
    const gem = new THREE.Mesh(ACC.gem, CROWN_GEM_MAT);
    gem.position.set(x, -0.05, z);
    gem.scale.set(sx, 1, sz);
    crown.add(gem);
  }
  return crown;
}

// ───────────────────────────── Acessórios de cabeça ─────────────────────────────
// Todos montados no espaço do hatGroup (origem em world 1.34; centro da
// cabeça em (0, -0.30, 0)).

function buildCap(mats) {
  const g = new THREE.Group();
  const dome = accMesh(ACC.capDome, mats.shirt, 0, HC, 0);
  addOutline(dome, 1.04);
  g.add(dome);
  const rim = accMesh(ACC.capRim, mats.shoes, 0, -0.071, 0);
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  const brimG = new THREE.Group();
  brimG.position.set(0, -0.082, 0);
  brimG.rotation.x = -0.14;
  const brim = new THREE.Mesh(ACC.capBrim, mats.shoes);
  brim.position.y = -0.018;
  brimG.add(brim);
  const edge = new THREE.Mesh(ACC.capBrimEdge, mats.shoes);
  edge.position.y = -0.034;
  edge.rotation.x = -Math.PI / 2;
  brimG.add(edge);
  g.add(brimG);
  g.add(accMesh(ACC.button, mats.shoes, 0, 0.092, 0));
  return g;
}

function buildNinja(mats) {
  const g = new THREE.Group();
  const hood = accMesh(ACC.hood, mats.shirt, 0, HC, 0);
  addOutline(hood, 1.035);
  g.add(hood);
  g.add(accMesh(ACC.band, mats.shoes, 0, HC, 0));
  g.add(accMesh(ACC.plate, MAT_SHARED.steel, 0, -0.118, -0.362));
  g.add(accMesh(ACC.knot, mats.shoes, 0, -0.118, 0.345));
  for (const side of [-1, 1]) {
    const tail = accMesh(ACC.tail, mats.shoes, side * 0.035, -0.125, 0.33);
    tail.scale.x = side;
    g.add(tail);
  }
  return g;
}

function buildVisor() {
  const g = new THREE.Group();
  const band = accMesh(ACC.band, MAT_SHARED.dark, 0, HC, 0);
  g.add(band);
  g.add(accMesh(ACC.visorGlass, MAT_SHARED.visorGlass, 0, -0.255, 0));
  g.add(accMesh(ACC.visorTrim, MAT_SHARED.visor, 0, -0.15, 0));
  g.add(accMesh(ACC.visorTrim, MAT_SHARED.visor, 0, -0.36, 0));
  for (const side of [-1, 1]) {
    const pod = accMesh(ACC.earPod, MAT_SHARED.dark, side * 0.37, HC, 0.02);
    pod.rotation.z = Math.PI / 2;
    g.add(pod);
    g.add(accMesh(ACC.tip, MAT_SHARED.neon, side * 0.402, HC, 0.02));
  }
  g.add(accMesh(ACC.antennaBase, MAT_SHARED.steel, 0.2, 0.0, 0.0));
  const ant = accMesh(ACC.antenna, MAT_SHARED.steel, 0.24, 0.13, 0.0);
  ant.rotation.z = -0.3;
  g.add(ant);
  g.add(accMesh(ACC.tip, MAT_SHARED.neon, 0.28, 0.255, 0.0));
  return g;
}

// Cavaleiro: cúpula + saia com abertura frontal, aro dourado, viseira
// articulada LEVANTADA (dobradiça no eixo X na altura do centro da cabeça,
// rotação +1.05 rad leva a placa da frente para cima da testa) e pluma curva.
function buildKnight() {
  const g = new THREE.Group();
  const dome = accMesh(ACC.helmDome, MAT_SHARED.steel, 0, HC, 0);
  addOutline(dome, 1.035);
  g.add(dome);
  g.add(accMesh(ACC.helmSkirt, MAT_SHARED.steel, 0, HC, 0));
  const rim = accMesh(ACC.helmRim, MAT_SHARED.steel, 0, -0.055, 0);
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  const band = accMesh(ACC.helmRim, CROWN_GOLD_MAT, 0, -0.058, 0);
  band.rotation.x = Math.PI / 2;
  band.scale.set(1.05, 1.05, 0.55);
  band.position.y = -0.058;
  g.add(band);

  const hinge = new THREE.Group();
  hinge.position.set(0, HC, 0);
  hinge.rotation.x = 1.05;
  const plate = new THREE.Mesh(ACC.visorPlate, MAT_SHARED.steel);
  plate.position.set(0, 0.02, 0);
  hinge.add(plate);
  const lip = new THREE.Mesh(ACC.visorLip, CROWN_GOLD_MAT);
  lip.position.set(0, -0.075, -0.40);
  hinge.add(lip);
  g.add(hinge);
  for (const side of [-1, 1]) {
    g.add(accMesh(ACC.tip, CROWN_GOLD_MAT, side * 0.335, -0.09, -0.17));
  }

  g.add(accMesh(ACC.hilt, MAT_SHARED.crest, 0, 0.07, 0.06));
  g.add(accMesh(ACC.plume, MAT_SHARED.crest, 0, 0.04, 0.0));
  return g;
}

// Astronauta: bolha de vidro raio 0.43 (rosto visível), colar metálico na
// base, antena lateral e luzes neon azuis nas laterais do casco.
function buildAstro(mats) {
  const g = new THREE.Group();
  g.add(accMesh(ACC.glassBall, MAT_SHARED.glass, 0, HC, 0));
  const collar = accMesh(ACC.collar, MAT_SHARED.steel, 0, -0.55, 0);
  collar.rotation.x = Math.PI / 2;
  g.add(collar);
  for (const side of [-1, 1]) {
    g.add(accMesh(ACC.tip, MAT_SHARED.neon, side * 0.415, -0.20, 0.0));
  }
  const ant = accMesh(ACC.antenna, mats.shoes, 0.25, 0.12, -0.10);
  ant.rotation.z = -0.35;
  g.add(ant);
  g.add(accMesh(ACC.tip, mats.shoes, 0.30, 0.25, -0.10));
  return g;
}

// Dragão: chifres curvos (tubo), orelhas em cone achatado e fileira de
// escamas douradas na testa acima das sobrancelhas.
function buildHorns(mats) {
  const g = new THREE.Group();
  for (const side of [-1, 1]) {
    const horn = accMesh(ACC.horn, mats.shoes, side * 0.17, -0.02, -0.01);
    horn.scale.x = side;
    g.add(horn);
    g.add(accMesh(ACC.hornBase, mats.shoes, side * 0.17, -0.025, -0.01));
    const ear = accMesh(ACC.earFin, mats.shirt, side * 0.345, -0.03, 0.03);
    ear.rotation.z = -side * 1.0;
    ear.scale.set(0.55, 1, 1);
    g.add(ear);
  }
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.42;
    const sc = accMesh(ACC.scale, CROWN_GOLD_MAT, Math.sin(a) * 0.30, -0.098, -Math.cos(a) * 0.283);
    sc.rotation.y = a;
    sc.scale.set(1, 0.72, 0.5);
    g.add(sc);
  }
  return g;
}

// Pirata: bandana vermelha (calota 0.395 até y local -0.146) com nó e duas
// pontas caídas atrás, chapéu de aba curva (lathe raio 0.562) com copa raio
// 0.40, filete dourado e tapa-olho sólido no olho direito (+X).
function buildPirate(mats) {
  const g = new THREE.Group();
  const bandana = accMesh(ACC.bandanaDome, mats.shirt, 0, HC, 0);
  addOutline(bandana, 1.03);
  g.add(bandana);
  g.add(accMesh(ACC.knot, mats.shirt, 0, -0.13, 0.36));
  for (const side of [-1, 1]) {
    const tail = accMesh(ACC.tail, mats.shirt, side * 0.035, -0.135, 0.35);
    tail.scale.x = side;
    tail.scale.setScalar(1.15);
    g.add(tail);
  }

  const hat = new THREE.Group();
  hat.position.y = -0.085;
  const brim = new THREE.Mesh(ACC.brimPirate, MAT_SHARED.leather);
  addOutline(brim, 1.02);
  hat.add(brim);
  const crown = new THREE.Mesh(ACC.hatCrown, MAT_SHARED.leather);
  crown.position.y = -0.09;
  hat.add(crown);
  const trim = new THREE.Mesh(ACC.trim, CROWN_GOLD_MAT);
  trim.position.y = -0.125;
  trim.rotation.x = Math.PI / 2;
  hat.add(trim);
  const emblem = new THREE.Mesh(ACC.emblem, CROWN_GOLD_MAT);
  emblem.position.set(0, -0.10, -0.305);
  emblem.scale.set(1.4, 1.4, 0.5);
  hat.add(emblem);
  g.add(hat);

  const patch = accMesh(ACC.patch, MAT_SHARED.dark, 0.125, -0.26, -0.36);
  patch.rotation.x = Math.PI / 2;
  g.add(patch);
  return g;
}

// Samurai: kabuto raio 0.405 com abertura frontal de ~109°, aro metálico e
// meia-lua dourada (maedate) apoiada na testa da cúpula.
function buildSamurai() {
  const g = new THREE.Group();
  const dome = accMesh(ACC.sDome, MAT_SHARED.steel, 0, HC, 0);
  addOutline(dome, 1.035);
  g.add(dome);
  g.add(accMesh(ACC.sSkirt, MAT_SHARED.steel, 0, HC, 0));
  const rim = accMesh(ACC.sRim, MAT_SHARED.steel, 0, -0.05, 0);
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  const band = accMesh(ACC.sRim, MAT_SHARED.crest, 0, -0.052, 0);
  band.rotation.x = Math.PI / 2;
  band.scale.set(1.045, 1.045, 0.6);
  g.add(band);
  const crescent = accMesh(ACC.crescent, CROWN_GOLD_MAT, 0, 0.0, -0.265);
  crescent.rotation.z = Math.PI * 0.85;
  g.add(crescent);
  g.add(accMesh(ACC.emblem, CROWN_GOLD_MAT, 0, 0.0, -0.29));
  return g;
}

// Mago: aba curva (lathe raio 0.562) em y local -0.055, faixa dourada e cone
// curvo de 6 frustums inclinando para trás com esfera na ponta.
function buildWizard(mats) {
  const g = new THREE.Group();
  const brim = accMesh(ACC.brimWizard, mats.shirt, 0, -0.055, 0);
  addOutline(brim, 1.02);
  g.add(brim);
  const band = accMesh(ACC.wizBand, CROWN_GOLD_MAT, 0, -0.028, 0);
  band.rotation.x = Math.PI / 2;
  g.add(band);
  for (const seg of ACC.wizSegs) {
    if (seg.tip) {
      g.add(accMesh(ACC.wizTip, CROWN_GOLD_MAT, seg.pos.x, seg.pos.y + 0.02, seg.pos.z));
      continue;
    }
    const mesh = new THREE.Mesh(seg.geo, mats.shirt);
    mesh.position.copy(seg.pos);
    mesh.rotation.x = seg.rx;
    g.add(mesh);
  }
  return g;
}

// Yeti: touca de pelo raio 0.39 com tufos na borda, orelhas redondas e
// chifres de gelo curvos nas têmporas.
function buildYeti(mats) {
  const g = new THREE.Group();
  const fur = accMesh(ACC.furCap, mats.skin, 0, HC, 0);
  addOutline(fur, 1.03);
  g.add(fur);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const tuft = accMesh(ACC.tuft, mats.skin, Math.sin(a) * 0.325, -0.092 - (i % 2) * 0.02, Math.cos(a) * 0.31);
    tuft.scale.set(1, 0.85, 1);
    g.add(tuft);
  }
  for (const side of [-1, 1]) {
    const horn = accMesh(ACC.iceHorn, mats.pants, side * 0.19, -0.03, -0.01);
    horn.scale.x = side;
    g.add(horn);
    const ear = accMesh(ACC.yetiEar, mats.skin, side * 0.335, -0.08, 0.0);
    ear.scale.set(1, 1, 0.5);
    g.add(ear);
  }
  return g;
}

// Trovão: auréola dourada inclinada com 3 gemas e dois raios pendurados.
function buildHalo() {
  const g = new THREE.Group();
  const tilt = new THREE.Group();
  tilt.position.y = 0.18;
  tilt.rotation.x = -0.28;
  g.add(tilt);
  const ring = new THREE.Mesh(ACC.haloRing, CROWN_GOLD_MAT);
  ring.rotation.x = Math.PI / 2;
  tilt.add(ring);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const gem = new THREE.Mesh(ACC.gem, CROWN_GOLD_MAT);
    gem.position.set(Math.cos(a) * 0.26, 0, Math.sin(a) * 0.26);
    tilt.add(gem);
  }
  for (const side of [-1, 1]) {
    const bolt = accMesh(ACC.bolt, MAT_SHARED.spark, side * 0.26, 0.18, 0.0);
    bolt.scale.x = side;
    g.add(bolt);
  }
  return g;
}

// ───────────────────────────── Acessórios de costas ─────────────────────────────
// Todos pendurados no grupo `upper` (coordenadas world do bean).

// Katana embainhada nas costas: bainha curva (tubo) com tsuba dourada e cabo
// envolto em vermelho, inclinada 0.5 rad.
function buildKatana() {
  const g = new THREE.Group();
  g.position.set(0.10, 0.78, 0.36);
  g.rotation.z = 0.5;
  const saya = new THREE.Mesh(ACC.saya, MAT_SHARED.dark);
  g.add(saya);
  g.add(accMesh(ACC.pommel, CROWN_GOLD_MAT, 0.005, -0.555, 0.0));
  const tsuba = accMesh(ACC.tsuba, CROWN_GOLD_MAT, 0.132, 0.415, 0.05);
  tsuba.rotation.z = -0.12;
  g.add(tsuba);
  const tsuka = accMesh(ACC.tsuka, MAT_SHARED.crest, 0.148, 0.565, 0.056);
  tsuka.rotation.z = -0.12;
  g.add(tsuka);
  g.add(accMesh(ACC.pommel, CROWN_GOLD_MAT, 0.163, 0.69, 0.06));
  return g;
}

// Jetpack: mochila + dois propulsores em cápsula com bocal cônico, luzes
// neon azuis e esferas de brilho na saída. Posição y/z ajustada no
// applyBeanSkin (0.52 no astronauta, 0.78 nas demais).
function buildJetpack() {
  const g = new THREE.Group();
  g.position.set(0, 0.78, 0.38);
  const pack = new THREE.Mesh(ACC.pack, MAT_SHARED.dark);
  addOutline(pack, 1.05);
  g.add(pack);
  for (const side of [-1, 1]) {
    const tank = accMesh(ACC.tank, MAT_SHARED.steel, side * 0.185, 0.01, 0.04);
    g.add(tank);
    const nozzle = accMesh(ACC.nozzle, MAT_SHARED.dark, side * 0.185, -0.20, 0.04);
    nozzle.rotation.x = Math.PI;
    g.add(nozzle);
    g.add(accMesh(ACC.jetGlow, MAT_SHARED.neon, side * 0.185, -0.285, 0.04));
    g.add(accMesh(ACC.tip, MAT_SHARED.neon, side * 0.07, 0.11, 0.065));
  }
  return g;
}

// Escudo redondo nas costas, inclinado para fora.
function buildShield(mats) {
  const g = new THREE.Group();
  g.position.set(-0.28, 0.82, 0.25);
  g.rotation.y = 0.4;
  const face = accMesh(ACC.shieldFace, mats.shirt, 0, 0, 0);
  face.rotation.x = Math.PI / 2;
  addOutline(face, 1.03);
  g.add(face);
  g.add(accMesh(ACC.shieldRim, MAT_SHARED.steel, 0, 0, 0.035));
  g.add(accMesh(ACC.shieldBoss, MAT_SHARED.steel, 0, 0, 0.065));
  g.add(accMesh(ACC.pommel, CROWN_GOLD_MAT, 0, 0, 0.115));
  return g;
}

// Asas: 4 penas arredondadas (cápsulas achatadas em Z) por lado, em leque.
function buildWings(mats) {
  const g = new THREE.Group();
  for (const side of [-1, 1]) {
    const wing = new THREE.Group();
    wing.position.set(side * 0.16, 0.88, 0.33);
    wing.add(accMesh(ACC.wingJoint, MAT_SHARED.dark, 0, 0, 0));
    const lens = [1.0, 1.22, 1.34, 1.1];
    for (let i = 0; i < 4; i++) {
      const a = 0.32 + i * 0.36;
      const feather = accMesh(ACC.feather, mats.shoes, 0, 0, 0);
      feather.scale.set(1, lens[i], 0.45);
      const half = 0.25 * lens[i];
      feather.position.set(side * Math.sin(a) * half, Math.cos(a) * half, 0.02 + i * 0.02);
      feather.rotation.z = -side * a;
      wing.add(feather);
    }
    g.add(wing);
  }
  return g;
}

// Capa curva presa nos ombros: cilindro parcial aberto (raio topo 0.30 em
// y 1.035, base 0.60 em y 0.085) + gola dourada em tubo sobre os ombros.
function buildCape(mats) {
  const g = new THREE.Group();
  const cloth = new THREE.Mesh(ACC.cape, mats.cape);
  cloth.position.set(0, 0.56, 0.05);
  g.add(cloth);
  const collar = new THREE.Mesh(ACC.capeCollar, CROWN_GOLD_MAT);
  g.add(collar);
  return g;
}

// Blob shadow: gradiente radial desenhado em canvas, sem asset externo.
function createBlobTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 3, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.92)');
  grad.addColorStop(0.52, 'rgba(0, 0, 0, 0.5)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const BLOB_TEX = createBlobTexture();
const STAR_MAT = new THREE.MeshBasicMaterial({
  color: new THREE.Color(0xffd166).multiplyScalar(1.05)
});

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// ───────────────────────────── Bean ─────────────────────────────
export function createBean(color, isPlayer = false) {
  const group = new THREE.Group();

  // Materiais tingidos por skin (um conjunto por bean). Toon com emissive
  // baixo (0.025..0.07): o contorno escuro + gradiente de 3 tons dá o look
  // cartunizado; o emissivo só segura a cor na sombra — acima disso ele somava
  // à luz e a cor chapada lavava para branco.
  const boost = isPlayer ? 1.15 : 1;
  const skinMat = toonMat(color, 0.06 * boost);
  const shirtMat = toonMat(color, 0.045 * boost);
  const pantsMat = toonMat(color, 0.025 * boost);
  const shoesMat = toonMat(color, 0.06 * boost);
  const gloveMat = toonMat(color, 0.05 * boost);
  const capeMat = toonMat(color, 0.03 * boost, { side: THREE.DoubleSide });
  const irisMat = toonMat(0x2ee6ff, 0.35);
  const mats = {
    skin: skinMat, shirt: shirtMat, pants: pantsMat, shoes: shoesMat, glove: gloveMat, cape: capeMat
  };

  // Parte de cima junta: tronco, quadril, cabeça, olhos, chapéu e costas.
  const upper = new THREE.Group();
  group.add(upper);

  // Tronco em pera. main.js reposiciona body.position.y = 0.7 em placeCharacter.
  const body = new THREE.Mesh(GEO2.torso, shirtMat);
  body.position.y = 0.7;
  body.castShadow = isPlayer;
  addOutline(body, 1.028);
  upper.add(body);

  // Shorts (mesma silhueta + folga) com bainha toro e faixa neon do dash.
  const hips = new THREE.Group();
  hips.position.y = 0.7;
  const shorts = new THREE.Mesh(GEO2.shorts, pantsMat);
  addOutline(shorts, 1.022);
  hips.add(shorts);
  const hem = new THREE.Mesh(GEO2.hem, pantsMat);
  hem.position.y = -0.02;
  hem.rotation.x = Math.PI / 2;
  hips.add(hem);
  upper.add(hips);

  // Faixa do dash é Basic (não recebe luz): o multiplicador passa de 1 só para
  // compensar o tone map. 1.05 mantém a cor viva sem cruzar o limiar do bloom.
  const beltReadyColor = new THREE.Color(color).multiplyScalar(1.05);
  const beltCooldownColor = beltReadyColor.clone().multiplyScalar(0.4);
  const beltMat = new THREE.MeshBasicMaterial({ color: beltReadyColor.clone() });
  const belt = new THREE.Mesh(GEO2.belt, beltMat);
  belt.position.y = 0.75;
  belt.rotation.x = Math.PI / 2;
  upper.add(belt);

  // Cabeça larga: esfera 0.335 * (1.08, 0.96, 1.02).
  const head = new THREE.Mesh(GEO2.head, skinMat);
  head.position.y = 1.04;
  head.scale.set(...HEAD_SCALE);
  head.castShadow = isPlayer;
  addOutline(head, 1.035);
  upper.add(head);

  // Olhos grandes: globo branco achatado em Z, íris colorida (tom da skin) com
  // ~70% do globo, pupila escura grande e dois brilhos. As camadas avançam em
  // Z o bastante para ficar à frente da curvatura do globo (a esfera branca
  // apexa em z ≈ -0.3426): íris -0.359, pupila -0.363, brilhos -0.384..-0.386.
  const eyes = new THREE.Group();
  for (const side of [-1, 1]) {
    const ex = side * 0.125;
    const ey = 1.08;
    const white = accMesh(GEO.eye, MAT_SHARED.eyeWhite, ex, ey, -0.298);
    white.scale.set(1.36, 1.48, 0.62);
    eyes.add(white);
    const iris = accMesh(GEO.iris, irisMat, ex, ey - 0.004, -0.334);
    iris.scale.set(1.28, 1.28, 0.62);
    eyes.add(iris);
    const pupil = accMesh(GEO.pupil, MAT_SHARED.eyeDark, ex, ey - 0.006, -0.352);
    pupil.scale.set(1.25, 1.25, 0.5);
    eyes.add(pupil);
    eyes.add(accMesh(GEO.glint, MAT_SHARED.glint, ex + 0.022, ey + 0.028, -0.366));
    eyes.add(accMesh(GEO.glint2, MAT_SHARED.glint2, ex - 0.022, ey - 0.03, -0.364));
    const brow = accMesh(GEO2.brow, MAT_SHARED.brow, side * 0.13, 1.242, -0.268);
    brow.rotation.z = -side * 0.26;
    brow.rotation.x = -0.34;
    eyes.add(brow);
  }
  upper.add(eyes);

  // Boca (arco de sorriso) e bochechas rosadas.
  const mouth = accMesh(GEO2.mouth, MAT_SHARED.brow, 0, 0.952, -0.327);
  mouth.rotation.z = Math.PI * 1.125;
  upper.add(mouth);
  for (const side of [-1, 1]) {
    const cheek = accMesh(GEO2.cheek, MAT_SHARED.blush, side * 0.215, 0.975, -0.272);
    cheek.rotation.y = side * 0.5;
    cheek.scale.set(1.25, 0.85, 0.42);
    upper.add(cheek);
  }

  // Braços: manga, punho branco e luva arredondada (cápsula deitada em Z).
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  for (const [arm, side] of [[armL, -1], [armR, 1]]) {
    arm.position.set(side * 0.315, 0.92, 0);
    arm.rotation.z = side * 0.16;
    const sleeve = accMesh(GEO2.arm, shirtMat, 0, -0.14, 0);
    sleeve.castShadow = isPlayer;
    addOutline(sleeve, 1.06);
    arm.add(sleeve);
    const cuff = accMesh(GEO2.cuff, MAT_SHARED.sole, 0, -0.305, 0);
    cuff.rotation.x = Math.PI / 2;
    arm.add(cuff);
    const glove = accMesh(GEO2.glove, gloveMat, 0, -0.385, -0.02);
    glove.scale.set(1.12, 1, 1);
    glove.castShadow = isPlayer;
    addOutline(glove, 1.06);
    arm.add(glove);
    group.add(arm);
  }

  // Pernas: calça + tênis arredondado (cápsula deitada) com solado branco.
  const legL = new THREE.Group();
  const legR = new THREE.Group();
  for (const [leg, side] of [[legL, -1], [legR, 1]]) {
    leg.position.set(side * 0.155, 0.32, 0);
    const pant = accMesh(GEO2.leg, pantsMat, 0, -0.11, 0);
    pant.castShadow = isPlayer;
    addOutline(pant, 1.05);
    leg.add(pant);
    const shoe = accMesh(GEO2.shoe, shoesMat, 0, -0.235, -0.075);
    shoe.scale.set(1.12, 0.95, 1);
    addOutline(shoe, 1.045);
    leg.add(shoe);
    const sole = accMesh(GEO2.sole, MAT_SHARED.sole, 0, -0.292, -0.075);
    sole.scale.set(1.16, 0.34, 1.02);
    leg.add(sole);
    group.add(leg);
  }

  // Estrelinhas de atordoamento (visíveis só durante o stun).
  const stars = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const star = new THREE.Mesh(GEO2.star, STAR_MAT);
    const a = (i / 3) * Math.PI * 2;
    star.position.set(Math.cos(a) * 0.23, 0, Math.sin(a) * 0.23);
    stars.add(star);
  }
  stars.position.y = 1.52;
  stars.visible = false;
  group.add(stars);

  // Chapéus e acessórios de costas: montados uma vez por bean e alternados
  // via .visible no applyBeanSkin. hatGroup no topo da cabeça (y 1.34).
  const hatGroup = new THREE.Group();
  hatGroup.position.y = 1.34;
  const hats = {
    cap: buildCap(mats),
    ninja: buildNinja(mats),
    visor: buildVisor(),
    knight: buildKnight(),
    astro: buildAstro(mats),
    horns: buildHorns(mats),
    crown: buildCrownMesh(),
    pirate: buildPirate(mats),
    samurai: buildSamurai(),
    wizard: buildWizard(mats),
    yeti: buildYeti(mats),
    halo: buildHalo()
  };
  for (const hat of Object.values(hats)) {
    hat.visible = false;
    hatGroup.add(hat);
  }
  upper.add(hatGroup);

  const backs = {
    katana: buildKatana(),
    jetpack: buildJetpack(),
    shield: buildShield(mats),
    wings: buildWings(mats),
    cape: buildCape(mats)
  };
  for (const back of Object.values(backs)) {
    back.visible = false;
    upper.add(back);
  }

  // Sombra blob separada do grupo (fica no chão).
  const shadowMat = new THREE.MeshBasicMaterial({
    map: BLOB_TEX,
    color: 0x000000,
    transparent: true,
    opacity: 0.6,
    depthWrite: false
  });
  const shadow = new THREE.Mesh(GEO.shadow, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  shadow.renderOrder = 2;

  // Anel fino de "dash pronto" nos pés do jogador local.
  let dashRing = null;
  let dashRingMat = null;
  if (isPlayer) {
    dashRingMat = new THREE.MeshBasicMaterial({
      color: 0x2ee6ff,
      transparent: true,
      opacity: 0.7,
      depthWrite: false
    });
    dashRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.024, 8, 40), dashRingMat);
    dashRing.rotation.x = -Math.PI / 2;
    dashRing.position.y = 0.03;
    dashRing.renderOrder = 3;
    dashRing.visible = false;
  }

  const bean = {
    group,
    upper,
    body,
    head,
    skinMat,
    shirtMat,
    pantsMat,
    shoesMat,
    gloveMat,
    capeMat,
    irisMat,
    bodyMat: shirtMat,
    beltMat,
    beltReadyColor,
    beltCooldownColor,
    beltReady: true,
    armL,
    armR,
    legL,
    legR,
    eyes,
    stars,
    hatGroup,
    hats,
    backs,
    crownMesh: hats.crown,
    shadow,
    shadowMat,
    dashRing,
    dashRingMat,
    phase: Math.random() * Math.PI * 2,
    isPlayer,
    skinId: null,
    wasGrounded: true,
    landTimer: 0
  };

  updateBean(bean, 0, { speed: 0, grounded: true, vy: 0, dashing: false, alive: true, t: 0 });
  return bean;
}

export function updateBean(bean, dt, opts) {
  const { speed = 0, grounded = true, vy = 0, dashing = false, stunned = false, alive = true, dashReady = true, celebrating = false, t = 0 } = opts;
  const run = Math.min(1, speed / 7.6);

  // Faixa do peitoral: acesa quando o dash está pronto, apagada durante o
  // cooldown ou depois de gastar o dash aéreo. Também vale para o corpo morto.
  bean.beltReady = dashReady && alive;
  bean.beltMat.color.copy(bean.beltReady ? bean.beltReadyColor : bean.beltCooldownColor);

  // Anel de dash pronto: pulso suave em ciano nos pés; invisível no cooldown.
  if (bean.dashRing) {
    const ringOn = dashReady && alive;
    bean.dashRing.visible = ringOn;
    if (ringOn) {
      const ringPulse = Math.sin(t * 6 + bean.phase);
      bean.dashRing.scale.setScalar(1 + ringPulse * 0.07);
      bean.dashRingMat.opacity = 0.55 + ringPulse * 0.22;
    }
  }

  bean.stars.visible = alive && stunned;
  if (bean.stars.visible) {
    bean.stars.rotation.y += dt * 10;
    bean.stars.position.y = 1.52 + Math.sin(t * 14) * 0.04;
  }

  // Emoji rápido: entrada com pop, flutuação leve e fade-out nos últimos
  // 0,5 s dos 2,2 s de vida — sempre acima da tag de nome (y 2,45 > 1,95).
  if (bean.emoteSprite && bean.emoteSprite.visible) {
    const age = t - (bean.emoteStart || 0);
    if (age >= 2.2 || age < 0) {
      bean.emoteSprite.visible = false;
    } else {
      const pop =
        age < 0.18 ? 0.55 + (age / 0.18) * 0.55 : 1.1 - Math.min(0.1, (age - 0.18) * 0.55);
      bean.emoteSprite.scale.set(1.15 * pop, 0.575 * pop, 1);
      bean.emoteSprite.position.y = 2.45 + Math.sin(age * 6) * 0.03;
      bean.emoteSprite.material.opacity = age > 1.7 ? Math.max(0, (2.2 - age) / 0.5) : 1;
    }
  }

  // Coroa: giro suave e flutuação leve enquanto a skin com hat estiver ativa.
  if (bean.crownMesh.visible) {
    bean.hatGroup.rotation.y += dt * 0.9;
    bean.hatGroup.position.y = 1.34 + Math.sin(t * 3.5) * 0.025;
  }

  // Squash & Stretch: estica ao subir rápido no pulo, achata ao aterrissar
  // e volta elástico em 0,18s. Só no grupo upper (pés ficam plantados).
  if (grounded && !bean.wasGrounded) bean.landTimer = 0.18;
  bean.wasGrounded = grounded;
  let squashX = 1;
  let squashY = 1;
  if (alive && !grounded && vy > 2) {
    squashX = 0.86;
    squashY = 1.22;
  } else if (alive && bean.landTimer > 0) {
    bean.landTimer = Math.max(0, bean.landTimer - dt);
    const lk = bean.landTimer / 0.18;
    squashX = 1 + 0.24 * lk;
    squashY = 1 - 0.24 * lk;
  }
  const squashK = 1 - Math.exp(-16 * dt);
  bean.upper.scale.x = lerp(bean.upper.scale.x, squashX, squashK);
  bean.upper.scale.y = lerp(bean.upper.scale.y, squashY, squashK);
  bean.upper.scale.z = bean.upper.scale.x;

  if (!alive) {
    const k = 1 - Math.exp(-6 * dt);
    bean.upper.rotation.x = lerp(bean.upper.rotation.x, 1.15, k);
    bean.armL.rotation.x = lerp(bean.armL.rotation.x, -2.5, k);
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, -2.5, k);
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, 0.55, k);
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, -0.55, k);
    bean.upper.position.y = lerp(bean.upper.position.y, 0, k);
    bean.upper.position.z = lerp(bean.upper.position.z, 0, k);
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, 0.4, k);
    return;
  }

  bean.phase += dt * (2.4 + speed * 1.35);
  const s = Math.sin(bean.phase);
  const k = 1 - Math.exp(-14 * dt);

  // Comemoração do pódio: pulinhos ritmados no grupo inteiro, braços
  // alternando em V e giro lento em Y.
  if (celebrating) {
    const beat = t * 6.6;
    const hop = Math.abs(Math.sin(beat));
    const alt = Math.sin(t * 5.2);
    const liftL = 0.5 + 0.5 * alt;
    const liftR = 1 - liftL;
    const kc = 1 - Math.exp(-16 * dt);

    bean.group.position.y += hop * 0.3;
    bean.group.rotation.y += dt * 0.85;

    bean.armL.rotation.x = lerp(bean.armL.rotation.x, -0.85 - liftL * 1.95, kc);
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, -0.85 - liftR * 1.95, kc);
    bean.armL.rotation.z = lerp(bean.armL.rotation.z, -(0.16 + liftL * 0.5), kc);
    bean.armR.rotation.z = lerp(bean.armR.rotation.z, 0.16 + liftR * 0.5, kc);
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, Math.sin(beat) * 0.26, kc);
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, -Math.sin(beat) * 0.26, kc);
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, -0.05, kc);

    const stretch = 1 + (hop - 0.5) * 0.1;
    const squeeze = 1 - (hop - 0.5) * 0.055;
    bean.upper.scale.x = lerp(bean.upper.scale.x, squeeze, kc);
    bean.upper.scale.y = lerp(bean.upper.scale.y, stretch, kc);
    bean.upper.scale.z = bean.upper.scale.x;
    bean.upper.rotation.x = lerp(bean.upper.rotation.x, -0.06 + Math.sin(t * 3.3) * 0.05, kc);
    bean.upper.position.y = lerp(bean.upper.position.y, 0, kc);
    bean.upper.position.z = lerp(bean.upper.position.z, 0, kc);
    bean.landTimer = 0;
    bean.wasGrounded = true;
    return;
  }

  let bodyTilt = 0;
  let bodyY = Math.sin(t * 2.1 + bean.phase * 0.5) * 0.012;
  let bodyZ = 0;

  if (stunned) {
    bodyTilt = 0.42 + Math.sin(t * 20) * 0.18;
    bean.armL.rotation.x = lerp(bean.armL.rotation.x, -2.4, k);
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, -2.4, k);
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, -0.5, k);
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, 0.5, k);
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, 0.15, k);
  } else if (dashing) {
    // Mergulho de barriga (belly dive) rente ao chão.
    bodyTilt = -1.38;
    bean.armL.rotation.x = lerp(bean.armL.rotation.x, -1.55, k);
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, -1.55, k);
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, 0.95, k);
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, 0.8, k);
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, -0.2, k);
    bodyY = -0.34;
    bodyZ = -0.3;
  } else if (!grounded) {
    const rise = Math.max(-1, Math.min(1, vy / 11));
    bodyTilt = -0.12;
    bean.armL.rotation.x = lerp(bean.armL.rotation.x, 2.15 + rise * 0.2, k);
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, 2.15 + rise * 0.2, k);
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, -0.62 - rise * 0.18, k);
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, 0.38 + rise * 0.18, k);
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, -0.1, k);
  } else {
    const stride = 0.95 * run;
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, s * stride, 1 - Math.exp(-18 * dt));
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, -s * stride, 1 - Math.exp(-18 * dt));
    bean.armL.rotation.x = lerp(bean.armL.rotation.x, -s * stride * 0.85, 1 - Math.exp(-18 * dt));
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, s * stride * 0.85, 1 - Math.exp(-18 * dt));
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, 0, k);
    bodyTilt = -run * 0.12;
    bodyY += Math.abs(s) * 0.035 * run;
  }

  bean.upper.rotation.x = lerp(bean.upper.rotation.x, bodyTilt, k);
  bean.upper.position.y = lerp(bean.upper.position.y, bodyY, 1 - Math.exp(-18 * dt));
  bean.upper.position.z = lerp(bean.upper.position.z, bodyZ, 1 - Math.exp(-14 * dt));
  bean.eyes.rotation.x = bean.upper.rotation.x * 0.7;
}

// Cor do rosto: puxa a cor da pele para um mínimo de luminância linear só no
// material da cabeça (skins muito escuras ficavam ilegíveis contra o cenário).
const _faceColor = new THREE.Color();
const _FACE_MIN_LUM = 0.14;
const _FACE_LIFT_TARGET = new THREE.Color(0x8a86b0);
function readableFaceColor(hex, out) {
  out.setHex(hex);
  const lum = 0.2126 * out.r + 0.7152 * out.g + 0.0722 * out.b;
  if (lum < _FACE_MIN_LUM) {
    out.lerp(_FACE_LIFT_TARGET, (_FACE_MIN_LUM - lum) / _FACE_MIN_LUM);
  }
  return out;
}

export function applyBeanSkin(bean, skin) {
  if (!bean || !skin) return;
  bean.skinId = skin.id || null;
  const boost = bean.isPlayer ? 1.15 : 1;

  readableFaceColor(skin.body, _faceColor);
  bean.skinMat.color.copy(_faceColor);
  bean.skinMat.emissive.copy(_faceColor).multiplyScalar(0.06 * boost);
  bean.shirtMat.color.setHex(skin.shirt);
  bean.shirtMat.emissive.setHex(skin.shirt).multiplyScalar(0.045 * boost);
  bean.pantsMat.color.setHex(skin.pants);
  bean.pantsMat.emissive.setHex(skin.pants).multiplyScalar(0.025 * boost);
  bean.capeMat.color.setHex(skin.pants);
  bean.capeMat.emissive.setHex(skin.pants).multiplyScalar(0.03 * boost);
  bean.shoesMat.color.setHex(skin.shoes);
  bean.shoesMat.emissive.setHex(skin.shoes).multiplyScalar(0.06 * boost);
  bean.gloveMat.color.setHex(skin.shoes);
  bean.gloveMat.emissive.setHex(skin.shoes).multiplyScalar(0.05 * boost);

  // Mesmos fatores de createBean: pronto 1.05, recarga 0.4×.
  const beltColor = skin.trail ?? skin.shoes;
  bean.beltReadyColor.setHex(beltColor).multiplyScalar(1.05);
  bean.beltCooldownColor.setHex(beltColor).multiplyScalar(1.05 * 0.4);
  bean.beltMat.color.copy(bean.beltReady ? bean.beltReadyColor : bean.beltCooldownColor);
  // Íris no tom do rastro da skin; emissivo 0.35 dá brilho sem encostar no bloom.
  bean.irisMat.color.setHex(beltColor);
  bean.irisMat.emissive.setHex(beltColor).multiplyScalar(0.35);

  for (const [key, hat] of Object.entries(bean.hats)) {
    hat.visible = skin.hat === key;
  }
  for (const [key, back] of Object.entries(bean.backs)) {
    back.visible = skin.back === key;
  }

  // A bolha do astronauta (raio 0.43 centrada em y 1.04) cobre o alto das
  // costas; no astronauta o jetpack desce para a lombar, nas demais fica no
  // meio das costas.
  const jetpack = bean.backs.jetpack;
  if (jetpack) {
    if (skin.hat === 'astro') jetpack.position.set(0, 0.52, 0.38);
    else jetpack.position.set(0, 0.78, 0.38);
  }
}

// Retratos 3D das skins para os cards da Customização. Renderer com
// WebGLRenderTarget transparente; readback passa por ACES + sRGB no JS.
const _thumbAces = (x) => {
  const v = Math.max(0, x);
  return Math.min(1, (v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14));
};
const _thumbSrgb = (x) => (x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);

// Câmera dos retratos: frontal, levemente elevada e deslocada para mostrar o
// flanco. A 5.1 m com FOV vertical 32° o campo cobre y 1.03 ± 1.46
// (≈ -0.43..2.49) e ±1.17 em x: contém a ponta do chapéu do mago (~2.1),
// os pés (0) e a envergadura das asas (~±0.76) com margem.
export function createThumbCamera(aspect) {
  const cam = new THREE.PerspectiveCamera(32, aspect, 0.1, 30);
  cam.position.set(0.38, 1.34, -5.05);
  cam.lookAt(0, 1.03, 0);
  cam.updateMatrixWorld(true);
  cam.updateProjectionMatrix();
  return cam;
}

export function renderSkinThumbnails(renderer, skins) {
  const out = {};
  if (!renderer || !Array.isArray(skins) || skins.length === 0) return out;

  const W = 256;
  const H = 320;
  const thumbScene = new THREE.Scene();
  const THUMB_YAW = 0.14;
  const thumbCam = createThumbCamera(W / H);

  // Luz de estúdio: frontal quente, preenchimento ciano e contra-luz dourada.
  // Calibrada para o readback linear (RT 8 bits sem tone map): antes a soma
  // dava ~1.9 em branco e cortava em 1.0; agora o topo branco fica em ~0.7,
  // com o key mais alto (menos frontal) e preenchimento/rim contidos.
  const hemi = new THREE.HemisphereLight(0xffffff, 0x27324d, 0.95);
  const key = new THREE.DirectionalLight(0xfff4e6, 1.75);
  key.position.set(2.2, 4.8, -3.8);
  const fill = new THREE.DirectionalLight(0x8fd8ff, 0.65);
  fill.position.set(-3.6, 2.0, -2.4);
  const rim = new THREE.DirectionalLight(0xffd166, 1.0);
  rim.position.set(-1.4, 3.2, 4.2);
  thumbScene.add(hemi, key, fill, rim);

  const bean = createBean(0xffffff, false);
  bean.shadow.visible = false;
  if (bean.dashRing) bean.dashRing.visible = false;
  bean.stars.visible = false;
  bean.group.position.set(0, 0, 0);
  bean.group.rotation.y = THUMB_YAW;
  thumbScene.add(bean.group);

  let rt = null;
  const pixels = new Uint8Array(W * H * 4);
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');
  const img = ctx ? ctx.createImageData(W, H) : null;

  const prevTarget = renderer.getRenderTarget();
  const prevColor = renderer.getClearColor(new THREE.Color());
  const prevAlpha = renderer.getClearAlpha();

  try {
    rt = new THREE.WebGLRenderTarget(W, H, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthBuffer: true,
      stencilBuffer: false,
      generateMipmaps: false,
      samples: renderer.capabilities && renderer.capabilities.isWebGL2 ? 4 : 0
    });
    renderer.setClearColor(0x000000, 0);

    for (const skin of skins) {
      applyBeanSkin(bean, skin);
      bean.upper.position.set(0, 0, 0);
      bean.upper.rotation.set(0, 0, 0);
      bean.upper.scale.set(1, 1, 1);
      bean.armL.rotation.set(0, 0, -0.16);
      bean.armR.rotation.set(0, 0, 0.16);
      bean.legL.rotation.set(0, 0, 0);
      bean.legR.rotation.set(0, 0, 0);
      bean.eyes.rotation.x = 0;
      bean.hatGroup.rotation.y = 0;
      bean.hatGroup.position.y = 1.34;
      bean.group.position.set(0, 0, 0);
      bean.group.rotation.set(0, THUMB_YAW, 0);

      renderer.setRenderTarget(rt);
      renderer.clear();
      renderer.render(thumbScene, thumbCam);
      renderer.readRenderTargetPixels(rt, 0, 0, W, H, pixels);

      if (ctx && img) {
        const data = img.data;
        for (let y = 0; y < H; y++) {
          const srcRow = (H - 1 - y) * W * 4;
          const dstRow = y * W * 4;
          for (let x = 0; x < W; x++) {
            const si = srcRow + x * 4;
            const di = dstRow + x * 4;
            const a = pixels[si + 3];
            if (a === 0) {
              data[di] = data[di + 1] = data[di + 2] = data[di + 3] = 0;
              continue;
            }
            // Ganho 1.0 (era 1.2): com as luzes do estúdio calibradas, o ×1.2
            // empurrava o branco do urso/astronauta para o ombro da ACES e
            // lavava o cinza do capacete do cavaleiro.
            data[di] = Math.round(_thumbSrgb(_thumbAces((pixels[si] / 255) * 1.0)) * 255);
            data[di + 1] = Math.round(_thumbSrgb(_thumbAces((pixels[si + 1] / 255) * 1.0)) * 255);
            data[di + 2] = Math.round(_thumbSrgb(_thumbAces((pixels[si + 2] / 255) * 1.0)) * 255);
            data[di + 3] = a;
          }
        }
        ctx.putImageData(img, 0, 0);
        out[skin.id] = cv.toDataURL('image/png');
      }
    }
  } catch {
    /* sem WebGL para o target: o card cai no fundo de raridade sem retrato */
  } finally {
    renderer.setRenderTarget(prevTarget);
    renderer.setClearColor(prevColor, prevAlpha);
    if (rt) rt.dispose();
    thumbScene.remove(bean.group);
    for (const mat of [
      bean.skinMat, bean.shirtMat, bean.pantsMat, bean.shoesMat,
      bean.gloveMat, bean.capeMat, bean.irisMat, bean.beltMat, bean.shadowMat
    ]) {
      if (mat) mat.dispose();
    }
  }
  return out;
}

export function showBeanEmote(bean, emoji, now = 0) {
  if (!bean || !emoji) return;
  if (!bean.emoteSprite) {
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 160;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(1.15, 0.575, 1);
    sprite.renderOrder = 25;
    sprite.visible = false;
    bean.group.add(sprite);
    bean.emoteSprite = sprite;
    bean.emoteCanvas = canvas;
    bean.emoteTex = tex;
  }
  const ctx = bean.emoteCanvas.getContext('2d');
  const Wc = 320;
  const Hc = 160;
  const r = 44;
  ctx.clearRect(0, 0, Wc, Hc);
  ctx.beginPath();
  ctx.moveTo(10 + r, 10);
  ctx.lineTo(Wc - 10 - r, 10);
  ctx.arcTo(Wc - 10, 10, Wc - 10, 10 + r, r);
  ctx.lineTo(Wc - 10, Hc - 10 - r);
  ctx.arcTo(Wc - 10, Hc - 10, Wc - 10 - r, Hc - 10, r);
  ctx.lineTo(10 + r, Hc - 10);
  ctx.arcTo(10, Hc - 10, 10, Hc - 10 - r, r);
  ctx.lineTo(10, 10 + r);
  ctx.arcTo(10, 10, 10 + r, 10, r);
  ctx.closePath();
  ctx.fillStyle = 'rgba(6, 14, 24, 0.88)';
  ctx.fill();
  ctx.strokeStyle = '#2ee6ff';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.font = '92px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, Wc / 2, Hc / 2 + 4);
  bean.emoteTex.needsUpdate = true;
  bean.emoteSprite.visible = true;
  bean.emoteSprite.material.opacity = 1;
  bean.emoteStart = now;
}

export function syncShadow(bean, height) {
  const s = Math.max(0.35, 1 - height * 0.11);
  bean.shadow.scale.setScalar(s);
  bean.shadowMat.opacity = 0.6 * Math.max(0.12, 1 - height * 0.13);
}

// Etiqueta de jogador humano no multiplayer (HOST, P2, P3...): sprite com o
// texto desenhado em canvas, pílula escura com borda neon.
export function createNameTag(text, variant = 'human') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext('2d');

  if (variant === 'bot') {
    ctx.font = '700 42px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 9;
    ctx.strokeStyle = 'rgba(8, 12, 22, 0.9)';
    ctx.strokeText(text, 128, 38);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(text, 128, 38);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(1.05, 0.28, 1);
    sprite.renderOrder = 20;
    sprite.position.y = 1.9;
    return sprite;
  }

  const r = 30;
  ctx.beginPath();
  ctx.moveTo(10 + r, 8);
  ctx.lineTo(246 - r, 8);
  ctx.arcTo(246, 8, 246, 8 + r, r);
  ctx.lineTo(246, 64 - r);
  ctx.arcTo(246, 64, 246 - r, 64, r);
  ctx.lineTo(10 + r, 64);
  ctx.arcTo(10, 64, 10, 64 - r, r);
  ctx.lineTo(10, 8 + r);
  ctx.arcTo(10, 8, 10 + r, 8, r);
  ctx.closePath();
  ctx.fillStyle = 'rgba(4, 12, 20, 0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(46, 230, 255, 0.9)';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#dffbff';
  ctx.font = '700 40px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(text || ''), 128, 38);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.5, 0.42, 1);
  sprite.renderOrder = 20;
  sprite.position.y = 1.95;
  return sprite;
}
