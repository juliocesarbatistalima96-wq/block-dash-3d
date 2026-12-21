// Gerador de padrões de onda. Puro dado: nada de THREE aqui.
// Cada caixa é { x, y, z, w, h, d, breakable, hazard, laser, kind } em
// coordenadas locais da parede; o grupo da parede nasce em ARENA.spawnZ e
// anda para +Z. Convenção: z positivo chega antes; z negativo chega depois.

import { ARENA } from './constants.js';

export const PATTERN_INFO = {
  low: { speedMult: 1.0 },
  gap: { speedMult: 1.0 },
  breakable: { speedMult: 0.95 },
  highhole: { speedMult: 0.95 },
  laser: { speedMult: 1.05 },
  double: { speedMult: 0.92 },
  gauntlet: { speedMult: 0.9 },
  glassgate: { speedMult: 0.9 },
  spikes: { speedMult: 0.95 },
  hazardgate: { speedMult: 0.92 },
  trampoline: { speedMult: 0.92 },
  slalom: { speedMult: 0.96 },
  sliding: { speedMult: 0.94 },
  sweeper: { speedMult: 1.0 },
  // Padrões clássicos do Block Dash: escada mais lenta para dar tempo de subir
  // degrau a degrau e labirinto com folga para cruzar o miolo.
  stairs: { speedMult: 0.9 },
  floatingSpike: { speedMult: 0.92 },
  maze: { speedMult: 0.9 },
  mix: { speedMult: 0.94 },
  skybridge: { speedMult: 0.92 },
  tunnel: { speedMult: 0.9 },
  lasergrid: { speedMult: 1.0 }
};

function box(x1, x2, y1, y2, d, extra = {}) {
  return {
    x: (x1 + x2) / 2,
    y: (y1 + y2) / 2,
    z: extra.z || 0,
    w: Math.abs(x2 - x1),
    h: Math.abs(y2 - y1),
    d,
    breakable: !!extra.breakable,
    hazard: !!extra.hazard,
    laser: !!extra.laser,
    bounce: extra.bounce === true,
    moveX: extra.moveX || 0,
    moveSpeed: extra.moveSpeed || 0,
    movePhase: extra.movePhase || 0,
    moveY: extra.moveY || 0,
    kind: extra.kind || (extra.hazard ? 'hazard' : 'solid')
  };
}

