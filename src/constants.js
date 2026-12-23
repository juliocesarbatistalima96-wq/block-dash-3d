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
  // Altura da caixa de colisão do corpo (1 cm abaixo da altura visual de 1,15):
  // fonte única para física e depenetração remota. Não duplicar o literal.
  bodyH: 1.14,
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

// Skins completas estilo Stumble Guys, todas liberadas desde a onda 1
// (unlockWave: 1 = equipável já de cara; tier é a raridade exibida na
// vitrine). Campos visuais: body = pele/cabeça, shirt = camisa/armadura,
// pants = calça, shoes = tênis (e luvas), trail = rastro do dash,
// hat/back = acessórios 3D de cabeça/costas definidos em character.js.
export const PLAYER_SKINS = [
  { id: 'cyan', name: 'STREET BLUE', tier: 'COMUM', unlockWave: 1, body: 0xffd2b3, shirt: 0x2ee6ff, pants: 0xeaf6ff, shoes: 0x0891b8, trail: 0x8ceeff, hat: 'cap', back: null },
  { id: 'ninja', name: 'NINJA SOMBRIO', tier: 'RARO', unlockWave: 1, body: 0x1b202c, shirt: 0x141822, pants: 0x0f121a, shoes: 0xff2d6f, trail: 0xff5e8a, hat: 'ninja', back: 'katana' },
  { id: 'cyber', name: 'CYBER BOT', tier: 'RARO', unlockWave: 1, body: 0xb8d4e3, shirt: 0x0e3b52, pants: 0x243447, shoes: 0x2ee6ff, trail: 0x4bd6ff, hat: 'visor', back: 'jetpack' },
  { id: 'knight', name: 'CAVALEIRO', tier: 'ÉPICO', unlockWave: 1, body: 0xcfd8e3, shirt: 0xffc23a, pants: 0x4a5568, shoes: 0xd97706, trail: 0xffd166, hat: 'knight', back: 'shield' },
  { id: 'astro', name: 'ASTRONAUTA', tier: 'ÉPICO', unlockWave: 1, body: 0xf1f5f9, shirt: 0x9d4edd, pants: 0xe2e8f0, shoes: 0x7c3aed, trail: 0xc06bff, hat: 'astro', back: 'jetpack' },
  { id: 'dragon', name: 'DRAGÃO NEON', tier: 'LENDÁRIO', unlockWave: 1, body: 0x1a1625, shirt: 0xff2638, pants: 0x110e1b, shoes: 0xff6b35, trail: 0xff2d6f, hat: 'horns', back: 'wings' },
  { id: 'king', name: 'REI SUPREMO', tier: 'MÍTICO', unlockWave: 1, body: 0xffd6b8, shirt: 0xffd166, pants: 0x7f1d1d, shoes: 0xf59e0b, trail: 0xffe066, hat: 'crown', back: 'cape' },
  { id: 'pirate', name: 'PIRATA NEON', tier: 'RARO', unlockWave: 1, body: 0xf4c29f, shirt: 0xb91c1c, pants: 0x1e293b, shoes: 0x0f172a, trail: 0xff5e7a, hat: 'pirate', back: 'katana' },
  { id: 'samurai', name: 'SAMURAI', tier: 'ÉPICO', unlockWave: 1, body: 0xffd2b3, shirt: 0xdc2626, pants: 0x18181b, shoes: 0xfbbf24, trail: 0xff3d6e, hat: 'samurai', back: 'katana' },
  { id: 'wizard', name: 'MAGO ARCANA', tier: 'ÉPICO', unlockWave: 1, body: 0xe2e8f0, shirt: 0x6d28d9, pants: 0x3b0764, shoes: 0xa855f7, trail: 0xc06bff, hat: 'wizard', back: 'cape' },
  { id: 'yeti', name: 'YETI ÁRTICO', tier: 'LENDÁRIO', unlockWave: 1, body: 0xf8fafc, shirt: 0xe0f2fe, pants: 0x38bdf8, shoes: 0x0284c7, trail: 0x7dd3fc, hat: 'yeti', back: null },
  { id: 'thunder', name: 'DEUS DO TROVÃO', tier: 'MÍTICO', unlockWave: 1, body: 0xffedd5, shirt: 0xfef08a, pants: 0x1d4ed8, shoes: 0xf59e0b, trail: 0x38bdf8, hat: 'halo', back: 'wings' }
];

