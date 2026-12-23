// Arena: estádio arcade flutuante. Plataforma de painéis chanfrados com
// borda luminosa, céu azul/roxo vibrante, holofotes volumétricos, arquibancadas
// com torcida animada, faixas de advertência e pilares de energia nos cantos.
// Tudo procedural. Retorno/API preservados (tiles, tileAt, resetTiles, clouds,
// updateCrowd, skyLasers, updateSkyLasers, podium, podiumMats, luzes...).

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

// Painel chanfrado: octógono extrudado com bevel. O shape vive em XY; após
// rotateX(-PI/2) o extrude (Z) vira altura (Y) e o shape deita no plano XZ.
function panelGeo(w, d, h, cut, bevel = 0.02) {
  const hw = w / 2;
  const hd = d / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw + cut, -hd);
  s.lineTo(hw - cut, -hd);
  s.lineTo(hw, -hd + cut);
  s.lineTo(hw, hd - cut);
  s.lineTo(hw - cut, hd);
  s.lineTo(-hw + cut, hd);
  s.lineTo(-hw, hd - cut);
  s.lineTo(-hw, -hd + cut);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: h,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 1
  });
  geo.rotateX(-Math.PI / 2);
  // Extrude + bevel ocupa Y de -bevel até h + bevel: recentraliza em 0.
  geo.translate(0, -(h / 2), 0);
  geo.computeBoundingBox();
  return geo;
}

