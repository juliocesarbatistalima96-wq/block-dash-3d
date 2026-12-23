// Personagem "bean" estilizado: corpo cápsula, olhos, braços e pernas animados.
// O grupo é posicionado nos pés (y = 0 no chão). Frente local = -Z.

import * as THREE from 'three';

const GEO = {
  body: new THREE.CapsuleGeometry(0.34, 0.46, 6, 14),
  arm: new THREE.CapsuleGeometry(0.09, 0.2, 4, 8),
  leg: new THREE.CapsuleGeometry(0.1, 0.12, 4, 8),
  eye: new THREE.SphereGeometry(0.072, 12, 10),
  glint: new THREE.SphereGeometry(0.024, 8, 6),
  shadow: new THREE.CircleGeometry(0.58, 32)
};

// Peças do visual modular (todas compartilhadas entre os 16 personagens):
// cabeça, tronco, quadril, luvas, tênis e sobrancelhas. A hitbox física do
// personagem NÃO muda — quem manda no tamanho é o PHYS em constants.js.
const GEO2 = {
  head: new THREE.SphereGeometry(0.335, 20, 16),
  torso: new THREE.CapsuleGeometry(0.355, 0.3, 6, 16),
  hips: new THREE.CylinderGeometry(0.335, 0.3, 0.26, 16),
  glove: new THREE.SphereGeometry(0.115, 12, 10),
  shoe: new THREE.BoxGeometry(0.19, 0.11, 0.32),
  brow: new THREE.BoxGeometry(0.17, 0.04, 0.035)
};

const MAT_SHARED = {
  // Aço sem envMap no cenário: metalness alta com roughness baixa devolvia
  // quase preto (elmos do cavaleiro e do samurai ilegíveis). Metal mais fosco
  // + emissive frio mantém o aço claro sob a luz noturna e no thumbnail.
  steel: new THREE.MeshStandardMaterial({
    color: 0xd2dbe6, metalness: 0.32, roughness: 0.42,
    emissive: 0x263449, emissiveIntensity: 0.55
  }),
  dark: new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: 0.6, metalness: 0.2 }),
  // Couro do chapéu pirata: o preto da calça (0x1e293b) colava no fundo e
  // apagava a copa/aba; marrom com emissive quente dá silhueta ao chapéu.
  leather: new THREE.MeshStandardMaterial({
    color: 0x7a4632, metalness: 0.08, roughness: 0.55,
    emissive: 0x2a130c, emissiveIntensity: 0.55
  }),
  crest: new THREE.MeshStandardMaterial({ color: 0xc02638, roughness: 0.5 }),
  glass: new THREE.MeshStandardMaterial({
    color: 0xdff4ff, transparent: true, opacity: 0.28, roughness: 0.08, metalness: 0, depthWrite: false
  }),
  visor: new THREE.MeshBasicMaterial({ color: 0x2ee6ff, transparent: true, opacity: 0.92 }),
  brow: new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: 0.7 })
};

