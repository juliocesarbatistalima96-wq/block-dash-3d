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

  // ---------- Céu de estádio (gradiente pôr-do-sol) ----------
  // Domo com shader simples: celeste em cima, roxo no meio, magenta no
  // horizonte. Substitui o fundo preto espacial; fog não se aplica nele.
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(240, 24, 14),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        top: { value: new THREE.Color(0x070514) },
        mid: { value: new THREE.Color(0x0d0822) },
        bot: { value: new THREE.Color(0x140a2b) }
      },
      vertexShader: `
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vPos;
        uniform vec3 top;
        uniform vec3 mid;
        uniform vec3 bot;
        void main() {
          float h = normalize(vPos).y;
          vec3 c = h > 0.22
            ? mix(mid, top, smoothstep(0.22, 0.72, h))
            : mix(bot, mid, smoothstep(-0.28, 0.22, h));
          gl_FragColor = vec4(c, 1.0);
        }`
    })
  );
  group.add(sky);

  // Nuvens low-poly flutuando: grupos de esferas achatadas com geometria
  // compartilhada; o main.js gira o grupo devagar (deriva drift).
  const clouds = new THREE.Group();
  const cloudGeo = new THREE.SphereGeometry(1, 10, 8);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 1, flatShading: true, emissive: 0xbdd3ff, emissiveIntensity: 0.6
  });
  // Nuvens do estádio desligadas nesta direção de arte: o céu é espacial.
  for (let i = 0; i < 0; i++) {
    const cloud = new THREE.Group();
    const puffs = 3 + (i % 3);
    for (let j = 0; j < puffs; j++) {
      const puff = new THREE.Mesh(cloudGeo, cloudMat);
      puff.position.set(j * 1.5 - puffs * 0.7, (j % 2) * 0.3, ((j % 3) - 1) * 0.5);
      puff.scale.set(2.1 - j * 0.25, 0.75, 1.25);
      cloud.add(puff);
    }
    const angle = (i / 10) * Math.PI * 2 + i * 0.37;
    const radius = 62 + (i % 4) * 9;
    cloud.position.set(Math.cos(angle) * radius, 17 + (i % 5) * 3.2, Math.sin(angle) * radius);
    cloud.scale.setScalar(1.6 + (i % 3) * 0.5);
    clouds.add(cloud);
  }
  group.add(clouds);

  const halfW = ARENA.halfW;
  const halfL = ARENA.halfL;

  // ---------- Plataforma ----------
  const platform = new THREE.Mesh(
    new THREE.BoxGeometry(halfW * 2, ARENA.thickness, halfL * 2),
    new THREE.MeshStandardMaterial({ color: 0x0d1d31, roughness: 0.82, metalness: 0.22 })
  );
  // Topo rebaixado: os painéis dinâmicos formam o piso de verdade; quando um
  // some, o buraco lê como vazio em vez de revelar esta caixa como chão.
  platform.position.y = -0.6 - ARENA.thickness / 2;
  platform.receiveShadow = true;
  group.add(platform);

  // ---------- Piso da plataforma (5 × 8 painéis fixos) ----------
  // Piso azul-escuro limpo e sempre sólido: os painéis são só o acabamento do
  // topo (a 0,006 m) e não caem nem piscam — a grade neon roxa corre por cima.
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
        color: 0x0d1d31, roughness: 0.55, metalness: 0.28,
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
  const gridMat = new THREE.LineBasicMaterial({ color: 0x9d4edd, transparent: true, opacity: 0.78 });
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

  // Cantos com torres de energia: coluna neon descendo do canto externo da
  // plataforma até o vazio, cap superior e um feixe de luz subindo — escala de
  // arena oficial sem entrar na pista.
  const towerGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0x9fdcff).multiplyScalar(1.35),
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const mat = sz < 0 ? pinkMat : limeMat;
      const cx = sx * (halfW + 0.34);
      const cz = sz * (halfL + 0.34);
      const towerH = 6.6;
      group.add(edgeStrip(0.26, towerH, 0.26, cx, -towerH / 2 - 0.08, cz, mat));
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.52), mat);
      cap.position.set(cx, 0.14, cz);
      group.add(cap);
      // Feixe vertical fino e aditivo: lê como torre de iluminação de longe.
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.6, 0.1), towerGlowMat);
      glow.position.set(cx, 2.2, cz);
      group.add(glow);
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

  // ---------- Estrelas do céu espacial ----------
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
      color: 0x9fdcff, size: 0.62, transparent: true, opacity: 0.85, depthWrite: false, fog: false
    })
  );
  group.add(stars);

  // ---------- Feixes de laser cruzados no céu ----------
  // Barras finas aditivas verdes/ciano atravessando o espaço acima da arena;
  // o main.js oscila o ângulo de cada uma via updateSkyLasers(t).
  const skyLasers = new THREE.Group();
  const beamGeo = new THREE.BoxGeometry(1, 1, 1);
  const beamMats = [0x52ff4d, 0x2ee6ff].map(
    (c) => new THREE.MeshBasicMaterial({
      color: new THREE.Color(c).multiplyScalar(1.5),
      transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false
    })
  );
  const skyBeams = [];
  for (let i = 0; i < 6; i++) {
    const beam = new THREE.Mesh(beamGeo, beamMats[i % 2]);
    beam.scale.set(90 + (i % 3) * 25, 0.16, 0.16);
    beam.position.set(((i % 3) - 1) * 12, 15 + i * 2, -38 - i * 4);
    beam.rotation.z = (i % 2 === 0 ? 1 : -1) * (0.42 + (i % 3) * 0.12);
    beam.rotation.y = ((i % 3) - 1) * 0.22;
    beam.userData.baseZ = beam.rotation.z;
    beam.userData.phase = i * 1.37;
    beam.renderOrder = 1;
    skyBeams.push(beam);
    skyLasers.add(beam);
  }
  group.add(skyLasers);

  function updateSkyLasers(t) {
    for (const beam of skyBeams) {
      beam.rotation.z = beam.userData.baseZ + Math.sin(t * 0.45 + beam.userData.phase) * 0.07;
    }
  }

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
  const spot = new THREE.SpotLight(0xffffff, 70, 30, 0.55, 0.7, 1.8);
  spot.position.set(2.5, 6.5, 5);
  spot.target.position.set(0, 1, 0);
  podium.add(spot);
  podium.add(spot.target);
  podium.visible = false;
  group.add(podium);

  // ---------- Arquibancadas flutuantes + torcida ----------
  // Três fileiras em degraus dos dois lados e no fundo, sempre fora dos
  // limites jogáveis. A torcida é UM InstancedMesh (geometria/material
  // compartilhados, cor por instância) pulando via updateCrowd no main.js.
  const standMat = new THREE.MeshStandardMaterial({ color: 0x16294f, roughness: 0.85, metalness: 0.15 });
  const crowdData = [];
  for (const sx of [-1, 1]) {
    for (let tier = 0; tier < 3; tier++) {
      const topY = 0.9 + tier * 1.15;
      const cx = sx * (halfW + 11 + tier * 2.6);
      const slab = new THREE.Mesh(new THREE.BoxGeometry(2.3, topY + 5, halfL * 1.72), standMat);
      slab.position.set(cx, topY - (topY + 5) / 2, 0);
      group.add(slab);
      for (let i = 0; i < 26; i++) {
        crowdData.push({
          x: cx, y: topY + 0.26, z: -halfL * 0.8 + i * ((halfL * 1.6) / 25),
          phase: (i * 1.37 + tier * 2.1) % (Math.PI * 2),
          speed: 4.5 + ((i * 7 + tier * 3) % 5) * 0.5,
          scale: 0.85 + ((i + tier) % 3) * 0.15
        });
      }
    }
  }
  for (let tier = 0; tier < 3; tier++) {
    const topY = 0.9 + tier * 1.15;
    const cz = -(halfL + 11 + tier * 2.6);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(halfW * 1.72, topY + 5, 2.3), standMat);
    slab.position.set(0, topY - (topY + 5) / 2, cz);
    group.add(slab);
    for (let i = 0; i < 20; i++) {
      crowdData.push({
        x: -halfW * 0.8 + i * ((halfW * 1.6) / 19), y: topY + 0.26, z: cz,
        phase: (i * 1.91 + tier * 1.3) % (Math.PI * 2),
        speed: 4.5 + ((i * 5 + tier * 2) % 5) * 0.5,
        scale: 0.85 + ((i + tier) % 3) * 0.15
      });
    }
  }
  const crowdGeo = new THREE.CapsuleGeometry(0.16, 0.22, 3, 8);
  const crowdMat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.05 });
  const crowdMesh = new THREE.InstancedMesh(crowdGeo, crowdMat, crowdData.length);
  const crowdPalette = [0xff5da2, 0xffd166, 0x2ee6ff, 0x52ff4d, 0xff8a3d, 0xb45eff, 0xffffff, 0xff2d6f]
    .map((c) => new THREE.Color(c));
  const crowdDummy = new THREE.Object3D();
  crowdData.forEach((d, i) => {
    crowdDummy.position.set(d.x, d.y, d.z);
    crowdDummy.rotation.set(0, 0, 0);
    crowdDummy.scale.setScalar(d.scale);
    crowdDummy.updateMatrix();
    crowdMesh.setMatrixAt(i, crowdDummy.matrix);
    crowdMesh.setColorAt(i, crowdPalette[i % crowdPalette.length]);
  });
  crowdMesh.instanceMatrix.needsUpdate = true;
  if (crowdMesh.instanceColor) crowdMesh.instanceColor.needsUpdate = true;
  group.add(crowdMesh);

  function updateCrowd(t) {
    for (let i = 0; i < crowdData.length; i++) {
      const d = crowdData[i];
      crowdDummy.position.set(d.x, d.y + Math.abs(Math.sin(t * d.speed + d.phase)) * 0.17, d.z);
      crowdDummy.rotation.set(0, Math.sin(t * 2.4 + d.phase) * 0.18, 0);
      crowdDummy.scale.setScalar(d.scale);
      crowdDummy.updateMatrix();
      crowdMesh.setMatrixAt(i, crowdDummy.matrix);
    }
    crowdMesh.instanceMatrix.needsUpdate = true;
  }

  // Holofotes de estádio nos cantos: poste + cabeça emissiva virada pro centro
  // (só visual — a luz de verdade continua sendo hemi/dir + o spot do pódio).
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x2a3a5c, roughness: 0.6, metalness: 0.4 });
  const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(1.8) });
  const poleGeo = new THREE.CylinderGeometry(0.12, 0.18, 7.5, 8);
  const lampHeadGeo = new THREE.BoxGeometry(1.7, 0.65, 0.28);
  const lampFaceGeo = new THREE.BoxGeometry(1.45, 0.45, 0.08);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.set(sx * (halfW + 11), 3.2, sz * (halfL + 11));
      group.add(pole);
      const head = new THREE.Group();
      head.position.set(sx * (halfW + 11), 7.2, sz * (halfL + 11));
      head.add(new THREE.Mesh(lampHeadGeo, poleMat));
      const face = new THREE.Mesh(lampFaceGeo, lampMat);
      face.position.z = 0.18;
      head.add(face);
      head.lookAt(0, 1.2, 0);
      group.add(head);
    }
  }

  // ---------- Luzes ----------
  const hemi = new THREE.HemisphereLight(0x9fd8ff, 0x2a3a6e, 1.55);
  scene.add(hemi);

  const dir = new THREE.DirectionalLight(0xffe3b3, 2.7);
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
    tiles, tileAt, resetTiles, clouds, updateCrowd, skyLasers, updateSkyLasers
  };
}
