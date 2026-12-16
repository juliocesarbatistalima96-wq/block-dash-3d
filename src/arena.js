// Arena neon suspensa no vazio: plataforma, grade luminosa, bordas, estrelas
// e silhuetas de cidade ao fundo. Tudo procedural.

import * as THREE from 'three';
import { ARENA, PALETTE } from './constants.js';

function neon(color, mult = 1.6) {
  return new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(mult) });
}

function edgeStrip(w, h, d, x, y, z, mat) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  return mesh;
}

export function buildArena(scene) {
  const group = new THREE.Group();
  scene.add(group);

  const halfW = ARENA.halfW;
  const halfL = ARENA.halfL;

  // ---------- Plataforma ----------
  const platform = new THREE.Mesh(
    new THREE.BoxGeometry(halfW * 2, ARENA.thickness, halfL * 2),
    new THREE.MeshStandardMaterial({ color: 0x091422, roughness: 0.88, metalness: 0.18 })
  );
  // Topo rebaixado: os painéis dinâmicos formam o piso de verdade; quando um
  // some, o buraco lê como vazio em vez de revelar esta caixa como chão.
  platform.position.y = -0.6 - ARENA.thickness / 2;
  platform.receiveShadow = true;
  group.add(platform);

  // ---------- Painéis do chão dinâmico (5 × 8) ----------
  // Cada painel é uma caixa fina com material próprio (o ciclo warning tinge
  // o emissive por painel). A grade neon de linhas acima continua intacta.
  const TILE_COLS = 5;
  const TILE_ROWS = 8;
  const tileW = (halfW * 2) / TILE_COLS;
  const tileD = (halfL * 2) / TILE_ROWS;
  const TILE_Y = -0.054;
  const tileGeo = new THREE.BoxGeometry(tileW - 0.07, 0.12, tileD - 0.07);
  const tiles = [];
  for (let row = 0; row < TILE_ROWS; row++) {
    for (let col = 0; col < TILE_COLS; col++) {
      const x1 = -halfW + col * tileW;
      const z1 = -halfL + row * tileD;
      const mat = new THREE.MeshStandardMaterial({
        color: 0x0d1d31, roughness: 0.72, metalness: 0.28,
        emissive: 0x000000, emissiveIntensity: 0
      });
      const mesh = new THREE.Mesh(tileGeo, mat);
      mesh.position.set(x1 + tileW / 2, TILE_Y, z1 + tileD / 2);
      mesh.receiveShadow = true;
      group.add(mesh);
      tiles.push({
        x1, x2: x1 + tileW, z1, z2: z1 + tileD,
        cx: x1 + tileW / 2, cz: z1 + tileD / 2,
        state: 'solid', timer: 0, mesh, mat, baseY: TILE_Y,
        tiltDir: (row + col) % 2 === 0 ? 1 : -1
      });
    }
  }

  function tileAt(x, z) {
    if (x < -halfW || x > halfW || z < -halfL || z > halfL) return null;
    const col = Math.max(0, Math.min(TILE_COLS - 1, Math.floor((x + halfW) / tileW)));
    const row = Math.max(0, Math.min(TILE_ROWS - 1, Math.floor((z + halfL) / tileD)));
    return tiles[row * TILE_COLS + col];
  }

  function resetTiles() {
    for (const t of tiles) {
      t.state = 'solid';
      t.timer = 0;
      t.mesh.visible = true;
      t.mesh.position.y = t.baseY;
      t.mesh.rotation.set(0, 0, 0);
      t.mat.emissive.setHex(0x000000);
      t.mat.emissiveIntensity = 0;
    }
  }

  // ---------- Grade ----------
  const gridPts = [];
  const step = 2;
  for (let x = -halfW; x <= halfW; x += step) {
    gridPts.push(x, 0.02, -halfL, x, 0.02, halfL);
  }
  for (let z = -halfL; z <= halfL; z += step) {
    gridPts.push(-halfW, 0.02, z, halfW, 0.02, z);
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
  const gridMat = new THREE.LineBasicMaterial({ color: 0x9d4edd, transparent: true, opacity: 0.65 });
  const grid = new THREE.LineSegments(gridGeo, gridMat);
  group.add(grid);

  // Linhas de acento (eixos centrais) em magenta.
  const accentPts = [
    0, 0.03, -halfL, 0, 0.03, halfL,
    -halfW, 0.03, 0, halfW, 0.03, 0
  ];
  const accentGeo = new THREE.BufferGeometry();
  accentGeo.setAttribute('position', new THREE.Float32BufferAttribute(accentPts, 3));
  const accent = new THREE.LineSegments(
    accentGeo,
    new THREE.LineBasicMaterial({
      color: new THREE.Color(PALETTE.edgeAccent).multiplyScalar(1.4),
      transparent: true,
      opacity: 0.55
    })
  );
  group.add(accent);

  // ---------- Bordas luminosas ----------
  // Borda superior dupla: magenta por fora e verde-limão neon por dentro.
  const pinkMat = neon(0xff2d6f, 1.7);
  const limeMat = neon(0x52ff4d, 1.8);

  const edgeY = 0.055;
  group.add(edgeStrip(halfW * 2 + 0.26, 0.11, 0.24, 0, edgeY, -halfL, pinkMat));
  group.add(edgeStrip(halfW * 2 + 0.26, 0.11, 0.24, 0, edgeY, halfL, pinkMat));
  group.add(edgeStrip(0.24, 0.11, halfL * 2 + 0.26, -halfW, edgeY, 0, pinkMat));
  group.add(edgeStrip(0.24, 0.11, halfL * 2 + 0.26, halfW, edgeY, 0, pinkMat));

  const inset = 0.2;
  const innerY = edgeY + 0.04;
  group.add(edgeStrip(halfW * 2 - inset * 2, 0.08, 0.16, 0, innerY, -halfL + inset, limeMat));
  group.add(edgeStrip(halfW * 2 - inset * 2, 0.08, 0.16, 0, innerY, halfL - inset, limeMat));
  group.add(edgeStrip(0.16, 0.08, halfL * 2 - inset * 2, -halfW + inset, innerY, 0, limeMat));
  group.add(edgeStrip(0.16, 0.08, halfL * 2 - inset * 2, halfW - inset, innerY, 0, limeMat));

  // Faixa lateral neon descendo pelas bordas.
  const sideMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0x156384).multiplyScalar(1.2),
    transparent: true,
    opacity: 0.85
  });
  group.add(edgeStrip(halfW * 2, 0.14, 0.12, 0, -ARENA.thickness + 0.05, -halfL, sideMat));
  group.add(edgeStrip(halfW * 2, 0.14, 0.12, 0, -ARENA.thickness + 0.05, halfL, sideMat));
  group.add(edgeStrip(0.12, 0.14, halfL * 2, -halfW, -ARENA.thickness + 0.05, 0, sideMat));
  group.add(edgeStrip(0.12, 0.14, halfL * 2, halfW, -ARENA.thickness + 0.05, 0, sideMat));

  // ---------- Cercas de laser laterais ----------
  // Só as bordas esquerda e direita têm cerca; o fundo e a traseira continuam
  // abertos para o vazio. Encostar na lateral elimina; a física mora em main.js.
  // Cada lado tem duas barras horizontais paralelas (y = 0.45 e y = 1.15) com
  // esferas neon nas extremidades (z = ±halfL), sem pilares verticais.
  // O feixe é basic + bloom; manter a cor saturada e o ganho baixo evita que
  // o bloom lave o vermelho para branco na distância.
  const fenceMat = new THREE.MeshBasicMaterial({
    color: 0xd4001c,
    transparent: true,
    opacity: 0.85,
    depthWrite: false
  });
  const fenceCoreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xff2a2a).multiplyScalar(0.75),
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const fenceHeights = [0.45, 1.15];
  const beamThickness = 0.05;
  const bandLen = (len) => len + 0.2;
  const orbGeo = new THREE.SphereGeometry(0.24, 14, 12);

  function addBeam(w, h, d, x, y, z) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), fenceMat);
    beam.position.set(x, y, z);
    group.add(beam);
    // Núcleo fino e aditivo dá o "laser" sem inflar a silhueta.
    const core = new THREE.Mesh(
      new THREE.BoxGeometry(
        w > d ? w * 0.995 : 0.018,
        0.016,
        d > w ? d * 0.995 : 0.018
      ),
      fenceCoreMat
    );
    core.position.set(x, y, z);
    group.add(core);
  }

  // Cerca só nas laterais do mapa (esquerda e direita, ao longo de Z).
  // Fundo e traseira ficam abertos: cair por eles continua sendo morte no vazio.
  for (const sx of [-1, 1]) {
    for (const y of fenceHeights) {
      addBeam(0.06, beamThickness, bandLen(halfL * 2), sx * halfW, y, 0);
      for (const sz of [-1, 1]) {
        const orb = new THREE.Mesh(orbGeo, fenceCoreMat);
        orb.position.set(sx * halfW, y, sz * halfL);
        group.add(orb);
      }
    }
  }

  // Cantos com pilares de energia.
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const mat = sz < 0 ? pinkMat : limeMat;
      const pillar = edgeStrip(0.2, 1.5, 0.2, sx * (halfW + 0.02), -0.75, sz * (halfL + 0.02), mat);
      group.add(pillar);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), mat);
      cap.position.set(sx * (halfW + 0.02), 0.12, sz * (halfL + 0.02));
      group.add(cap);
    }
  }

  // ---------- Vazio: grade inferior distante ----------
  const voidPts = [];
  const span = 120;
  for (let x = -span; x <= span; x += 8) voidPts.push(x, -18, -span, x, -18, span);
  for (let z = -span; z <= span; z += 8) voidPts.push(-span, -18, z, span, -18, z);
  const voidGeo = new THREE.BufferGeometry();
  voidGeo.setAttribute('position', new THREE.Float32BufferAttribute(voidPts, 3));
  const voidGrid = new THREE.LineSegments(
    voidGeo,
    new THREE.LineBasicMaterial({ color: 0x123a55, transparent: true, opacity: 0.3 })
  );
  group.add(voidGrid);

  // ---------- Estrelas ----------
  const starCount = 900;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const radius = 70 + Math.random() * 130;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPos[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
    starPos[i * 3 + 1] = Math.cos(phi) * radius * 0.7 + 10;
    starPos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      color: 0x9fdcff,
      size: 0.62,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      fog: false
    })
  );
  group.add(stars);

  // ---------- Cidade distante ----------
  const cityMats = [neon(0x2ee6ff, 1.2), neon(0xff2d6f, 1.1), neon(0x7a5bff, 1.15)];
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + Math.random() * 0.18;
    const radius = 48 + Math.random() * 44;
    const w = 3 + Math.random() * 6;
    const h = 8 + Math.random() * 28;
    const d = 3 + Math.random() * 6;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: 0x060b16, roughness: 0.9, metalness: 0.2 })
    );
    body.position.set(x, h / 2 - 12, z);
    group.add(body);

    const capMat = cityMats[i % cityMats.length];
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 1.02, 0.18, d * 1.02), capMat);
    cap.position.set(x, h - 12, z);
    group.add(cap);

    if (i % 3 === 0) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.12, h * 0.7, 0.12), capMat);
      stripe.position.set(x + w / 2, h * 0.4 - 12, z + d / 2);
      group.add(stripe);
    }
  }

  // ---------- Palco da vitrine (lobby) ----------
  // Pódio elevado de dois degraus com bordas luminosas ciano/dourada sob o
  // bean, mais um SpotLight dedicado de frente/cima. O grupo inteiro (luz
  // inclusa) só é visível no menu — o main.js alterna podium.visible.
  const podiumOuterMat = new THREE.MeshBasicMaterial({
    color: 0x2ee6ff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false
  });
  const podiumGoldMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xffd166).multiplyScalar(1.25),
    transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false
  });
  const podiumDiscMat = new THREE.MeshBasicMaterial({
    color: 0x2ee6ff, transparent: true, opacity: 0.1, depthWrite: false
  });
  const podium = new THREE.Group();
  const stepMat = new THREE.MeshStandardMaterial({ color: 0x0d1d31, roughness: 0.55, metalness: 0.35 });
  const step1 = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.7, 0.22, 40), stepMat);
  step1.position.y = 0.11;
  step1.receiveShadow = true;
  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.3, 0.22, 40), stepMat);
  step2.position.y = 0.33;
  step2.receiveShadow = true;
  podium.add(step1, step2);
  const podiumDisc = new THREE.Mesh(new THREE.CircleGeometry(1.15, 48), podiumDiscMat);
  podiumDisc.rotation.x = -Math.PI / 2;
  podiumDisc.position.y = 0.445;
  podiumDisc.renderOrder = 2;
  const podiumOuter = new THREE.Mesh(new THREE.TorusGeometry(1.53, 0.035, 8, 56), podiumOuterMat);
  podiumOuter.rotation.x = Math.PI / 2;
  podiumOuter.position.y = 0.22;
  podiumOuter.renderOrder = 3;
  const podiumGold = new THREE.Mesh(new THREE.TorusGeometry(1.13, 0.035, 8, 48), podiumGoldMat);
  podiumGold.rotation.x = Math.PI / 2;
  podiumGold.position.y = 0.44;
  podiumGold.renderOrder = 3;
  podium.add(podiumDisc, podiumOuter, podiumGold);
  const spot = new THREE.SpotLight(0xffffff, 110, 30, 0.55, 0.7, 1.8);
  spot.position.set(2.5, 6.5, 5);
  spot.target.position.set(0, 1, 0);
  podium.add(spot);
  podium.add(spot.target);
  podium.visible = false;
  group.add(podium);

  // ---------- Luzes ----------
  const hemi = new THREE.HemisphereLight(0x3b6fa8, 0x05070f, 1.15);
  scene.add(hemi);

  const dir = new THREE.DirectionalLight(0xbfe6ff, 2.1);
  dir.position.set(11, 26, 14);
  dir.castShadow = true;
  dir.shadow.mapSize.set(1024, 1024);
  dir.shadow.camera.left = -26;
  dir.shadow.camera.right = 26;
  dir.shadow.camera.top = 34;
  dir.shadow.camera.bottom = -34;
  dir.shadow.camera.near = 1;
  dir.shadow.camera.far = 90;
  dir.shadow.bias = -0.0004;
  dir.shadow.normalBias = 0.02;
  dir.shadow.radius = 2;
  dir.target.position.set(0, 0, 0);
  scene.add(dir.target);
  scene.add(dir);

  const pink = new THREE.PointLight(0xff2d6f, 120, 60, 2);
  pink.position.set(-16, 7, -15);
  scene.add(pink);

  const cyan = new THREE.PointLight(0x2ee6ff, 120, 60, 2);
  cyan.position.set(17, 7, 12);
  scene.add(cyan);

  return {
    group, platform, hemi, dir, pink, cyan, gridMat, fenceMat, fenceCoreMat,
    podium, podiumMats: [podiumOuterMat, podiumGoldMat, podiumDiscMat],
    tiles, tileAt, resetTiles
  };
}