// Paleta dos bots offline: mesmas peças completas, distribuídas em rodízio
// na criação dos 15 bots para a arena parecer uma partida cheia de gente.
export const BOT_SKINS = [
  { id: 'bot-crimson', name: 'BOT CRIMSON', tier: 'COMUM', unlockWave: 1, body: 0xffb3ba, shirt: 0xe63946, pants: 0x1d3557, shoes: 0xffd60a, trail: 0xff5e8a, hat: 'cap', back: null },
  { id: 'bot-mint', name: 'BOT MINT', tier: 'COMUM', unlockWave: 1, body: 0xc8f7dc, shirt: 0x2ec4b6, pants: 0x123332, shoes: 0xeaffea, trail: 0x4bffb0, hat: 'visor', back: 'jetpack' },
  { id: 'bot-grape', name: 'BOT GRAPE', tier: 'RARO', unlockWave: 1, body: 0xe0aaff, shirt: 0x7b2cbf, pants: 0x240046, shoes: 0xff70a6, trail: 0xc06bff, hat: 'horns', back: 'wings' },
  { id: 'bot-forest', name: 'BOT FOREST', tier: 'RARO', unlockWave: 1, body: 0xb7e4c7, shirt: 0x2d6a4f, pants: 0x081c15, shoes: 0xd8f3dc, trail: 0x52b788, hat: 'ninja', back: 'katana' },
  { id: 'bot-steel', name: 'BOT STEEL', tier: 'ÉPICO', unlockWave: 1, body: 0xdfe6ee, shirt: 0x8d99ae, pants: 0x2b2d42, shoes: 0xef233c, trail: 0x9bb7d4, hat: 'knight', back: 'shield' },
  { id: 'bot-bubble', name: 'BOT BUBBLE', tier: 'ÉPICO', unlockWave: 1, body: 0xffd6e0, shirt: 0xff70a6, pants: 0xffffff, shoes: 0x9d4edd, trail: 0xffb3d9, hat: 'astro', back: 'jetpack' },
  { id: 'bot-sunset', name: 'BOT SUNSET', tier: 'LENDÁRIO', unlockWave: 1, body: 0xffc078, shirt: 0xff8500, pants: 0x3a0ca3, shoes: 0xf72585, trail: 0xff9e5e, hat: 'cap', back: 'wings' },
  { id: 'bot-royal', name: 'BOT ROYAL', tier: 'MÍTICO', unlockWave: 1, body: 0xffe5b4, shirt: 0x3a86ff, pants: 0x8338ec, shoes: 0xffbe0b, trail: 0xffd166, hat: 'crown', back: 'cape' },
  { id: 'bot-pirate', name: 'BOT PIRATE', tier: 'RARO', unlockWave: 1, body: 0xf4c29f, shirt: 0xb91c1c, pants: 0x1e293b, shoes: 0x0f172a, trail: 0xff5e7a, hat: 'pirate', back: 'katana' },
  { id: 'bot-samurai', name: 'BOT SAMURAI', tier: 'ÉPICO', unlockWave: 1, body: 0xffd2b3, shirt: 0xdc2626, pants: 0x18181b, shoes: 0xfbbf24, trail: 0xff3d6e, hat: 'samurai', back: 'katana' },
  { id: 'bot-wizard', name: 'BOT WIZARD', tier: 'ÉPICO', unlockWave: 1, body: 0xe2e8f0, shirt: 0x6d28d9, pants: 0x3b0764, shoes: 0xa855f7, trail: 0xc06bff, hat: 'wizard', back: 'cape' },
  { id: 'bot-yeti', name: 'BOT YETI', tier: 'LENDÁRIO', unlockWave: 1, body: 0xf8fafc, shirt: 0xe0f2fe, pants: 0x38bdf8, shoes: 0x0284c7, trail: 0x7dd3fc, hat: 'yeti', back: null },
  { id: 'bot-thunder', name: 'BOT THUNDER', tier: 'MÍTICO', unlockWave: 1, body: 0xffedd5, shirt: 0xfef08a, pants: 0x1d4ed8, shoes: 0xf59e0b, trail: 0x38bdf8, hat: 'halo', back: 'wings' }
];