// Listras diagonais de advertência (amarelo/preto) em textura repetível.
function createStripeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#ffd23f';
  g.fillRect(0, 0, 128, 64);
  g.fillStyle = '#17110a';
  for (let i = -64; i < 192; i += 32) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i + 16, 0);
    g.lineTo(i + 48, 64);
    g.lineTo(i + 32, 64);
    g.closePath();
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function buildArena(scene) {
  const group = new THREE.Group();
  scene.add(group);

  // ---------- Céu de estádio (azul → roxo → rosa) ----------
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(240, 32, 18),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: new THREE.Color(0x1440d8) },
        mid: { value: new THREE.Color(0x7a3ff2) },
        bot: { value: new THREE.Color(0xff6bcb) },
        glow: { value: new THREE.Color(0xffe3a8) },
        sunDir: { value: new THREE.Vector3(0.25, 0.12, -1).normalize() }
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
        uniform vec3 glow;
        uniform vec3 sunDir;
        void main() {
          vec3 d = normalize(vPos);
          float h = d.y;
          vec3 c = h > 0.16
            ? mix(mid, top, smoothstep(0.16, 0.78, h))
            : mix(bot, mid, smoothstep(-0.12, 0.16, h));
          // Halo quente de "sol de estádio" logo acima do horizonte.
          float s = max(dot(d, sunDir), 0.0);
          c += glow * (pow(s, 22.0) * 0.55 + pow(s, 4.0) * 0.12);
          gl_FragColor = vec4(c, 1.0);
        }`
    })
  );
  sky.frustumCulled = false;
  group.add(sky);

  // ---------- Nuvens low-poly flutuando ----------
  // O main.js gira o grupo devagar (deriva). Branco-quentes contra o roxo.
  const clouds = new THREE.Group();
  const cloudGeo = new THREE.SphereGeometry(1, 10, 8);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 1, flatShading: true, emissive: 0xffd0f0, emissiveIntensity: 0.55, fog: false
  });
  for (let i = 0; i < 12; i++) {
    const cloud = new THREE.Group();
    const puffs = 3 + (i % 3);
    for (let j = 0; j < puffs; j++) {
      const puff = new THREE.Mesh(cloudGeo, cloudMat);
      puff.position.set(j * 1.5 - puffs * 0.7, (j % 2) * 0.3, ((j % 3) - 1) * 0.5);
      puff.scale.set(2.1 - j * 0.25, 0.75, 1.25);
      cloud.add(puff);
    }
    const angle = (i / 12) * Math.PI * 2 + i * 0.37;
    const radius = 66 + (i % 4) * 10;
    cloud.position.set(Math.cos(angle) * radius, 20 + (i % 5) * 3.6, Math.sin(angle) * radius);
    cloud.scale.setScalar(2.0 + (i % 3) * 0.6);
    clouds.add(cloud);
  }
  group.add(clouds);

  const halfW = ARENA.halfW;
  const halfL = ARENA.halfL;

  // ---------- Plataforma (casco do estádio) ----------
  const platformMat = new THREE.MeshStandardMaterial({
    color: 0x14205a, roughness: 0.6, metalness: 0.35, emissive: 0x0a1240, emissiveIntensity: 0.35
  });
  const platform = new THREE.Mesh(
    new THREE.BoxGeometry(halfW * 2, ARENA.thickness, halfL * 2),
    platformMat
  );
  // O topo fica logo abaixo dos painéis, que formam o piso de verdade.
  platform.position.y = -0.125 - ARENA.thickness / 2;
  platform.receiveShadow = true;
  group.add(platform);

  // Ninho invertido embaixo da plataforma: dá volume de estádio flutuante.
  const hull = new THREE.Mesh(
    new THREE.CylinderGeometry(halfW * 1.42, 1.6, 7.2, 4, 1, false, Math.PI / 4),
    new THREE.MeshStandardMaterial({ color: 0x0c1540, roughness: 0.7, metalness: 0.4 })
  );
  hull.scale.set(1, 1, (halfL / halfW) * 0.98);
  hull.position.y = -0.125 - ARENA.thickness - 3.6;
  group.add(hull);

  // ---------- Piso: 5 × 8 painéis chanfrados com moldura luminosa ----------
  // Cada ladrilho é um Group (painel com bevel + placa de borda neon por
  // baixo); `mat` é o material do painel e mantém emissive/emissiveIntensity
  // para o pulso de estado. `baseY`/`tiltDir` preservados.
  const TILE_COLS = 5;
  const TILE_ROWS = 8;
  const tileW = (halfW * 2) / TILE_COLS;
  const tileD = (halfL * 2) / TILE_ROWS;
  const TILE_Y = -0.05;
  const tileGeo = panelGeo(tileW - 0.08, tileD - 0.08, 0.08, 0.2, 0.016);
  const tileRimGeo = new THREE.BoxGeometry(tileW - 0.02, 0.028, tileD - 0.02);
  const rimMats = [
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0x2ee6ff).multiplyScalar(1.05) }),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff5fc8).multiplyScalar(1.05) })
  ];
  const tileColors = [0x1a2c86, 0x26257e, 0x15327a, 0x2c2a92];
  const tiles = [];
  for (let row = 0; row < TILE_ROWS; row++) {
    for (let col = 0; col < TILE_COLS; col++) {
      const x1 = -halfW + col * tileW;
      const z1 = -halfL + row * tileD;
      const cx = x1 + tileW / 2;
      const cz = z1 + tileD / 2;
      const mat = new THREE.MeshStandardMaterial({
        color: tileColors[(row * 2 + col) % tileColors.length],
        roughness: 0.4,
        metalness: 0.32,
        // Emissivo do painel subiu de 0.35 para 0.46 para compensar a queda da
        // luz global (hemi 1.55→1.0, dir 2.55→1.65): o piso mantém a mesma
        // leitura azul-violeta que tinha antes.
        emissive: 0x0a1a66,
        emissiveIntensity: 0.46
      });
      const mesh = new THREE.Group();
      mesh.position.set(cx, TILE_Y, cz);
      const rim = new THREE.Mesh(tileRimGeo, rimMats[(row + col) % 2]);
      rim.position.y = -0.018;
      const panel = new THREE.Mesh(tileGeo, mat);
      panel.receiveShadow = true;
      mesh.add(rim, panel);
      group.add(mesh);
      tiles.push({
        x1, x2: x1 + tileW, z1, z2: z1 + tileD,
        cx, cz,
        state: 'solid', timer: 0, mesh, mat, baseY: TILE_Y,
        tiltDir: (row + col) % 2 === 0 ? 1 : -1
      });
    }
  }

  // Luzes de balizamento nos cruzamentos da grade (pontos ciano/magenta)
  // ajudam a ler a pista à distância sem custo de luz real.
  const beaconGeo = new THREE.SphereGeometry(0.075, 8, 6);
  const beaconMatA = neon(0x2ee6ff, 1.8);
  const beaconMatB = neon(0xff5fc8, 1.8);
  for (let col = 0; col <= TILE_COLS; col++) {
    for (let row = 0; row <= TILE_ROWS; row++) {
      const b = new THREE.Mesh(beaconGeo, (row + col) % 2 === 0 ? beaconMatA : beaconMatB);
      b.position.set(-halfW + col * tileW, 0.012, -halfL + row * tileD);
      group.add(b);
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
      t.mat.emissive.setHex(0x0a1a66);
      t.mat.emissiveIntensity = 0.46;
    }
  }

  // ---------- Grade ----------
  const gridPts = [];
  const step = 2;
  for (let x = -halfW; x <= halfW; x += step) {
    gridPts.push(x, 0.022, -halfL, x, 0.022, halfL);
  }
  for (let z = -halfL; z <= halfL; z += step) {
    gridPts.push(-halfW, 0.022, z, halfW, 0.022, z);
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
  const gridMat = new THREE.LineBasicMaterial({ color: 0x8fd8ff, transparent: true, opacity: 0.34 });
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
  const pinkMat = neon(0xff2d6f, 1.7);
  const limeMat = neon(0x52ff4d, 1.8);

  const edgeY = 0.055;
  group.add(edgeStrip(halfW * 2 + 0.3, 0.12, 0.28, 0, edgeY, -halfL, pinkMat));
  group.add(edgeStrip(halfW * 2 + 0.3, 0.12, 0.28, 0, edgeY, halfL, pinkMat));
  group.add(edgeStrip(0.28, 0.12, halfL * 2 + 0.3, -halfW, edgeY, 0, pinkMat));
  group.add(edgeStrip(0.28, 0.12, halfL * 2 + 0.3, halfW, edgeY, 0, pinkMat));

  const inset = 0.24;
  const innerY = edgeY + 0.045;
  group.add(edgeStrip(halfW * 2 - inset * 2, 0.085, 0.16, 0, innerY, -halfL + inset, limeMat));
  group.add(edgeStrip(halfW * 2 - inset * 2, 0.085, 0.16, 0, innerY, halfL - inset, limeMat));
  group.add(edgeStrip(0.16, 0.085, halfL * 2 - inset * 2, -halfW + inset, innerY, 0, limeMat));
  group.add(edgeStrip(0.16, 0.085, halfL * 2 - inset * 2, halfW - inset, innerY, 0, limeMat));

  // Faixa lateral neon descendo pelas bordas.
  const sideMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0x2b8fd8).multiplyScalar(1.25),
    transparent: true,
    opacity: 0.8
  });
  group.add(edgeStrip(halfW * 2, 0.14, 0.12, 0, -ARENA.thickness + 0.05 - 0.125, -halfL, sideMat));
  group.add(edgeStrip(halfW * 2, 0.14, 0.12, 0, -ARENA.thickness + 0.05 - 0.125, halfL, sideMat));
  group.add(edgeStrip(0.12, 0.14, halfL * 2, -halfW, -ARENA.thickness + 0.05 - 0.125, 0, sideMat));
  group.add(edgeStrip(0.12, 0.14, halfL * 2, halfW, -ARENA.thickness + 0.05 - 0.125, 0, sideMat));

  // ---------- Faixas de advertência animadas (frente e fundo) ----------
  // Nas faces verticais das bordas z = ±halfL; a textura desliza via
  // updateSkyLasers(t) (offset.x), lendo como esteira de perigo.
  const stripeTex = createStripeTexture();
  stripeTex.repeat.set(10, 1);
  const stripeTexBack = stripeTex.clone();
  stripeTexBack.needsUpdate = true;
  stripeTexBack.repeat.set(10, 1);
  const stripeMats = [
    new THREE.MeshBasicMaterial({ map: stripeTex, color: 0xfff2c0 }),
    new THREE.MeshBasicMaterial({ map: stripeTexBack, color: 0xfff2c0 })
  ];
  const stripeH = 0.36;
  const stripeW = halfW * 2 - 0.4;
  const stripeY = -0.125 - stripeH / 2 - 0.04;
  const stripeFront = new THREE.Mesh(new THREE.BoxGeometry(stripeW, stripeH, 0.06), stripeMats[0]);
  stripeFront.position.set(0, stripeY, halfL + 0.035);
  group.add(stripeFront);
  const stripeBack = new THREE.Mesh(new THREE.BoxGeometry(stripeW, stripeH, 0.06), stripeMats[1]);
  stripeBack.position.set(0, stripeY, -halfL - 0.035);
  group.add(stripeBack);
  // Moldura escura fina acima e abaixo das faixas.
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0d1540, roughness: 0.6, metalness: 0.4 });
  for (const sz of [-1, 1]) {
    for (const dy of [stripeH / 2 + 0.025, -stripeH / 2 - 0.025]) {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(stripeW + 0.12, 0.05, 0.1), frameMat);
      trim.position.set(0, stripeY + dy, sz * (halfL + 0.03));
      group.add(trim);
    }
  }

  // ---------- Cercas de laser laterais ----------
  // Só as laterais têm cerca (encostar elimina; física em main.js). Duas
  // barras horizontais por lado com esfera neon nas extremidades. Basic +
  // bloom; cor saturada com ganho baixo evita lavar para branco.
  const fenceMat = new THREE.MeshBasicMaterial({
    color: 0xff1f3d,
    transparent: true,
    opacity: 0.85,
    depthWrite: false
  });
  const fenceCoreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xff3a3a).multiplyScalar(0.85),
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const fenceHeights = [0.45, 1.15];
  const beamThickness = 0.055;
  const bandLen = (len) => len + 0.2;
  const orbGeo = new THREE.SphereGeometry(0.24, 14, 12);
  const beamGeoShared = new THREE.BoxGeometry(1, 1, 1);

  function addBeam(w, h, d, x, y, z) {
    const beam = new THREE.Mesh(beamGeoShared, fenceMat);
    beam.scale.set(w, h, d);
    beam.position.set(x, y, z);
    group.add(beam);
    const core = new THREE.Mesh(beamGeoShared, fenceCoreMat);
    core.scale.set(w > d ? w * 0.995 : 0.02, 0.018, d > w ? d * 0.995 : 0.02);
    core.position.set(x, y, z);
    group.add(core);
  }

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

  // ---------- Pilares de energia nos 4 cantos ----------
  // Base escalonada, coluna segmentada com anéis neon, núcleo aditivo pulsante
  // (animado em updateSkyLasers), tampa e feixe vertical. Fora da pista.
  const towerGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0x9fdcff).multiplyScalar(1.35),
    transparent: true,
    opacity: 0.32,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });
  const towerMetalMat = new THREE.MeshStandardMaterial({
    color: 0x25346e, roughness: 0.42, metalness: 0.65
  });
  const towerCoreMats = [neon(0xff5fc8, 1.5), neon(0x52ff7a, 1.5)];
  const towerBaseGeo = new THREE.BoxGeometry(0.92, 0.34, 0.92);
  const towerMidGeo = new THREE.BoxGeometry(0.62, 0.42, 0.62);
  const towerSegGeo = new THREE.CylinderGeometry(0.2, 0.24, 2.1, 8);
  const towerCoreGeo = new THREE.CylinderGeometry(0.075, 0.075, 6.4, 8);
  const towerRingGeo = new THREE.TorusGeometry(0.34, 0.055, 8, 20);
  const towerCapGeo = new THREE.BoxGeometry(0.58, 0.3, 0.58);
  const towerOrbGeo = new THREE.SphereGeometry(0.17, 12, 10);
  const towerRings = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const szIdx = sz < 0 ? 0 : 1;
      const coreMat = towerCoreMats[szIdx];
      const edgeMat = sz < 0 ? pinkMat : limeMat;
      const cx = sx * (halfW + 0.52);
      const cz = sz * (halfL + 0.52);
      const pillar = new THREE.Group();
      pillar.position.set(cx, 0, cz);
      pillar.rotation.y = Math.PI / 4;

      const base = new THREE.Mesh(towerBaseGeo, towerMetalMat);
      base.position.y = -0.06;
      base.castShadow = true;
      pillar.add(base);
      const mid = new THREE.Mesh(towerMidGeo, towerMetalMat);
      mid.position.y = 0.28;
      pillar.add(mid);
      const cap = new THREE.Mesh(towerCapGeo, towerMetalMat);
      cap.position.y = 0.72;
      pillar.add(cap);

      for (let s = 0; s < 3; s++) {
        const seg = new THREE.Mesh(towerSegGeo, edgeMat);
        seg.position.y = -1.35 - s * 2.20;
        pillar.add(seg);
        const ring = new THREE.Mesh(towerRingGeo, coreMat);
        ring.position.y = -0.48 - s * 2.20;
        ring.rotation.x = Math.PI / 2;
        pillar.add(ring);
        towerRings.push({ ring, phase: s * 0.9 + sx * 1.1 + szIdx * 2.3 });
      }
      const core = new THREE.Mesh(towerCoreGeo, coreMat);
      core.position.y = -2.6;
      pillar.add(core);

      const orb = new THREE.Mesh(towerOrbGeo, coreMat);
      orb.position.y = 1.08;
      pillar.add(orb);
      const glow = new THREE.Mesh(beamGeoShared, towerGlowMat);
      glow.scale.set(0.1, 4.0, 0.1);
      glow.position.y = 3.1;
      pillar.add(glow);
      group.add(pillar);
    }
  }

  // ---------- Holofotes volumétricos (cones aditivos) ----------
  // Cones abertos saindo dos 4 mastros em direção ao centro; opacidade baixa
  // e sem depthWrite. Oscilam de leve em updateSkyLasers.
  const coneGeo = new THREE.CylinderGeometry(0.22, 4.6, 22, 22, 1, true);
  const coneMats = [
    new THREE.MeshBasicMaterial({
      color: 0x9fe8ff, transparent: true, opacity: 0.055, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, fog: false
    }),
    new THREE.MeshBasicMaterial({
      color: 0xffb3f0, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, fog: false
    })
  ];
  const coneRig = [];
  const upVec = new THREE.Vector3(0, 1, 0);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (halfW + 11);
      const pz = sz * (halfL + 11);
      const cone = new THREE.Mesh(coneGeo, coneMats[sz < 0 ? 1 : 0]);
      const origin = new THREE.Vector3(px, 7.2, pz);
      const target = new THREE.Vector3(sx * -1.2, 0.4, sz * -4.5);
      const dir = target.clone().sub(origin);
      const len = dir.length();
      dir.normalize();
      cone.position.copy(origin).addScaledVector(dir, len * 0.5);
      cone.quaternion.setFromUnitVectors(upVec, dir.clone().negate());
      cone.scale.set(1, len / 22, 1);
      cone.renderOrder = 1;
      group.add(cone);
      coneRig.push({ cone, origin: origin.clone(), target, baseQuat: cone.quaternion.clone(), phase: sx * 0.7 + sz * 1.3 });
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
    new THREE.LineBasicMaterial({ color: 0x3a4fd0, transparent: true, opacity: 0.28 })
  );
  group.add(voidGrid);

  // ---------- Estrelas ----------
  const starCount = 900;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const radius = 70 + Math.random() * 130;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    let y = Math.cos(phi) * radius * 0.7 + 10;
    if (y < 12) y = 12 + Math.random() * 40;
    starPos[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
    starPos[i * 3 + 1] = y;
    starPos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      color: 0xe8f4ff, size: 0.6, transparent: true, opacity: 0.78, depthWrite: false, fog: false
    })
  );
  group.add(stars);

  // ---------- Feixes de laser cruzados no céu ----------
  const skyLasers = new THREE.Group();
  const beamGeo = new THREE.BoxGeometry(1, 1, 1);
  const beamMats = [0xff5fc8, 0x2ee6ff].map(
    (c) => new THREE.MeshBasicMaterial({
      color: new THREE.Color(c).multiplyScalar(1.5),
      transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending, depthWrite: false, fog: false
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
    // Faixas de advertência deslizando em sentidos opostos.
    stripeTex.offset.x = (t * 0.55) % 1;
    stripeTexBack.offset.x = (-t * 0.55) % 1;
    // Anéis dos pilares pulsando.
    for (const r of towerRings) {
      const p = 0.5 + 0.5 * Math.sin(t * 2.6 + r.phase);
      r.ring.scale.setScalar(0.92 + p * 0.16);
    }
    // Holofotes varrendo devagar.
    for (const c of coneRig) {
      const sway = Math.sin(t * 0.35 + c.phase) * 0.12;
      const target = c.target.clone();
      target.x += c.origin.x * sway * 0.35;
      target.z += c.origin.z * sway * 0.35;
      const dir = target.sub(c.origin).normalize();
      c.cone.quaternion.setFromUnitVectors(upVec, dir.negate());
    }
  }

  // ---------- Cidade distante ----------
  const cityMats = [neon(0x2ee6ff, 1.25), neon(0xff5fc8, 1.2), neon(0x8f7bff, 1.2)];
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2 + Math.random() * 0.16;
    const radius = 52 + Math.random() * 46;
    const w = 3 + Math.random() * 6;
    const h = 9 + Math.random() * 30;
    const d = 3 + Math.random() * 6;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: 0x0a1236, roughness: 0.85, metalness: 0.25 })
    );
    body.position.set(x, h / 2 - 12, z);
    group.add(body);

    const capMat = cityMats[i % cityMats.length];
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 1.02, 0.2, d * 1.02), capMat);
    cap.position.set(x, h - 12, z);
    group.add(cap);

    if (i % 3 === 0) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.12, h * 0.7, 0.12), capMat);
      stripe.position.set(x + w / 2, h * 0.4 - 12, z + d / 2);
      group.add(stripe);
    }
  }

  // ---------- Palco da vitrine (lobby) ----------
  // Pódio de dois degraus com bordas luminosas ciano/dourada e SpotLight
  // dedicado. O grupo inteiro (luz inclusa) só aparece no menu; main.js
  // alterna podium.visible.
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
  const stepMat = new THREE.MeshStandardMaterial({ color: 0x1a2c78, roughness: 0.42, metalness: 0.5 });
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
  // Foco do pódio: 70 → 30 e deslocado para cima/trás (z 5 → 3.4). A 7 m com
  // decay 1.8 o valor antigo somava ~0.56 de irradiância frontal no bean do
  // menu, lavando rosto e roupa; 30 mantém o palco aceso sem estourar a skin.
  const spot = new THREE.SpotLight(0xfff6ea, 30, 30, 0.55, 0.7, 1.8);
  spot.position.set(2.0, 6.6, 3.4);
  spot.target.position.set(0, 1, 0);
  podium.add(spot);
  podium.add(spot.target);
  podium.visible = false;
  group.add(podium);

  // ---------- Arquibancadas flutuantes + torcida ----------
  // Três degraus dos dois lados e no fundo. Cada degrau ganha uma fita neon
  // na borda; a torcida é UM InstancedMesh com cor por instância e uma "ola"
  // que viaja ao longo das fileiras (updateCrowd).
  const standMat = new THREE.MeshStandardMaterial({
    color: 0x1c3474, roughness: 0.7, metalness: 0.25, emissive: 0x0a1240, emissiveIntensity: 0.4
  });
  const seatStripMats = [neon(0x2ee6ff, 1.1), neon(0xff5fc8, 1.1), neon(0x8f7bff, 1.15)];
  const crowdData = [];
  for (const sx of [-1, 1]) {
    for (let tier = 0; tier < 3; tier++) {
      const topY = 0.9 + tier * 1.15;
      const cx = sx * (halfW + 11 + tier * 2.6);
      const slab = new THREE.Mesh(new THREE.BoxGeometry(2.3, topY + 5, halfL * 1.72), standMat);
      slab.position.set(cx, topY - (topY + 5) / 2, 0);
      group.add(slab);
      // Fita neon na face interna do degrau (virada para a pista).
      const lipX = cx - sx * 1.17;
      const lip = edgeStrip(0.09, 0.12, halfL * 1.72, lipX, topY - 0.14, 0, seatStripMats[tier]);
      group.add(lip);
      for (let i = 0; i < 28; i++) {
        crowdData.push({
          x: cx - sx * 0.25, y: topY + 0.26, z: -halfL * 0.82 + i * ((halfL * 1.64) / 27),
          phase: (i * 1.37 + tier * 2.1) % (Math.PI * 2),
          wave: -halfL * 0.82 + i * ((halfL * 1.64) / 27),
          tier,
          speed: 4.2 + ((i * 7 + tier * 3) % 5) * 0.5,
          scale: 0.85 + ((i + tier) % 3) * 0.16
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
    const lip = edgeStrip(halfW * 1.72, 0.12, 0.09, 0, topY - 0.14, cz + 1.17, seatStripMats[tier]);
    group.add(lip);
    for (let i = 0; i < 22; i++) {
      const x = -halfW * 0.82 + i * ((halfW * 1.64) / 21);
      crowdData.push({
        x, y: topY + 0.26, z: cz + 0.25,
        phase: (i * 1.91 + tier * 1.3) % (Math.PI * 2),
        wave: x,
        tier,
        speed: 4.2 + ((i * 5 + tier * 2) % 5) * 0.5,
        scale: 0.85 + ((i + tier) % 3) * 0.16
      });
    }
  }
  const crowdGeo = new THREE.CapsuleGeometry(0.17, 0.24, 3, 8);
  const crowdMat = new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0.05, emissive: 0x1a1a3a, emissiveIntensity: 0.55 });
  const crowdMesh = new THREE.InstancedMesh(crowdGeo, crowdMat, crowdData.length);
  crowdMesh.frustumCulled = false;
  const crowdPalette = [
    0xff5da2, 0xffd166, 0x2ee6ff, 0x52ff4d, 0xff8a3d, 0xb45eff,
    0xffffff, 0xff2d6f, 0x7cffea, 0xffe066, 0x9d7bff, 0x4dff9e
  ].map((c) => new THREE.Color(c));
  const crowdDummy = new THREE.Object3D();
  crowdData.forEach((d, i) => {
    crowdDummy.position.set(d.x, d.y, d.z);
    crowdDummy.rotation.set(0, 0, 0);
    crowdDummy.scale.setScalar(d.scale);
    crowdDummy.updateMatrix();
    crowdMesh.setMatrixAt(i, crowdDummy.matrix);
    crowdMesh.setColorAt(i, crowdPalette[(i * 7 + d.tier * 3) % crowdPalette.length]);
  });
  crowdMesh.instanceMatrix.needsUpdate = true;
  if (crowdMesh.instanceColor) crowdMesh.instanceColor.needsUpdate = true;
  group.add(crowdMesh);

  // Bastões de luz da torcida: outro InstancedMesh aditivo que sobe junto com
  // a "ola", acima de cada cabeça.
  const stickGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.5, 6);
  const stickMat = new THREE.MeshBasicMaterial({
    color: 0xffffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending,
    depthWrite: false, fog: false, vertexColors: false
  });
  const stickMesh = new THREE.InstancedMesh(stickGeo, stickMat, crowdData.length);
  stickMesh.frustumCulled = false;
  const stickDummy = new THREE.Object3D();
  const stickPalette = [new THREE.Color(0x2ee6ff), new THREE.Color(0xff5fc8), new THREE.Color(0xffe066), new THREE.Color(0x7cff9e)];
  crowdData.forEach((d, i) => {
    stickDummy.position.set(d.x, d.y + 0.35, d.z);
    stickDummy.scale.setScalar(d.scale);
    stickDummy.updateMatrix();
    stickMesh.setMatrixAt(i, stickDummy.matrix);
    stickMesh.setColorAt(i, stickPalette[i % stickPalette.length]);
  });
  stickMesh.instanceMatrix.needsUpdate = true;
  if (stickMesh.instanceColor) stickMesh.instanceColor.needsUpdate = true;
  group.add(stickMesh);

  function updateCrowd(t) {
    for (let i = 0; i < crowdData.length; i++) {
      const d = crowdData[i];
      // Onda viajando pela fileira + pulinho individual.
      const wave = Math.max(0, Math.sin(t * 2.6 - d.wave * 0.28 - d.tier * 0.7));
      const hop = Math.abs(Math.sin(t * d.speed + d.phase)) * 0.14;
      const lift = wave * 0.22 + hop;
      crowdDummy.position.set(d.x, d.y + lift, d.z);
      crowdDummy.rotation.set(0, Math.sin(t * 2.4 + d.phase) * 0.22, 0);
      crowdDummy.scale.setScalar(d.scale);
      crowdDummy.updateMatrix();
      crowdMesh.setMatrixAt(i, crowdDummy.matrix);

      stickDummy.position.set(d.x + Math.sin(t * 3.1 + d.phase) * 0.16, d.y + 0.42 + lift * 1.5, d.z);
      stickDummy.rotation.set(Math.sin(t * 4 + d.phase) * 0.4, 0, Math.cos(t * 3.3 + d.phase) * 0.5);
      stickDummy.scale.setScalar(d.scale * (0.8 + wave * 0.4));
      stickDummy.updateMatrix();
      stickMesh.setMatrixAt(i, stickDummy.matrix);
    }
    crowdMesh.instanceMatrix.needsUpdate = true;
    stickMesh.instanceMatrix.needsUpdate = true;
  }

  // ---------- Mastros de holofote nos cantos ----------
  // Poste + cabeça com 3 lentes emissivas viradas pro centro (visual; a luz
  // real continua sendo hemi/dir + spot do pódio).
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x2c3c7a, roughness: 0.5, metalness: 0.55 });
  const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(1.7) });
  const poleGeo = new THREE.CylinderGeometry(0.14, 0.22, 8.2, 10);
  const poleFootGeo = new THREE.CylinderGeometry(0.46, 0.62, 0.5, 12);
  const lampHeadGeo = new THREE.BoxGeometry(1.9, 0.7, 0.3);
  const lampFaceGeo = new THREE.BoxGeometry(0.42, 0.42, 0.09);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (halfW + 11);
      const pz = sz * (halfL + 11);
      const foot = new THREE.Mesh(poleFootGeo, poleMat);
      foot.position.set(px, -2.9, pz);
      group.add(foot);
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.set(px, 3.2, pz);
      group.add(pole);
      const head = new THREE.Group();
      head.position.set(px, 7.4, pz);
      head.add(new THREE.Mesh(lampHeadGeo, poleMat));
      for (const lx of [-0.58, 0, 0.58]) {
        const face = new THREE.Mesh(lampFaceGeo, lampMat);
        face.position.set(lx, 0, 0.17);
        head.add(face);
      }
      head.lookAt(0, 1.2, 0);
      group.add(head);
    }
  }

  // ---------- Luzes ----------
  // Calibragem para os beans toon (MeshToonMaterial, três bandas 0.32/0.68/0.90):
  // - hemi 1.55 → 1.0: o preenchimento azul sozinho somava ~0.5/π no branco.
  // - dir 2.55 → 1.65 e mais zenital ((11,26,14) → (11,28,8)): o vetor antigo
  //   tinha 0.44 em +Z (lado da câmera), então a face visível caía no degrau
  //   cheio (1.0) e saturava; agora cai no degrau do meio (0.68) e o topo
  //   recebe o degrau de luz — volume em três tons sem iluminação frontal
  //   excessiva. A componente X (0.354) continua passando de 1/3, então o lado
  //   direito segue no degrau claro e o esquerdo no escuro.
  // - pontuais 130 → 42 e 1 m mais altas: realce de canto sem tingir os beans.
  // A arena em si não depende só destas luzes (bordas neon, beacons, céu e
  // painéis são Basic/emissivos); só o piso reagia à luz e foi compensado no
  // emissivo do painel (0.35 → 0.46).
  const hemi = new THREE.HemisphereLight(0x9fd8ff, 0x3a3a8e, 1.0);
  scene.add(hemi);

  const dir = new THREE.DirectionalLight(0xffe6c4, 1.65);
  dir.position.set(11, 28, 8);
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
  dir.shadow.radius = 3;
  dir.target.position.set(0, 0, 0);
  scene.add(dir.target);
  scene.add(dir);

  const pink = new THREE.PointLight(0xff5fc8, 42, 64, 2);
  pink.position.set(-16, 8, -15);
  scene.add(pink);

  const cyan = new THREE.PointLight(0x2ee6ff, 42, 64, 2);
  cyan.position.set(17, 8, 12);
  scene.add(cyan);

  return {
    group, platform, hemi, dir, pink, cyan, gridMat, fenceMat, fenceCoreMat,
    podium, podiumMats: [podiumOuterMat, podiumGoldMat, podiumDiscMat],
    tiles, tileAt, resetTiles, clouds, updateCrowd, skyLasers, updateSkyLasers,
    stripeTex, stripeMats
  };
}