// Geometrias dos acessórios de cabeça/costas. Nenhuma cópia por personagem:
// os builders só montam Groups de meshes com estas peças e materiais de módulo
// ou os materiais tingidos da skin (camisa/calça/tênis do bean).
// Cabeça no espaço do hatGroup (origem em y 1.34): centro em (0, -0.30, 0),
// raios (0.335, 0.315, 0.322). Olhos: topo em y -0.156; sobrancelhas até
// y -0.06; frente dos olhos/brilhos em z -0.347/-0.374. Todo acessório de
// cabeça é montado para ficar ACIMA de y -0.06 (mundo 1.28) ou aberto na
// frente, nunca como concha fechada em volta do rosto.
const HEAD_SCALE = [1, 0.94, 0.96];
const ACC_GEO = {
  // Calotas que abraçam o elipsoide da cabeça (mesma escala, raio 0.35/0.36
  // = folga de 0.012–0.015): param em theta 0.235π (y local -0.055, acima das
  // sobrancelhas), nunca descem sobre os olhos.
  capDome: new THREE.SphereGeometry(0.35, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.235),
  // Faixa/anel de latitude: tira fina na mesma esfera, theta 0.16π–0.24π
  // (y -0.052 a -0.002), 0.012 acima da calota — sem z-fighting.
  band: new THREE.SphereGeometry(0.362, 24, 4, 0, Math.PI * 2, Math.PI * 0.16, Math.PI * 0.08),
  // Faixa baixa (bandana do pirata): theta 0.25π–0.33π = y -0.127 a -0.059,
  // logo abaixo da aba do chapéu e acima do topo dos olhos (-0.156).
  bandLow: new THREE.SphereGeometry(0.362, 24, 4, 0, Math.PI * 2, Math.PI * 0.25, Math.PI * 0.08),
  capBrim: new THREE.CylinderGeometry(0.26, 0.26, 0.04, 24, 1, false, Math.PI * 0.5, Math.PI),
  button: new THREE.SphereGeometry(0.05, 10, 8),
  plate: new THREE.BoxGeometry(0.2, 0.08, 0.035),
  tail: new THREE.BoxGeometry(0.08, 0.34, 0.03),
  visorGlow: new THREE.TorusGeometry(0.225, 0.018, 8, 24, 2.4),
  antenna: new THREE.CylinderGeometry(0.018, 0.018, 0.26, 8),
  antennaBase: new THREE.CylinderGeometry(0.055, 0.07, 0.05, 12),
  tip: new THREE.SphereGeometry(0.045, 10, 8),
  earPod: new THREE.CylinderGeometry(0.07, 0.07, 0.05, 14),
  // Elmo: calota em theta 0.26π (borda em y -0.036, acima das sobrancelhas,
  // raio 0.281) + saia lateral/traseira com abertura frontal de ~109°.
  helmDome: new THREE.SphereGeometry(0.385, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.26),
  helmSkirt: new THREE.SphereGeometry(0.385, 28, 12, Math.PI * 1.5 + 0.95, Math.PI * 2 - 1.9, Math.PI * 0.26, Math.PI * 0.34),
  helmRim: new THREE.TorusGeometry(0.281, 0.02, 8, 32),
  crestKnight: new THREE.BoxGeometry(0.05, 0.26, 0.5),
  crescent: new THREE.TorusGeometry(0.16, 0.035, 8, 20, Math.PI * 1.25),
  collar: new THREE.TorusGeometry(0.37, 0.04, 10, 32),
  glassBall: new THREE.SphereGeometry(0.4, 24, 16),
  horn: new THREE.ConeGeometry(0.085, 0.42, 12),
  blade: new THREE.BoxGeometry(0.07, 0.85, 0.03),
  handle: new THREE.CylinderGeometry(0.035, 0.035, 0.22, 8),
  guard: new THREE.TorusGeometry(0.07, 0.03, 6, 14),
  tank: new THREE.CylinderGeometry(0.1, 0.1, 0.4, 14),
  tankCap: new THREE.ConeGeometry(0.1, 0.12, 14),
  nozzle: new THREE.CylinderGeometry(0.045, 0.08, 0.12, 10),
  pack: new THREE.BoxGeometry(0.28, 0.34, 0.1),
  shieldFace: new THREE.CylinderGeometry(0.32, 0.32, 0.05, 24),
  shieldRim: new THREE.TorusGeometry(0.32, 0.045, 8, 28),
  shieldBoss: new THREE.SphereGeometry(0.1, 12, 10),
  wingBlade: new THREE.BoxGeometry(0.085, 0.48, 0.035),
  wingJoint: new THREE.SphereGeometry(0.07, 12, 10),
  cape: new THREE.BoxGeometry(0.78, 0.88, 0.04),
  capeCollar: new THREE.BoxGeometry(0.46, 0.12, 0.06),
  brimDisc: new THREE.CylinderGeometry(0.48, 0.5, 0.045, 28),
  trim: new THREE.TorusGeometry(0.495, 0.022, 8, 32),
  hatCrown: new THREE.SphereGeometry(0.38, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.27),
  emblem: new THREE.SphereGeometry(0.07, 10, 8),
  patch: new THREE.CylinderGeometry(0.105, 0.105, 0.045, 20),
  wizardCone: new THREE.ConeGeometry(0.3, 0.62, 22),
  wizardTip: new THREE.ConeGeometry(0.09, 0.28, 14),
  wizardBrim: new THREE.CylinderGeometry(0.48, 0.5, 0.04, 28),
  wizardBand: new THREE.TorusGeometry(0.288, 0.028, 8, 26),
  iceHorn: new THREE.ConeGeometry(0.07, 0.46, 12),
  furCap: new THREE.SphereGeometry(0.36, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.27),
  halo: new THREE.TorusGeometry(0.24, 0.035, 10, 28),
  gem: new THREE.OctahedronGeometry(0.05, 0)
};