// PRNG determinístico (mulberry32) para o multiplayer: host e clientes
// compartilham a mesma semente no início da partida e cada spawn consome a
// MESMA sequência dos dois lados, então buildPattern(name, wave, rng) gera
// caixas idênticas em todo mundo sem mandar o layout pela rede.
export function createSeededRng(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Padrões pesados: dois deles em sequência imediata é repetição injusta
// (gauntlet → maze → tunnel empilham dash/quebra sem respiro).
const HEAVY_PATTERNS = new Set(['gauntlet', 'maze', 'tunnel']);

export function pickPattern(wave, rng = Math.random, lastPattern = null) {
  const pool = [];
  const add = (name, weight) => {
    for (let i = 0; i < weight; i++) pool.push(name);
  };

  add('low', 4);
  add('gap', 4);
  add('breakable', 3);
  if (wave >= 2) {
    add('highhole', 2);
    add('spikes', 3);
    add('stairs', 2);
  }
  if (wave >= 3) {
    add('laser', 3);
    add('glassgate', 2);
    add('trampoline', 2);
    add('skybridge', 2);
  }
  if (wave >= 4) {
    add('double', 3);
    add('hazardgate', 3);
    add('sliding', 3);
    add('floatingSpike', 2);
    add('tunnel', 2);
  }
  if (wave >= 5) {
    add('mix', 2);
    add('slalom', 2);
    add('maze', 2);
    add('lasergrid', 2);
  }
  if (wave >= 6) add('sweeper', 2);
  if (wave >= 7) add('gauntlet', 2);

  // Repetição injusta: nunca o mesmo padrão duas vezes seguidas e nunca dois
  // pesados (gauntlet/maze/tunnel) colados. O retry consome o MESMO número de
  // sorteios no host e no cliente online — o PRNG semeado continua em fase.
  const unfair = (name) =>
    name === lastPattern || (HEAVY_PATTERNS.has(name) && HEAVY_PATTERNS.has(lastPattern));
  const draw = () => pool[Math.floor(rng() * pool.length)];

  let name = draw();
  for (let tries = 0; tries < 8 && unfair(name); tries++) name = draw();
  if (unfair(name)) {
    const alt = pool.find((n) => !unfair(n));
    if (alt) name = alt;
  }
  return name;
}

export function buildPattern(name, wave, rng = Math.random) {
  const W = ARENA.halfW;
  const boxes = [];
  const speedMult = (PATTERN_INFO[name] || PATTERN_INFO.low).speedMult;

  switch (name) {
    case 'low': {
      const h = Math.min(1.1, 0.85 + Math.max(0, wave - 3) * 0.02);
      boxes.push(box(-W, W, 0, h, 1.7, { kind: 'low' }));
      break;
    }

    case 'gap': {
      const gapW = Math.max(2.35, 3.3 - Math.max(0, wave - 1) * 0.055);
      const twoGaps = wave >= 6;
      const centers = twoGaps
        ? [-W * 0.56, W * 0.56]
        : [(rng() * 2 - 1) * (W - gapW / 2 - 1.2)];

      const sorted = [...centers].sort((a, b) => a - b);
      const edges = [-W];
      for (const c of sorted) {
        edges.push(c - gapW / 2, c + gapW / 2);
      }
      edges.push(W);

      for (let i = 0; i < edges.length; i += 2) {
        const a = edges[i];
        const b = edges[i + 1];
        if (b - a > 0.06) boxes.push(box(a, b, 0, 2.65, 1.55, { kind: 'tall' }));
      }
      break;
    }

    case 'breakable': {
      const cells = 5;
      const cell = (W * 2) / cells;
      for (let i = 0; i < cells; i++) {
        const a = -W + i * cell + 0.02;
        const b = a + cell - 0.04;
        boxes.push(box(a, b, 0, 1.9, 1.9, { breakable: true, kind: 'break' }));
      }
      break;
    }

    case 'highhole': {
      // Vão alto entre a base e o lintel: pule para a fenda (ou suba na base).
      boxes.push(box(-W, W, 0, 1.0, 1.25, { kind: 'holeBottom' }));
      boxes.push(box(-W, W, 2.65, 3.55, 1.15, { kind: 'holeTop' }));
      // Segunda fileira baixa chega depois.
      boxes.push(box(-W, W, 0, 1.05, 1.5, { z: -3.3, kind: 'low' }));
      break;
    }

    case 'laser': {
      boxes.push({
        x: 0,
        y: 0.52,
        z: 0,
        w: W * 2,
        h: 0.2,
        d: 0.45,
        laser: true,
        breakable: false,
        hazard: false,
        kind: 'laser'
      });
      if (wave >= 6) {
        boxes.push({
          x: 0,
          y: 1.5,
          z: -3.4,
          w: W * 2,
          h: 0.18,
          d: 0.45,
          laser: true,
          breakable: false,
          hazard: false,
          kind: 'laserHigh'
        });
      }
      break;
    }

    case 'double': {
      boxes.push(box(-W, W, 0, 0.85, 1.35, { kind: 'low' }));
      boxes.push(box(-W, W, 0, 1.08, 1.35, { z: -2.7, kind: 'low' }));
      break;
    }

    case 'gauntlet': {
      const gapW = Math.max(2.5, 3.2 - Math.max(0, wave - 7) * 0.05);
      const c = (rng() * 2 - 1) * (W - gapW / 2 - 1.4);
      const edges = [-W, c - gapW / 2, c + gapW / 2, W];
      for (let i = 0; i < edges.length; i += 2) {
        const a = edges[i];
        const b = edges[i + 1];
        if (b - a > 0.06) boxes.push(box(a, b, 0, 2.65, 1.5, { kind: 'tall' }));
      }
      boxes.push(box(-W, W, 0, 1.0, 1.5, { z: -3.6, kind: 'low' }));
      break;
    }

    // Parede alta inteira, com janela de bloco dourado no centro.
    // Quem não dá dash no bloco dourado é empurrado para fora da plataforma.
    case 'glassgate': {
      const win = Math.max(3.2, 4.9 - wave * 0.07);
      const half = win / 2;
      boxes.push(box(-W, -half, 0, 2.65, 1.5, { kind: 'tall' }));
      boxes.push(box(-half, half, 0, 2.5, 1.45, { breakable: true, kind: 'break' }));
      boxes.push(box(half, W, 0, 2.65, 1.5, { kind: 'tall' }));
      break;
    }

    // Espinhos vermelhos em faixas chegam primeiro; a parede baixa vem
    // depois, para o jogador desviar no chão e só então pular.
    case 'spikes': {
      const count = wave >= 6 ? 4 : 3;
      const step = (W * 2) / (count + 1);
      for (let i = 0; i < count; i++) {
        const c = -W + step * (i + 1) + (rng() * 2 - 1) * 0.35;
        const w = Math.min(2.4, step * 0.58);
        // 1.02 de altura e 1.15 de profundidade: um pulo bem dado passa por
        // cima; quem atrasa o pulo encosta e é arremessado para trás.
        boxes.push(box(c - w / 2, c + w / 2, 0, 1.02, 1.15, { z: 3.2, hazard: true, kind: 'hazard' }));
      }
      boxes.push(box(-W, W, 0, 0.92, 1.35, { kind: 'low' }));
      break;
    }

    // Parede alta com uma brecha; um bloco vermelho ocupa metade da brecha,
    // deixando um corredor estreito que muda de lado a cada spawn.
    case 'hazardgate': {
      const gapW = Math.max(4.0, 5.0 - wave * 0.035);
      const c = (rng() * 2 - 1) * (W - gapW / 2 - 1.2);
      const edges = [-W, c - gapW / 2, c + gapW / 2, W];
      for (let i = 0; i < edges.length; i += 2) {
        const a = edges[i];
        const b = edges[i + 1];
        if (b - a > 0.06) boxes.push(box(a, b, 0, 2.65, 1.5, { kind: 'tall' }));
      }
      const side = rng() < 0.5 ? -1 : 1;
      const hw = gapW * 0.44;
      const hc = c + side * (gapW / 2 - hw / 2);
      boxes.push(box(hc - hw / 2, hc + hw / 2, 0, 2.6, 1.42, { hazard: true, kind: 'hazard' }));
      break;
    }

    // Trampolim: pad baixo de impulso na frente e parede alta logo atrás.
    // O pad lança o corpo acima da parede; quem desvia do pad não passa.
    case 'trampoline': {
      boxes.push(box(-W, W, 0, 0.35, 1.6, { bounce: true, kind: 'bounce' }));
      boxes.push(box(-W, W, 0, 2.35, 1.5, { z: -3.2, kind: 'tall' }));
      break;
    }

    // Slalom: duas paredes altas em lados opostos, forçando dois desvios em
    // zigue-zague no mesmo espaçamento curto.
    case 'slalom': {
      boxes.push(box(-W, 0.4, 0, 2.65, 1.45, { z: 1.8, kind: 'tall' }));
      boxes.push(box(-0.4, W, 0, 2.65, 1.45, { z: -2.2, kind: 'tall' }));
      break;
    }

    // Parede alta com brecha central; um bloco sólido ou espinho desliza de
    // um lado ao outro na frente da brecha. Ou passa no timing da brecha ou
    // pula o espinho quando ele está baixo.
    case 'sliding': {
      const gapW = Math.max(3.6, 4.8 - Math.max(0, wave - 4) * 0.05);
      const half = gapW / 2;
      boxes.push(box(-W, -half, 0, 2.65, 1.5, { kind: 'tall' }));
      boxes.push(box(half, W, 0, 2.65, 1.5, { kind: 'tall' }));

      const phase = rng() * Math.PI * 2;
      const moving = {
        z: 2.2,
        moveX: 4.5,
        moveSpeed: 2.2,
        movePhase: phase
      };
      if (rng() < 0.5) {
        boxes.push(box(-1.0, 1.0, 0, 2.35, 1.35, { ...moving, kind: 'tall' }));
      } else {
        boxes.push(box(-1.0, 1.0, 0, 1.02, 1.15, { ...moving, hazard: true, kind: 'hazard' }));
      }
      break;
    }

    // Laser horizontal que sobe e desce entre y = 0.45 e y = 1.95 (centro em
    // 1.2 ± 0.75): ora exige pulo, ora passa por baixo de pé.
    case 'sweeper': {
      boxes.push(
        box(-W, W, 1.1, 1.3, 0.45, {
          laser: true,
          moveY: 0.75,
          moveSpeed: 2.6,
          kind: 'laser'
        })
      );
      break;
    }

    // Escadaria: três degraus de largura inteira com 1, 2 e 3 blocos de altura.
    // O degrau baixo fica na frente (z positivo chega antes), então dá para
    // subir degrau a degrau, correr por cima da onda e descer atrás dela. Quem
    // tenta passar reto é empurrado e cai como em qualquer parede.
    case 'stairs': {
      const steps = 3;
      const d = 1.3;
      for (let i = 0; i < steps; i++) {
        const h = i + 1;
        boxes.push(box(-W, W, 0, h, d, { z: 2.2 - i * d, kind: 'tall' }));
      }
      break;
    }

    // Parede alta com vão central e um bloco de espinhos suspenso no meio do
    // vão (y = 1,25..2,65). De pé o corpo (1,14 m) passa por baixo sem tocar;
    // pular sob o bloco dá knockback. Também dá para contornar pelas beiradas
    // do vão, que ficam livres dos dois lados do espinho.
    case 'floatingSpike': {
      const gapW = Math.max(4.4, 5.6 - wave * 0.06);
      const c = (rng() * 2 - 1) * (W - gapW / 2 - 1.2);
      const edges = [-W, c - gapW / 2, c + gapW / 2, W];
      for (let i = 0; i < edges.length; i += 2) {
        const a = edges[i];
        const b = edges[i + 1];
        if (b - a > 0.06) boxes.push(box(a, b, 0, 2.65, 1.5, { kind: 'tall' }));
      }
      const spikeW = gapW * 0.46;
      boxes.push(box(c - spikeW / 2, c + spikeW / 2, 1.25, 2.65, 1.3, { hazard: true, kind: 'hazard' }));
      break;
    }

    // Labirinto: duas paredes altas com passagens rasgadas perto do centro, em
    // lados opostos, e uma fileira de blocos dourados no meio. O miolo é 2,62
    // de altura (acima do ápice do pulo), então a travessia exige dash: entra
    // pela passagem da frente, dash frontal numa célula dourada ou lateral no
    // corredor e sai pela passagem de trás. Sem dash não fecha: a ponta da
    // fileira não dá tempo de cruzar até a passagem oposta.
    case 'maze': {
      const passW = Math.max(3.6, 4.4 - Math.max(0, wave - 5) * 0.05);
      const side = rng() < 0.5 ? 1 : -1;
      const gapX = 2.6 * side;
      const frontA = gapX - passW / 2;
      const frontB = gapX + passW / 2;
      const backA = -frontB;
      const backB = -frontA;
      boxes.push(box(-W, frontA, 0, 2.65, 1.45, { z: 2.6, kind: 'tall' }));
      boxes.push(box(frontB, W, 0, 2.65, 1.45, { z: 2.6, kind: 'tall' }));
      boxes.push(box(-W, backA, 0, 2.65, 1.45, { z: -2.6, kind: 'tall' }));
      boxes.push(box(backB, W, 0, 2.65, 1.45, { z: -2.6, kind: 'tall' }));
      // 2,62 de altura: acima do ápice do pulo (2,48), então o miolo só abre
      // com dash. Três células centrais, no eixo do corredor.
      const cell = 2.2;
      for (let i = -1; i <= 1; i++) {
        boxes.push(
          box(i * cell - cell / 2 + 0.02, i * cell + cell / 2 - 0.02, 0, 2.62, 0.8, {
            breakable: true,
            kind: 'break'
          })
        );
      }
      break;
    }

    // Espinhos chegam primeiro em faixas alternadas; a parede baixa vem
    // depois para fechar o padrão com um pulo.
    case 'mix': {
      const lanes = [-6.6, -2.2, 2.2, 6.6];
      const skip = Math.floor(rng() * lanes.length);
      lanes.forEach((x, i) => {
        if (i === skip) return;
        boxes.push(box(x - 1.05, x + 1.05, 0, 1.04, 1.15, { z: 3.2, hazard: true, kind: 'hazard' }));
      });
      boxes.push(box(-W, W, 0, 0.9, 1.35, { kind: 'low' }));
      break;
    }

    // Ponte do céu: degraus de subida na frente e passarela elevada longa
    // (topo ~2,35) sobre o corredor; espinhos ladeiam a entrada dos degraus.
    // Quem sobe corre por cima da onda inteira; quem fica no chão encara as
    // paredes altas dos lados da passarela.
    case 'skybridge': {
      boxes.push(box(-1.7, 1.7, 0, 0.8, 1.4, { z: 3.4, kind: 'low' }));
      boxes.push(box(-1.7, 1.7, 0, 1.45, 1.4, { z: 2.1, kind: 'low' }));
      boxes.push(box(-1.7, 1.7, 0, 1.95, 1.4, { z: 0.8, kind: 'low' }));
      boxes.push(box(-1.7, 1.7, 1.95, 2.35, 9.5, { z: -1.6, kind: 'low' }));
      boxes.push(box(-W, -1.7, 0, 2.65, 9.5, { z: -1.6, kind: 'tall' }));
      boxes.push(box(1.7, W, 0, 2.65, 9.5, { z: -1.6, kind: 'tall' }));
      boxes.push(box(-W, -1.7, 0, 0.85, 2.6, { z: 4.4, hazard: true, kind: 'hazard' }));
      boxes.push(box(1.7, W, 0, 0.85, 2.6, { z: 4.4, hazard: true, kind: 'hazard' }));
      break;
    }

    // Túnel: parede espessa dupla com colunas douradas desencontradas nas
    // duas fileiras e espinhos no corredor entre elas — a rota quebra numa
    // fileira e fecha na outra.
    case 'tunnel': {
      const rowD = 1.5;
      boxes.push(box(-W, -3.2, 0, 2.65, rowD, { z: 1.4, kind: 'tall' }));
      boxes.push(box(-3.2, -1.4, 0, 2.2, rowD, { z: 1.4, breakable: true, kind: 'break' }));
      boxes.push(box(-1.4, 1.4, 0, 2.65, rowD, { z: 1.4, kind: 'tall' }));
      boxes.push(box(1.4, 3.2, 0, 2.2, rowD, { z: 1.4, breakable: true, kind: 'break' }));
      boxes.push(box(3.2, W, 0, 2.65, rowD, { z: 1.4, kind: 'tall' }));
      boxes.push(box(-W, -1.6, 0, 2.65, rowD, { z: -1.4, kind: 'tall' }));
      boxes.push(box(-1.6, 0.2, 0, 2.2, rowD, { z: -1.4, breakable: true, kind: 'break' }));
      boxes.push(box(0.2, 3.4, 0, 2.65, rowD, { z: -1.4, kind: 'tall' }));
      boxes.push(box(3.4, 5.2, 0, 2.2, rowD, { z: -1.4, breakable: true, kind: 'break' }));
      boxes.push(box(5.2, W, 0, 2.65, rowD, { z: -1.4, kind: 'tall' }));
      boxes.push(box(-3.2, -1.4, 0, 0.85, 1.3, { z: 0, hazard: true, kind: 'hazard' }));
      boxes.push(box(1.4, 3.2, 0, 0.85, 1.3, { z: 0, hazard: true, kind: 'hazard' }));
      break;
    }

    // Grade de laser: laser baixo na frente (pula), miolo quebrável no meio
    // (dash abre) e laser alto atrás (passa por baixo correndo).
    case 'lasergrid': {
      boxes.push({
        x: 0, y: 0.52, z: 1.8, w: W * 2, h: 0.2, d: 0.45,
        laser: true, breakable: false, hazard: false, kind: 'laser'
      });
      boxes.push(box(-W, -3.5, 0, 2.65, 1.2, { kind: 'tall' }));
      boxes.push(box(-3.5, 3.5, 0, 2.3, 1.2, { breakable: true, kind: 'break' }));
      boxes.push(box(3.5, W, 0, 2.65, 1.2, { kind: 'tall' }));
      boxes.push({
        x: 0, y: 1.65, z: -1.8, w: W * 2, h: 0.2, d: 0.45,
        laser: true, breakable: false, hazard: false, kind: 'laserHigh'
      });
      break;
    }

    default: {
      boxes.push(box(-W, W, 0, 0.85, 1.7, { kind: 'low' }));
      break;
    }
  }

  return { name, boxes, speedMult };
}
