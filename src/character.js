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
  band: new THREE.CylinderGeometry(0.30, 0.34, 0.17, 10, 1),
  spike: new THREE.ConeGeometry(0.085, 0.34, 4, 1),
  gem: new THREE.OctahedronGeometry(0.085, 0)
};

const CROWN_GOLD_MAT = new THREE.MeshStandardMaterial({
  color: 0xffc83b,
  metalness: 0.75,
  roughness: 0.25,
  emissive: 0x6b3f00,
  emissiveIntensity: 0.55,
  flatShading: true
});

const CROWN_GEM_MAT = new THREE.MeshStandardMaterial({
  color: 0x2ee6ff,
  emissive: 0x2ee6ff,
  emissiveIntensity: 1.2,
  metalness: 0.1,
  roughness: 0.18,
  flatShading: true
});

// Coroa facetada procedural: aro de 10 lados, 8 pontas piramidais de 4 lados
// na borda superior e 4 cristais octaédricos nas faces frente/trás/esq/dir.
export function buildCrownMesh() {
  const crown = new THREE.Group();

  const band = new THREE.Mesh(CROWN_GEO.band, CROWN_GOLD_MAT);
  crown.add(band);

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const spike = new THREE.Mesh(CROWN_GEO.spike, CROWN_GOLD_MAT);
    spike.position.set(Math.sin(angle) * 0.24, 0.22, Math.cos(angle) * 0.24);
    spike.rotation.y = angle;
    crown.add(spike);
  }

  // [x, z, escala radial X, escala radial Z] — frente (-Z), trás (+Z),
  // esquerda (-X) e direita (+X). O achatamento no eixo radial encrava o
  // cristal no aro em vez de deixá-lo solto.
  const gems = [
    [0, -0.335, 1, 0.55],
    [0, 0.335, 1, 0.55],
    [-0.335, 0, 0.55, 1],
    [0.335, 0, 0.55, 1]
  ];
  for (const [x, z, sx, sz] of gems) {
    const gem = new THREE.Mesh(CROWN_GEO.gem, CROWN_GEM_MAT);
    gem.position.set(x, 0, z);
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

  const bodyMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.35,
    metalness: 0.05,
    emissive: new THREE.Color(color).multiplyScalar(isPlayer ? 0.26 : 0.2),
    emissiveIntensity: 1
  });

  const body = new THREE.Mesh(GEO.body, bodyMat);
  body.position.y = 0.7;
  // Só o player projeta sombra no shadow map: 15 bots a mais custavam um pass
  // inteiro de render por luz sem ganho visível (o blob shadow já marca o chão).
  body.castShadow = isPlayer;
  group.add(body);

  // Faixa/peitoral neon para dar leitura de frente e costas. As duas cores
  // vivem no bean para o cooldown do dash apagar/acescer a faixa e para a troca
  // de skin recalcular as duas de uma vez.
  const beltReadyColor = new THREE.Color(color).multiplyScalar(1.6);
  const beltCooldownColor = beltReadyColor.clone().multiplyScalar(0.28);
  const beltMat = new THREE.MeshBasicMaterial({ color: beltReadyColor.clone() });
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.028, 6, 20), beltMat);
  belt.position.set(0, 0.52, 0);
  belt.rotation.x = Math.PI / 2;
  group.add(belt);

  // Olhos na frente (-Z).
  const eyes = new THREE.Group();
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(GEO.eye, EYE_MAT);
    eye.position.set(side * 0.118, 0.84, -0.292);
    eye.scale.set(1, 1.18, 0.72);
    eyes.add(eye);

    const glint = new THREE.Mesh(GEO.glint, GLINT_MAT);
    glint.position.set(side * 0.118 + 0.022, 0.866, -0.352);
    eyes.add(glint);

    const glint2 = new THREE.Mesh(GEO.glint, GLINT_MAT_2);
    glint2.position.set(side * 0.118 - 0.024, 0.812, -0.352);
    glint2.scale.setScalar(0.6);
    eyes.add(glint2);
  }
  group.add(eyes);

  // Braços com pivô no ombro.
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  for (const [arm, side] of [[armL, -1], [armR, 1]]) {
    arm.position.set(side * 0.365, 0.93, 0);
    arm.rotation.z = side * 0.16;
    const mesh = new THREE.Mesh(GEO.arm, bodyMat);
    mesh.position.y = -0.18;
    mesh.castShadow = isPlayer;
    arm.add(mesh);
    group.add(arm);
  }

  // Pernas com pivô no quadril.
  const legL = new THREE.Group();
  const legR = new THREE.Group();
  for (const [leg, side] of [[legL, -1], [legR, 1]]) {
    leg.position.set(side * 0.165, 0.3, 0);
    const mesh = new THREE.Mesh(GEO.leg, bodyMat);
    mesh.position.y = -0.15;
    mesh.castShadow = isPlayer;
    leg.add(mesh);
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
  stars.position.y = 1.3;
  stars.visible = false;
  group.add(stars);

  // Chapéu (coroa do REI NEON): grupo próprio no topo da cabeça; fica oculto
  // até applyBeanSkin ligar uma skin com hat === 'crown'.
  const hatGroup = new THREE.Group();
  hatGroup.position.y = 1.12;
  const crownMesh = buildCrownMesh();
  crownMesh.visible = false;
  hatGroup.add(crownMesh);
  group.add(hatGroup);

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

  const bean = {
    group,
    body,
    bodyMat,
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
    crownMesh,
    shadow,
    shadowMat,
    phase: Math.random() * Math.PI * 2,
    isPlayer
  };

  updateBean(bean, 0, { speed: 0, grounded: true, vy: 0, dashing: false, alive: true, t: 0 });
  return bean;
}