function accMesh(geo, mat, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

// ───────────────────────────── Acessórios de cabeça ─────────────────────────────
// Todos montados relativos ao centro da cabeça (origem do hatGroup fica no
// topo dela; filhos usam y negativo para descer até o centro/rosto).

// Boné: cúpula maior que a cabeça assentada no topo (borda em y -0.093,
// acima dos olhos/sobrancelhas), aba meia-lua para a frente (-Z) e botão no topo.
function buildCap(mats) {
  const g = new THREE.Group();
  const dome = accMesh(ACC_GEO.capDome, mats.shirt, 0, -0.3, 0);
  dome.scale.set(...HEAD_SCALE);
  g.add(dome);
  // Aba presa sob a borda da cúpula: borda reta em z -0.2 (dentro da calota,
  // raio 0.226) e frente em z -0.46.
  const brim = accMesh(ACC_GEO.capBrim, mats.shoes, 0, -0.07, -0.2);
  brim.rotation.x = -0.12; // frente da aba cai de leve
  g.add(brim);
  g.add(accMesh(ACC_GEO.button, mats.shoes, 0, 0.04, 0));
  return g;
}

// Ninja: capuz de pano no topo (calota raio 0.35) + faixa de latitude no
// mesmo elipsoide (raio 0.362, y -0.052..-0.002, acima das sobrancelhas),
// placa metálica embutida na frente da faixa e pontas da faixa saindo das
// costas da faixa e descendo junto à nuca.
function buildNinja(mats) {
  const g = new THREE.Group();
  const hood = accMesh(ACC_GEO.capDome, mats.shirt, 0, -0.3, 0);
  hood.scale.set(...HEAD_SCALE);
  g.add(hood);
  const band = accMesh(ACC_GEO.band, mats.shirt, 0, -0.3, 0);
  band.scale.set(...HEAD_SCALE);
  g.add(band);
  g.add(accMesh(ACC_GEO.plate, MAT_SHARED.steel, 0, -0.03, -0.215));
  for (const side of [-1, 1]) {
    const tail = accMesh(ACC_GEO.tail, mats.shoes, side * 0.07, -0.22, 0.30);
    tail.rotation.set(-0.42, 0, side * 0.1);
    g.add(tail);
  }
  return g;
}

// Visor cyber: faixa escura na testa (mesmo anel de latitude, acima das
// sobrancelhas), arco neon na frente da faixa, pods nas têmporas e antena
// central (x = 0) no topo da cabeça. A região dos olhos fica livre.
function buildVisor() {
  const g = new THREE.Group();
  const band = accMesh(ACC_GEO.band, MAT_SHARED.dark, 0, -0.3, 0);
  band.scale.set(...HEAD_SCALE);
  g.add(band);
  const glow = new THREE.Group();
  glow.position.y = -0.03;
  const arc = accMesh(ACC_GEO.visorGlow, MAT_SHARED.visor, 0, 0, 0);
  arc.rotation.x = Math.PI / 2;
  arc.rotation.z = -Math.PI / 2 - 1.2;
  arc.scale.set(1, 0.96, 1);
  glow.add(arc);
  g.add(glow);
  for (const side of [-1, 1]) {
    const pod = accMesh(ACC_GEO.earPod, MAT_SHARED.dark, side * 0.335, -0.3, 0);
    pod.rotation.z = Math.PI / 2;
    g.add(pod);
    const podLight = accMesh(ACC_GEO.tip, MAT_SHARED.visor, side * 0.365, -0.3, 0);
    podLight.scale.setScalar(0.55);
    g.add(podLight);
  }
  g.add(accMesh(ACC_GEO.antennaBase, MAT_SHARED.steel, 0, 0.03, 0));
  g.add(accMesh(ACC_GEO.antenna, MAT_SHARED.steel, 0, 0.18, 0));
  g.add(accMesh(ACC_GEO.tip, MAT_SHARED.visor, 0, 0.33, 0));
  return g;
}

// Elmo aberto (cavaleiro): cúpula raio 0.385 + saia lateral/traseira com
// abertura frontal de ~109°, aro na borda e crista vermelha central.
function buildKnight() {
  const g = new THREE.Group();
  g.add(accMesh(ACC_GEO.helmDome, MAT_SHARED.steel, 0, -0.3, 0));
  g.add(accMesh(ACC_GEO.helmSkirt, MAT_SHARED.steel, 0, -0.3, 0));
  // Aro na borda da calota (y -0.036, raio 0.281): fecha a junta cúpula/saia.
  const rim = accMesh(ACC_GEO.helmRim, MAT_SHARED.steel, 0, -0.036, 0);
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  // Crista sagital: base em y -0.04 enterrada no topo da calota (topo y 0.085).
  const crest = accMesh(ACC_GEO.crestKnight, MAT_SHARED.crest, 0, 0.09, 0.02);
  crest.rotation.x = 0.04;
  g.add(crest);
  return g;
}

// Capacete de astronauta: bolha de vidro raio 0.40 centrada na cabeça (o
// rosto continua visível através do vidro), colar metálico na seção em que a
// bolha encontra o tronco (y -0.431, raio 0.37) e antena inclinada apoiada na
// superfície da bolha.
function buildAstro(mats) {
  const g = new THREE.Group();
  g.add(accMesh(ACC_GEO.glassBall, MAT_SHARED.glass, 0, -0.28, 0));
  const collar = accMesh(ACC_GEO.collar, MAT_SHARED.steel, 0, -0.431, 0);
  collar.rotation.x = Math.PI / 2;
  g.add(collar);
  const antenna = accMesh(ACC_GEO.antenna, mats.shoes, 0.24, 0.1, -0.08);
  antenna.rotation.z = -0.35;
  g.add(antenna);
  g.add(accMesh(ACC_GEO.tip, mats.shoes, 0.285, 0.228, -0.08));
  return g;
}

// Chifres do dragão: par simétrico saindo do topo da cabeça (base enterrada
// no alto do crânio, sem esferas soltas junto às têmporas).
function buildHorns(mats) {
  const g = new THREE.Group();
  for (const side of [-1, 1]) {
    const horn = accMesh(ACC_GEO.horn, mats.shoes, side * 0.2, 0.04, -0.02);
    horn.rotation.z = -side * 0.42;
    horn.rotation.x = -0.25;
    g.add(horn);
  }
  return g;
}

// Chapéu pirata: bandana vermelha (faixa baixa no elipsoide da cabeça, logo
// abaixo da aba), copa baixa raio 0.38 assentada na aba, aba larga em y -0.03
// com filete dourado na borda, emblema na frente da copa e tapa-olho sólido
// em z -0.39 (0.02 à frente do globo do olho, com os brilhos por dentro).
function buildPirate(mats) {
  const g = new THREE.Group();
  const bandana = accMesh(ACC_GEO.bandLow, mats.shirt, 0, -0.3, 0);
  bandana.scale.set(...HEAD_SCALE);
  g.add(bandana);
  g.add(accMesh(ACC_GEO.hatCrown, MAT_SHARED.leather, 0, -0.3, 0));
  g.add(accMesh(ACC_GEO.brimDisc, MAT_SHARED.leather, 0, -0.03, 0));
  const trim = accMesh(ACC_GEO.trim, CROWN_GOLD_MAT, 0, -0.012, 0);
  trim.rotation.x = Math.PI / 2;
  g.add(trim);
  const emblem = accMesh(ACC_GEO.emblem, CROWN_GOLD_MAT, 0, -0.01, -0.27);
  emblem.scale.set(1.4, 1.4, 0.5);
  g.add(emblem);
  // Tapa-olho colado no rosto: o olho termina em z -0.347 e os brilhos em
  // z -0.374/-0.364; o disco precisa passar de -0.374 para não deixar o brilho
  // furar por cima. Espessura 0.045*1.7 = 0.0765 em z -0.338 → frente -0.376,
  // verso -0.300 encostando na pele (superfície em z ≈ -0.296 em x 0.125).
  // Raio 0.105 com escala 1.08/1.15 cobre o olho inteiro sem sobrar.
  const patch = accMesh(ACC_GEO.patch, MAT_SHARED.dark, 0.125, -0.26, -0.338);
  patch.rotation.x = Math.PI / 2;
  patch.scale.set(1.08, 1.7, 1.15);
  g.add(patch);
  return g;
}

// Kabuto: mesmo elmo aberto do cavaleiro com a meia-lua dourada (maedate)
// central; a base da lua afunda na calota (z -0.26) e só a ponta emerge.
function buildSamurai() {
  const g = new THREE.Group();
  g.add(accMesh(ACC_GEO.helmDome, MAT_SHARED.steel, 0, -0.3, 0));
  g.add(accMesh(ACC_GEO.helmSkirt, MAT_SHARED.steel, 0, -0.3, 0));
  const rim = accMesh(ACC_GEO.helmRim, MAT_SHARED.steel, 0, -0.036, 0);
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  const crescent = accMesh(ACC_GEO.crescent, CROWN_GOLD_MAT, 0, 0.02, -0.26);
  crescent.rotation.z = Math.PI * 0.87;
  g.add(crescent);
  return g;
}

// Chapéu de mago: aba em y -0.035 (mundo 1.305, acima das sobrancelhas), cone
// apoiado na aba (pivô na base em y -0.05, inclinado 0.12) com faixa no pé do
// cone dentro do mesmo grupo inclinado, e ponta curva no vértice.
function buildWizard(mats) {
  const g = new THREE.Group();
  g.add(accMesh(ACC_GEO.wizardBrim, mats.shirt, 0, -0.035, 0));
  const coneGroup = new THREE.Group();
  coneGroup.position.y = -0.05;
  coneGroup.rotation.z = 0.12;
  coneGroup.add(accMesh(ACC_GEO.wizardCone, mats.shirt, 0, 0.31, 0));
  const band = accMesh(ACC_GEO.wizardBand, mats.shoes, 0, 0.04, 0);
  band.rotation.x = Math.PI / 2;
  coneGroup.add(band);
  g.add(coneGroup);
  const tip = accMesh(ACC_GEO.wizardTip, mats.shirt, -0.143, 0.605, 0);
  tip.rotation.z = 1.05;
  g.add(tip);
  return g;
}

// Yeti: touca de pelo como calota raio 0.36 no elipsoide da cabeça (borda em
// y -0.071, acima das sobrancelhas) e chifres de gelo simétricos com base
// enterrada no crânio.
function buildYeti(mats) {
  const g = new THREE.Group();
  const fur = accMesh(ACC_GEO.furCap, mats.skin, 0, -0.3, 0);
  fur.scale.set(...HEAD_SCALE);
  g.add(fur);
  for (const side of [-1, 1]) {
    const horn = accMesh(ACC_GEO.iceHorn, mats.pants, side * 0.22, 0.02, 0);
    horn.rotation.z = -side * 0.55;
    horn.rotation.x = -0.12;
    g.add(horn);
  }
  return g;
}

// Auréola dourada inclinada para a câmera, com três gemas no próprio plano.
function buildHalo() {
  const g = new THREE.Group();
  const tilt = new THREE.Group();
  tilt.position.y = 0.17;
  tilt.rotation.x = -0.3;
  g.add(tilt);
  const ring = accMesh(ACC_GEO.halo, CROWN_GOLD_MAT, 0, 0, 0);
  ring.rotation.x = Math.PI / 2;
  tilt.add(ring);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    tilt.add(accMesh(ACC_GEO.gem, CROWN_GOLD_MAT, Math.cos(a) * 0.24, 0, Math.sin(a) * 0.24));
  }
  return g;
}

