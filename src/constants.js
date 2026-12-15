// Constantes de mundo, física e progressão de ondas.
// Unidade: 1 = 1 metro. Y é para cima. As paredes vêm de -Z em direção a +Z.

export const ARENA = {
  halfW: 11,          // metade da largura (x): -11..11
  halfL: 22,          // metade do comprimento (z): -22..22
  thickness: 0.9,
  spawnZ: -27,        // paredes nascem fora da plataforma
  despawnZ: 27        // e são removidas depois de passar
};

// Personagem: 1.15 de altura, raio 0.42.
export const PHYS = {
  gravity: -30,
  killY: -6,
  // Queda mais firme: acelera o corpo enquanto desce, sem mudar o pulo.
  fallMultiplier: 1.6,
  // Caixas de colisão: 12% menores para matar o encostão fantasma; no dash a
  // caixa de bloco quebrável cresce um pouco (hitbox frontal generosa).
  hitInset: 0.88,
  dashHitInset: 1.1,
  player: {
    radius: 0.42, height: 1.15, speed: 7.6,
    accelGround: 16, accelAir: 6,
    // Pulo 12.2 = ápice de 2.48 m; com coyote 0.18 o pulo sai mesmo saindo da
    // borda um pouco depois do pé deixar o chão (recuperação na borda traseira).
    jump: 12.2, coyote: 0.18, jumpBuffer: 0.1
  },
  bot: {
    radius: 0.42, height: 1.15, speed: 6.6,
    accelGround: 14, accelAir: 5,
    jump: 11.0, coyote: 0.08
  },
  // Alcance do dash = speed * time = 5.04 m: sobra para voltar de fora da borda
  // traseira por cima de parede baixa (1.0 m de topo) sem cair no vazio.
  dash: {
    speed: 21,
    time: 0.24,
    cooldown: 0.85
  },
  // Colisão jogador x bots: separação mínima e impulso de empurrão.
  collide: {
    radius: 0.42,
    gap: 0.03,
    dashImpulse: 6.4,
    normalImpulse: 1.8
  },
  // Espinhos: empurram e atordoam em vez de matar. Só o vazio e o laser matam.
  hazard: {
    knockZ: 6.5,       // impulso para trás, somado à velocidade da parede
    knockY: 6.5,       // "um pouco para cima" (~0,7 m de subida)
    stun: 0.5,         // sem controle por meio segundo
    cooldown: 0.9      // evita re-trigger enquanto o corpo ainda sobrepõe
  }
};

export const WAVE = {
  perWave: 5,          // 5 padrões = 1 onda
  baseSpeed: 6.4,
  speedPerWave: 0.72,
  // Teto jogável: 21 u/s (~4x a largada). Atingido na onda 22.
  maxSpeed: 21,
  baseGap: 2.9,        // segundos entre padrões
  gapPerWave: 0.075,
  minGap: 1.18,
  firstDelay: 2.8,
  // Curva de entrada: ondas 1-3 rodam a 82% da velocidade e com 12% mais
  // intervalo; das ondas 4 a 8 o fator volta suave aos valores originais.
  earlySpeedFactor: 0.82,
  earlyGapFactor: 1.12,
  easeWaves: 3,
  rampEndWave: 8
};

// Fator de ritmo por onda. Puro: sem THREE, sem estado. Onda 1-3 = entrada
// fácil, 4-8 = transição suave (smoothstep), 9+ = curva original.
export function wavePace(wave) {
  if (wave > WAVE.rampEndWave) return { speedFactor: 1, gapFactor: 1 };
  if (wave <= WAVE.easeWaves) {
    return { speedFactor: WAVE.earlySpeedFactor, gapFactor: WAVE.earlyGapFactor };
  }
  const t = (wave - WAVE.easeWaves) / (WAVE.rampEndWave - WAVE.easeWaves);
  const s = t * t * (3 - 2 * t);
  return {
    speedFactor: WAVE.earlySpeedFactor + (1 - WAVE.earlySpeedFactor) * s,
    gapFactor: WAVE.earlyGapFactor + (1 - WAVE.earlyGapFactor) * s
  };
}

export const PALETTE = {
  bg: 0x05070f,
  fog: 0x070b16,
  platform: 0x0a1424,
  platformTop: 0x0d1c30,
  grid: 0x1b5c78,
  edge: 0x2ee6ff,
  edgeAccent: 0xff2d6f,
  wall: 0x2fd2ff,
  wallHigh: 0x3fa8ff,
  breakable: 0xffc23a,
  hazard: 0xff2638,
  laser: 0xff2d6f,
  player: 0xe8fbff,
  shadow: 0x000000
};

export const BOT_COLORS = [
  0xff5e7a, 0xffb547, 0xffe45e, 0x9dff6b, 0x4bffb0,
  0x4bd6ff, 0x4b8cff, 0x7d6bff, 0xc06bff, 0xff6bd6,
  0xff8f5e, 0xb4ff3d, 0x3de8d0, 0x6b9bff, 0xff3d5a
];

export const STORAGE = {
  bestTime: 'blockdash3d.bestTime',
  bestWave: 'blockdash3d.bestWave',
  selectedSkin: 'blockdash3d.selectedSkin',
  quality: 'blockdash3d.quality',
  botBrain: 'blockdash_bot_brain_v1'
};

// Skins do jogador. Desbloqueio é permanente: unlockWave é comparado com o
// recorde de ondas (bestWave) salvo em localStorage. body = cor do corpo,
// belt = faixa neon e rastro do dash = trail. hat = acessório procedural
// (null = nenhum; 'crown' = coroa do REI NEON, construída em character.js).
export const PLAYER_SKINS = [
  { id: 'cyan', name: 'CIANO PADRÃO', unlockWave: 1, body: 0x74dcff, belt: 0x2ee6ff, trail: 0x8ceeff, hat: null },
  { id: 'crimson', name: 'RUBI NEON', unlockWave: 3, body: 0xff3d6e, belt: 0xff9ec7, trail: 0xff5e8a, hat: null },
  { id: 'emerald', name: 'ESMERALDA', unlockWave: 5, body: 0x2ee89e, belt: 0xa7ffeb, trail: 0x4bffb0, hat: null },
  { id: 'gold', name: 'OURO PURO', unlockWave: 8, body: 0xffc23a, belt: 0xfff3c4, trail: 0xffd166, hat: null },
  { id: 'violet', name: 'PLASMA ROXO', unlockWave: 12, body: 0xb45eff, belt: 0xf0c4ff, trail: 0xc06bff, hat: null },
  { id: 'obsidian', name: 'OBSIDIANA', unlockWave: 16, body: 0x1a2234, belt: 0xff2d6f, trail: 0xff2d6f, hat: null },
  { id: 'king', name: 'REI NEON', unlockWave: 20, body: 0xffd166, belt: 0x2ee6ff, trail: 0xffe066, hat: 'crown' }
];