export function updateBean(bean, dt, opts) {
  const { speed = 0, grounded = true, vy = 0, dashing = false, stunned = false, alive = true, dashReady = true, t = 0 } = opts;
  const run = Math.min(1, speed / 7.6);

  // Faixa do peitoral: acesa quando o dash está pronto, apagada durante o
  // cooldown ou depois de gastar o dash aéreo. Também vale para o corpo morto.
  bean.beltReady = dashReady && alive;
  bean.beltMat.color.copy(bean.beltReady ? bean.beltReadyColor : bean.beltCooldownColor);

  bean.stars.visible = alive && stunned;
  if (bean.stars.visible) {
    bean.stars.rotation.y += dt * 10;
    bean.stars.position.y = 1.3 + Math.sin(t * 14) * 0.04;
  }

  // Coroa: giro suave e flutuação leve enquanto a skin com hat estiver ativa.
  if (bean.crownMesh.visible) {
    bean.hatGroup.rotation.y += dt * 0.9;
    bean.hatGroup.position.y = 1.13 + Math.sin(t * 3.5) * 0.025;
  }

  if (!alive) {
    const k = 1 - Math.exp(-6 * dt);
    bean.body.rotation.x = lerp(bean.body.rotation.x, 1.15, k);
    bean.armL.rotation.x = lerp(bean.armL.rotation.x, -2.5, k);
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, -2.5, k);
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, 0.55, k);
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, -0.55, k);
    bean.body.position.y = lerp(bean.body.position.y, 0.7, k);
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, 0.4, k);
    return;
  }

  bean.phase += dt * (2.4 + speed * 1.35);
  const s = Math.sin(bean.phase);
  const k = 1 - Math.exp(-14 * dt);

  let bodyTilt = 0;
  let bodyY = 0.7 + Math.sin(t * 2.1 + bean.phase * 0.5) * 0.012;

  if (stunned) {
    // Atordoado: corpo inclinado, braços para cima e cambaleio.
    bodyTilt = 0.42 + Math.sin(t * 20) * 0.18;
    bean.armL.rotation.x = lerp(bean.armL.rotation.x, -2.4, k);
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, -2.4, k);
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, -0.5, k);
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, 0.5, k);
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, 0.15, k);
  } else if (dashing) {
    bodyTilt = -0.72;
    bean.armL.rotation.x = lerp(bean.armL.rotation.x, -1.85, k);
    bean.armR.rotation.x = lerp(bean.armR.rotation.x, -1.85, k);
    bean.legL.rotation.x = lerp(bean.legL.rotation.x, 0.75, k);
    bean.legR.rotation.x = lerp(bean.legR.rotation.x, 0.55, k);
    bean.eyes.rotation.x = lerp(bean.eyes.rotation.x, -0.2, k);
    bodyY = 0.62;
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

  bean.body.rotation.x = lerp(bean.body.rotation.x, bodyTilt, k);
  bean.body.position.y = lerp(bean.body.position.y, bodyY, 1 - Math.exp(-18 * dt));
  bean.eyes.rotation.x = bean.body.rotation.x * 0.7;
}

// Troca de skin em runtime. O emissivo é recalculado a partir da cor nova
// (0.26), senão a skin clara herdaria o brilho da anterior. A faixa assume na
// hora o estado atual (acesa/apagada) em vez de esperar o próximo updateBean.
export function applyBeanSkin(bean, skin) {
  if (!bean || !skin) return;
  bean.bodyMat.color.setHex(skin.body);
  bean.bodyMat.emissive.setHex(skin.body).multiplyScalar(0.26);
  bean.beltReadyColor.setHex(skin.belt).multiplyScalar(1.6);
  bean.beltCooldownColor.setHex(skin.belt).multiplyScalar(0.28);
  bean.beltMat.color.copy(bean.beltReady ? bean.beltReadyColor : bean.beltCooldownColor);
  bean.crownMesh.visible = skin.hat === 'crown';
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
export function createNameTag(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext('2d');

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