// ───────────────────────────── Acessórios de costas ─────────────────────────────

function buildKatana() {
  const g = new THREE.Group();
  g.position.set(0.1, 0.8, 0.38);
  g.rotation.z = 0.5;
  g.add(accMesh(ACC_GEO.blade, MAT_SHARED.steel, 0, 0.18, 0));
  const guard = accMesh(ACC_GEO.guard, MAT_SHARED.dark, 0, -0.28, 0);
  guard.rotation.x = Math.PI / 2;
  g.add(guard);
  g.add(accMesh(ACC_GEO.handle, MAT_SHARED.crest, 0, -0.4, 0));
  return g;
}

// Mochila a jato centralizada em x = 0, assentada na curva do tronco: pack em
// z 0.38 (face frontal 0.33, 2,5 cm dentro do tronco de raio 0.355; topo em
// z 0.38 fica 6 cm atrás da superfície, sem flutuar) e tanques em ±0.18
// (raio 0.10 → borda externa 0.28, livre do braço em x 0.285).
function buildJetpack() {
  const g = new THREE.Group();
  g.position.set(0, 0.78, 0.38);
  g.add(accMesh(ACC_GEO.pack, MAT_SHARED.dark, 0, 0, 0));
  for (const side of [-1, 1]) {
    g.add(accMesh(ACC_GEO.tank, MAT_SHARED.steel, side * 0.18, 0.02, 0.02));
    g.add(accMesh(ACC_GEO.tankCap, MAT_SHARED.steel, side * 0.18, 0.28, 0.02));
    g.add(accMesh(ACC_GEO.nozzle, MAT_SHARED.dark, side * 0.18, -0.27, 0.02));
    g.add(accMesh(ACC_GEO.tip, MAT_SHARED.visor, side * 0.08, 0.1, 0.06));
  }
  return g;
}

