// Sistema de partículas 3D em pool fixo. Sem alocação por frame e sem fade
// por opacidade (o material é compartilhado por cor; o tamanho encolhe).

import * as THREE from 'three';

const CHUNK_GEO = new THREE.BoxGeometry(1, 1, 1);

export function createParticles(scene) {
  const pool = [];
  const matSolid = new Map();
  const matGlow = new Map();

  // Densidade do perfil gráfico: em BAIXO cada emissão só passa com 45% de
  // chance, o que reduz a contagem sem tocar na lógica dos efeitos.
  let density = 1;

  function material(hex, glow) {
    const cache = glow ? matGlow : matSolid;
    let mat = cache.get(hex);
    if (!mat) {
      mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(hex).multiplyScalar(glow ? 1.8 : 1.05),
        transparent: glow,
        opacity: glow ? 0.9 : 1,
        blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending,
        depthWrite: !glow,
        fog: true
      });
      cache.set(hex, mat);
    }
    return mat;
  }

  // Pool maior: pulo, dash, aterrissagem e quebra agora emitem mais lascas e
  // faíscas ao mesmo tempo; 440 evita reciclar partículas ainda vivas.
  const MAX = 440;
  for (let i = 0; i < MAX; i++) {
    const mesh = new THREE.Mesh(CHUNK_GEO, material(0xffffff, false));
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    pool.push({
      mesh,
      active: false,
      life: 0,
      max: 1,
      size: 0.15,
      grav: -18,
      drag: 1.2,
      spin: new THREE.Vector3(),
      vel: new THREE.Vector3()
    });
  }

  let cursor = 0;

  function emit(x, y, z, hex, opts = {}) {
    if (density < 1 && Math.random() > density) return;

    const p = pool[cursor];
    cursor = (cursor + 1) % MAX;

    p.active = true;
    p.life = opts.life ?? 0.8;
    p.max = p.life;
    p.size = opts.size ?? 0.16;
    p.grav = opts.grav ?? -18;
    p.drag = opts.drag ?? 1.4;

    p.mesh.material = material(hex, !!opts.glow);
    p.mesh.position.set(x, y, z);
    p.mesh.rotation.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
    p.mesh.scale.setScalar(p.size);
    p.mesh.visible = true;

    const speed = opts.speed ?? 5;
    const up = opts.up ?? 5;
    p.vel.set(
      (Math.random() * 2 - 1) * speed + (opts.vx || 0),
      Math.random() * up + (opts.vy || 0),
      (Math.random() * 2 - 1) * speed + (opts.vz || 0)
    );
    p.spin.set(
      (Math.random() * 2 - 1) * 9,
      (Math.random() * 2 - 1) * 9,
      (Math.random() * 2 - 1) * 9
    );
  }

  function burst(pos, hex, count, opts = {}) {
    for (let i = 0; i < count; i++) {
      emit(pos.x, pos.y, pos.z, hex, opts);
    }
  }

  function dust(pos, count = 6, hex = 0x9fd8ff) {
    for (let i = 0; i < count; i++) {
      emit(pos.x, pos.y + 0.08, pos.z, hex, {
        speed: 1.8,
        up: 1.2,
        grav: -2.5,
        drag: 3.2,
        life: 0.45 + Math.random() * 0.25,
        size: 0.1 + Math.random() * 0.08,
        glow: true
      });
    }
  }

  // Rastro curto do dash: partículas sem gravidade puxadas para trás.
  function dashTrail(x, y, z, hex, dx, dz, count = 3) {
    for (let i = 0; i < count; i++) {
      emit(x - dx * Math.random() * 0.35, y + (Math.random() - 0.35) * 0.55, z - dz * Math.random() * 0.35, hex, {
        speed: 0.22,
        up: 0.25,
        grav: 0,
        drag: 7.5,
        life: 0.16 + Math.random() * 0.14,
        size: 0.06 + Math.random() * 0.08,
        glow: true,
        vx: -dx * (1.6 + Math.random() * 1.6),
        vz: -dz * (1.6 + Math.random() * 1.6)
      });
    }
  }

  // Estilhaços de vidro: lascas maiores, com gravidade e rotação.
  function shards(pos, hex, count = 16) {
    for (let i = 0; i < count; i++) {
      emit(pos.x, pos.y, pos.z, hex, {
        speed: 6.8,
        up: 7.5,
        grav: -24,
        drag: 0.8,
        life: 0.75 + Math.random() * 0.55,
        size: 0.12 + Math.random() * 0.14,
        glow: false
      });
    }
  }

  function update(dt) {
    for (const p of pool) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      p.vel.y += p.grav * dt;
      p.vel.multiplyScalar(Math.exp(-p.drag * dt));
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.spin.x * dt;
      p.mesh.rotation.y += p.spin.y * dt;
      p.mesh.rotation.z += p.spin.z * dt;

      const t = p.life / p.max;
      p.mesh.scale.setScalar(p.size * (0.35 + t * 0.9));
    }
  }

  function clear() {
    for (const p of pool) {
      p.active = false;
      p.mesh.visible = false;
    }
  }

  function activeCount() {
    let n = 0;
    for (const p of pool) if (p.active) n++;
    return n;
  }

  function setDensity(value) {
    density = Math.max(0, Math.min(1, value));
  }

  return { burst, dust, emit, dashTrail, shards, update, clear, activeCount, setDensity };
}