// Escudo redondo nas costas, inclinado; o centro fica a 0.01 da superfície
// do tronco (x -0.28, z 0.26 → raio 0.382 contra 0.355 do tronco).
function buildShield(mats) {
  const g = new THREE.Group();
  g.position.set(-0.28, 0.82, 0.26);
  g.rotation.y = 0.4;
  const face = accMesh(ACC_GEO.shieldFace, mats.shirt, 0, 0, 0);
  face.rotation.x = Math.PI / 2;
  g.add(face);
  g.add(accMesh(ACC_GEO.shieldRim, MAT_SHARED.steel, 0, 0, 0.03));
  g.add(accMesh(ACC_GEO.shieldBoss, MAT_SHARED.steel, 0, 0, 0.06));
  return g;
}

// Asas simétricas: articulação por lado na superfície das costas (x ±0.16,
// y 0.86; com o tronco no y 0.86 a superfície fica em z ≈ 0.35, então a
// articulação em z 0.35 fica meio encravada e as lâminas, de z 0.35 a 0.40,
// nascem FORA do tronco — antes em z 0.29 ficavam enterradas e sumiam).
function buildWings(mats) {
  const g = new THREE.Group();
  for (const side of [-1, 1]) {
    const wing = new THREE.Group();
    wing.position.set(side * 0.16, 0.86, 0.35);
    wing.add(accMesh(ACC_GEO.wingJoint, MAT_SHARED.dark, 0, 0, 0));
    for (let i = 0; i < 3; i++) {
      const a = 0.5 + i * 0.35;
      const blade = accMesh(ACC_GEO.wingBlade, mats.shoes, 0, 0, 0);
      blade.scale.y = 1 + i * 0.12;
      const half = 0.24 * blade.scale.y;
      blade.position.set(side * Math.sin(a) * half, Math.cos(a) * half, i * 0.025);
      blade.rotation.z = -side * a;
      wing.add(blade);
    }
    g.add(wing);
  }
  return g;
}

// Capa centralizada em x = 0, pano atrás do tronco (z 0.36) e gola embutida
// no encontro das costas com os ombros.
function buildCape(mats) {
  const g = new THREE.Group();
  g.position.set(0, 0.7, 0.34);
  const cloth = accMesh(ACC_GEO.cape, mats.pants, 0, -0.1, 0.02);
  cloth.rotation.x = 0.1;
  g.add(cloth);
  g.add(accMesh(ACC_GEO.capeCollar, mats.shoes, 0, 0.3, -0.02));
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

// ───────────────────────────── Coroa (REI NEON) ─────────────────────────────
// Geometrias e materiais compartilhados por todas as instâncias: cada bean
// ganha só os meshes (para ter o próprio hatGroup girando), nunca cópias de
// geometria/material — zero vazamento ao criar 16 bots + player.
const CROWN_GEO = {
  // Aro com parede dupla (externa + interna) de 28 lados, centrado em y -0.05
  // (mundo 1.29): base raio 0.325 em y -0.14 envolve a cabeça e topo raio
  // 0.295 em y 0.04. Os aros toros superior/inferior fecham as bordas e as
  // pontas nascem de DENTRO do toro superior (base em y 0.02, dentro do aro):
  // nada de peça flutuando separada do aro.
  bandOuter: new THREE.CylinderGeometry(0.295, 0.325, 0.18, 28, 1, true),
  bandInner: new THREE.CylinderGeometry(0.262, 0.292, 0.18, 28, 1, true),
  rimTop: new THREE.TorusGeometry(0.279, 0.03, 10, 32),
  rimBottom: new THREE.TorusGeometry(0.31, 0.026, 10, 32),
  spike: new THREE.ConeGeometry(0.082, 0.3, 4, 1),
  gem: new THREE.OctahedronGeometry(0.075, 0)
};

const CROWN_GOLD_MAT = new THREE.MeshStandardMaterial({
  color: 0xffc83b,
  metalness: 0.5,
  roughness: 0.3,
  emissive: 0x6b3f00,
  emissiveIntensity: 0.55,
  flatShading: true,
  // Parede interna do aro visível quando a câmera olha o topo/por dentro.
  side: THREE.DoubleSide
});

const CROWN_GEM_MAT = new THREE.MeshStandardMaterial({
  color: 0x2ee6ff,
  emissive: 0x2ee6ff,
  emissiveIntensity: 1.2,
  metalness: 0.1,
  roughness: 0.18,
  flatShading: true
});

// Coroa do Rei Supremo: aro sólido de parede dupla com aros toros selando
// topo e base, 8 pontas piramidais nascidas do toro superior e 4 cristais
// encravados nas faces. Antes o aro era um cilindro aberto de face simples e
// as pontas/gemas ficavam soltas ao redor — lia como coroa fragmentada.
export function buildCrownMesh() {
  const crown = new THREE.Group();

  // Aro: parede externa + interna no mesmo grupo, centrado em y -0.05
  // (mundo 1.29), de y -0.14 a 0.04.
  const band = new THREE.Group();
  band.position.y = -0.05;
  band.add(new THREE.Mesh(CROWN_GEO.bandOuter, CROWN_GOLD_MAT));
  band.add(new THREE.Mesh(CROWN_GEO.bandInner, CROWN_GOLD_MAT));
  const rimTop = new THREE.Mesh(CROWN_GEO.rimTop, CROWN_GOLD_MAT);
  rimTop.position.y = 0.09; // mundo 0.04: fecha a borda superior do aro
  rimTop.rotation.x = Math.PI / 2;
  band.add(rimTop);
  const rimBottom = new THREE.Mesh(CROWN_GEO.rimBottom, CROWN_GOLD_MAT);
  rimBottom.position.y = -0.09; // mundo -0.14: fecha a borda inferior
  rimBottom.rotation.x = Math.PI / 2;
  band.add(rimBottom);
  crown.add(band);

  // Pontas piramidais de 4 lados: base em y 0.02 (2 cm dentro do toro
  // superior, que ocupa y 0.01..0.07) e ápice em y 0.32; o vértice da base
  // aponta para fora no raio 0.255 (cobre 0.173..0.337, cruzando o aro).
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const spike = new THREE.Mesh(CROWN_GEO.spike, CROWN_GOLD_MAT);
    spike.position.set(Math.sin(angle) * 0.255, 0.17, Math.cos(angle) * 0.255);
    spike.rotation.y = angle;
    crown.add(spike);
  }

  // [x, z, escala radial X, escala radial Z] — frente (-Z), trás (+Z),
  // esquerda (-X) e direita (+X), na altura do centro do aro (y -0.05,
  // raio 0.31). O achatamento radial encrava o cristal no aro.
  const gems = [
    [0, -0.305, 1, 0.55],
    [0, 0.305, 1, 0.55],
    [-0.305, 0, 0.55, 1],
    [0.305, 0, 0.55, 1]
  ];
  for (const [x, z, sx, sz] of gems) {
    const gem = new THREE.Mesh(CROWN_GEO.gem, CROWN_GEM_MAT);
    gem.position.set(x, -0.05, z);
    gem.scale.set(sx, 1, sz);
    crown.add(gem);
  }

  return crown;
}

const EYE_MAT = new THREE.MeshStandardMaterial({ color: 0x0a1018, roughness: 0.25, metalness: 0.1 });
const GLINT_MAT = new THREE.MeshBasicMaterial({ color: 0xffffff });
const GLINT_MAT_2 = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
const STAR_GEO = new THREE.OctahedronGeometry(0.055, 0);
const STAR_MAT = new THREE.MeshBasicMaterial({
  color: new THREE.Color(0xffd166).multiplyScalar(1.7)
});

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function createBean(color, isPlayer = false) {
  const group = new THREE.Group();

  // Materiais tingidos por skin (um conjunto por bean, como antes): pele,
  // camisa, calça e tênis/luvas. A faixa neon do dash vive à parte.
  const stdMat = (color, emissiveScale, roughness = 0.5) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness: 0.05,
      emissive: new THREE.Color(color).multiplyScalar(emissiveScale),
      emissiveIntensity: 1
    });
  const skinMat = stdMat(color, isPlayer ? 0.22 : 0.16, 0.55);
  const shirtMat = stdMat(color, isPlayer ? 0.18 : 0.12, 0.45);
  const pantsMat = stdMat(color, 0.1, 0.6);
  const shoesMat = stdMat(color, 0.25, 0.4);
  const gloveMat = stdMat(color, 0.2, 0.45);
  const mats = { skin: skinMat, shirt: shirtMat, pants: pantsMat, shoes: shoesMat, glove: gloveMat };

  // Parte de cima junta (tronco inclinando leva cabeça, olhos, chapéu e
  // acessório de costas junto — o updateBean anima este grupo, não o torso).
  const upper = new THREE.Group();
  group.add(upper);

  // Tronco com camisa/armadura + quadril com calça: a divisão visual em três
  // peças (cabeça/tronco/quadril) sem tocar na hitbox física.
  const body = new THREE.Mesh(GEO2.torso, shirtMat);
  body.position.y = 0.66;
  // Só o player projeta sombra no shadow map: 15 bots a mais custavam um pass
  // inteiro de render por luz sem ganho visível (o blob shadow já marca o chão).
  body.castShadow = isPlayer;
  upper.add(body);

  const hips = new THREE.Mesh(GEO2.hips, pantsMat);
  hips.position.y = 0.3;
  upper.add(hips);

  const head = new THREE.Mesh(GEO2.head, skinMat);
  head.position.y = 1.04;
  head.scale.set(1, 0.94, 0.96);
  upper.add(head);

  // Faixa/peitoral neon para dar leitura de frente e costas. As duas cores
  // vivem no bean para o cooldown do dash apagar/acescer a faixa e para a troca
  // de skin recalcular as duas de uma vez (cor do rastro da skin).
  const beltReadyColor = new THREE.Color(color).multiplyScalar(1.6);
  const beltCooldownColor = beltReadyColor.clone().multiplyScalar(0.28);
  const beltMat = new THREE.MeshBasicMaterial({ color: beltReadyColor.clone() });
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.355, 0.03, 6, 20), beltMat);
  belt.position.set(0, 0.48, 0);
  belt.rotation.x = Math.PI / 2;
  upper.add(belt);

  // Olhos grandes com brilho + sobrancelhas estilizadas, na frente (-Z).
  const eyes = new THREE.Group();
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(GEO.eye, EYE_MAT);
    eye.position.set(side * 0.125, 1.08, -0.295);
    eye.scale.set(1.3, 1.45, 0.72);
    eyes.add(eye);

    const glint = new THREE.Mesh(GEO.glint, GLINT_MAT);
    glint.position.set(side * 0.125 + 0.03, 1.115, -0.35);
    eyes.add(glint);

    const glint2 = new THREE.Mesh(GEO.glint, GLINT_MAT_2);
    glint2.position.set(side * 0.125 - 0.032, 1.05, -0.35);
    glint2.scale.setScalar(0.6);
    eyes.add(glint2);

    const brow = new THREE.Mesh(GEO2.brow, MAT_SHARED.brow);
    brow.position.set(side * 0.13, 1.235, -0.3);
    brow.rotation.z = -side * 0.28;
    brow.rotation.x = -0.2;
    eyes.add(brow);
  }
  upper.add(eyes);

  // Braços com pivô no ombro: manga da camisa + luva na ponta.
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  for (const [arm, side] of [[armL, -1], [armR, 1]]) {
    arm.position.set(side * 0.375, 0.93, 0);
    arm.rotation.z = side * 0.16;
    const mesh = new THREE.Mesh(GEO.arm, shirtMat);
    mesh.position.y = -0.16;
    mesh.castShadow = isPlayer;
    arm.add(mesh);
    const glove = new THREE.Mesh(GEO2.glove, gloveMat);
    glove.position.y = -0.38;
    glove.scale.set(1, 0.9, 1.15);
    arm.add(glove);
    group.add(arm);
  }

  // Pernas com pivô no quadril: calça + tênis na ponta.
  const legL = new THREE.Group();
  const legR = new THREE.Group();
  for (const [leg, side] of [[legL, -1], [legR, 1]]) {
    leg.position.set(side * 0.165, 0.3, 0);
    const mesh = new THREE.Mesh(GEO.leg, pantsMat);
    mesh.position.y = -0.13;
    mesh.castShadow = isPlayer;
    leg.add(mesh);
    const shoe = new THREE.Mesh(GEO2.shoe, shoesMat);
    shoe.position.set(0, -0.25, -0.05);
    leg.add(shoe);
    group.add(leg);
  }

  // Estrelinhas de atordoamento (visíveis só durante o stun).
  const stars = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const star = new THREE.Mesh(STAR_GEO, STAR_MAT);
    const a = (i / 3) * Math.PI * 2;
    star.position.set(Math.cos(a) * 0.23, 0, Math.sin(a) * 0.23);
    stars.add(star);
  }
  stars.position.y = 1.52;
  stars.visible = false;
  group.add(stars);

  // Chapéus e acessórios de costas: todos montados uma vez por bean e
  // alternados via .visible no applyBeanSkin. hatGroup fica no topo da
  // cabeça (y 1.34 na parte de cima); costas penduram no grupo upper.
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

  // Anel fino de "dash pronto" nos pés do jogador local. Vive fora do grupo
  // (como a sombra) para ficar no chão mesmo com o bean no ar.
  let dashRing = null;
  let dashRingMat = null;
  if (isPlayer) {
    dashRingMat = new THREE.MeshBasicMaterial({
      color: 0x2ee6ff,
      transparent: true,
      opacity: 0.7,
      depthWrite: false
    });
    dashRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.022, 8, 40), dashRingMat);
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

  // Comemoração do pódio: pulinhos ritmados no grupo inteiro (pés, braços e
  // tronco sobem juntos), braços alternando em V e giro lento em Y. O main
  // repõe group.position a cada frame antes de chamar updateBean, então o
  // deslocamento do pulinho é somado aqui e não se acumula.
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
    // Atordoado: corpo inclinado, braços para cima e cambaleio.
    bodyTilt = 0.42 + Math.sin(t * 20) * 0.18;
    bean.armL.rotation.x = lerp(bean.armL.rotation.x, -2.4, k);
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, -2.4, k);
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, -0.5, k);
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, 0.5, k);
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, 0.15, k);
  } else if (dashing) {
    // Mergulho de barriga (belly dive): corpo quase horizontal rente ao chão,
    // braços de super-herói pra frente e pernas esticadas atrás.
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

// Troca de skin em runtime: tinge pele/camisa/calça/tênis (e luvas, na cor
// do tênis) e alterna os acessórios de cabeça e costas. A faixa neon do dash
// segue a cor do rastro da skin e assume na hora o estado acesa/apagada.
// Cor do rosto: corpo muito escuro (Dragão Neon 0x1a1625, Ninja 0x1b202c)
// deixava cabeça e olhos pretos contra o cenário noturno. Puxa a cor da pele
// para um mínimo de luminância linear só no material da cabeça (mesh do head
// usa skinMat; tronco/braços/pernas continuam com as cores da skin).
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

  readableFaceColor(skin.body, _faceColor);
  bean.skinMat.color.copy(_faceColor);
  bean.skinMat.emissive.copy(_faceColor).multiplyScalar(bean.isPlayer ? 0.22 : 0.16);
  bean.shirtMat.color.setHex(skin.shirt);
  bean.shirtMat.emissive.setHex(skin.shirt).multiplyScalar(bean.isPlayer ? 0.18 : 0.12);
  bean.pantsMat.color.setHex(skin.pants);
  bean.pantsMat.emissive.setHex(skin.pants).multiplyScalar(0.1);
  bean.shoesMat.color.setHex(skin.shoes);
  bean.shoesMat.emissive.setHex(skin.shoes).multiplyScalar(0.25);
  bean.gloveMat.color.setHex(skin.shoes);
  bean.gloveMat.emissive.setHex(skin.shoes).multiplyScalar(0.2);

  const beltColor = skin.trail ?? skin.shoes;
  bean.beltReadyColor.setHex(beltColor).multiplyScalar(1.6);
  bean.beltCooldownColor.setHex(beltColor).multiplyScalar(0.45);
  bean.beltMat.color.copy(bean.beltReady ? bean.beltReadyColor : bean.beltCooldownColor);

  for (const [key, hat] of Object.entries(bean.hats)) {
    hat.visible = skin.hat === key;
  }
  for (const [key, back] of Object.entries(bean.backs)) {
    back.visible = skin.back === key;
  }

  // A bolha do astronauta (raio 0.40 centrada em y 1.06) cobre o alto das
  // costas até y 0.66 e o jetpack a atravessava. No astronauta ele desce
  // para a lombar (y 0.52); nas demais skins fica no meio das costas.
  const jetpack = bean.backs.jetpack;
  if (jetpack) {
    if (skin.hat === 'astro') jetpack.position.set(0, 0.52, 0.38);
    else jetpack.position.set(0, 0.78, 0.38);
  }
}

// Retratos 3D das skins para os cards da tela de Customização. Usa o renderer
// já criado com um WebGLRenderTarget transparente (fundo vira o degradê de
// raridade do CSS) e um bean temporário reaplicado skin a skin. O Three escreve
// o target em linear sem tone mapping, então o readback passa por ACES + sRGB
// no JS antes de virar dataURL — o resultado bate com o look do jogo.
const _thumbAces = (x) => {
  const v = Math.max(0, x);
  return Math.min(1, (v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14));
};
const _thumbSrgb = (x) => (x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);

// Câmera dos retratos: frontal, levemente elevada e deslocada para mostrar o
// flanco. Exportada para o teste de enquadramento projetar os extremos de
// todos os acessórios (topo do mago, asas, pés) contra o NDC.
export function createThumbCamera(aspect) {
  const cam = new THREE.PerspectiveCamera(30, aspect, 0.1, 30);
  cam.position.set(0.35, 1.35, -4.95);
  cam.lookAt(0, 0.98, 0);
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
  // Enquadramento frontal levemente elevado vem de createThumbCamera: a
  // 4.97 m com FOV vertical 30° o campo no plano do bean cobre y 0.98 ± 1.33
  // (≈ -0.35..2.31) e ±1.06 em x, contendo o topo mais alto (chapéu do mago
  // ≈ 2.03), os pés (≈ -0.05) e a envergadura das asas (x ≈ ±0.73) com
  // margem equilibrada; o giro de 0.14 rad mais o offset de 0.35 em x
  // revelam o flanco de leve.
  const THUMB_YAW = 0.14;
  const thumbCam = createThumbCamera(W / H);

  // Luz de estúdio: frontal quente, preenchimento ciano e contra-luz dourada
  // para separar chapéu e acessório de costas do fundo transparente.
  const hemi = new THREE.HemisphereLight(0xffffff, 0x27324d, 1.5);
  const key = new THREE.DirectionalLight(0xfff4e6, 2.9);
  key.position.set(2.6, 4.4, -4.6);
  const fill = new THREE.DirectionalLight(0x8fd8ff, 1.2);
  fill.position.set(-3.6, 2.0, -2.4);
  const rim = new THREE.DirectionalLight(0xffd166, 1.7);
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
            data[di] = Math.round(_thumbSrgb(_thumbAces((pixels[si] / 255) * 1.2)) * 255);
            data[di + 1] = Math.round(_thumbSrgb(_thumbAces((pixels[si + 1] / 255) * 1.2)) * 255);
            data[di + 2] = Math.round(_thumbSrgb(_thumbAces((pixels[si + 2] / 255) * 1.2)) * 255);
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
      bean.gloveMat, bean.beltMat, bean.shadowMat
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
  // Emoji rápido flutuando: pílula escura neon re-desenhada por uso (uma
  // textura só por bean, sem vazar); a animação de entrada/fade roda no
  // updateBean a partir de bean.emoteStart (relógio visual t de lá).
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
// texto desenhado em canvas, pílula escura com borda neon. main.js anexa ao
// grupo do bean e remove quando o slot volta a ser bot — cada tag é dona da
// própria textura/material, descartados junto com ela.
export function createNameTag(text, variant = 'human') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext('2d');

  // Variante bot (solo): só texto branco com contorno escuro, sem caixa —
  // menor e mais leve que a pílula dourada/ciano dos humanos online.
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
