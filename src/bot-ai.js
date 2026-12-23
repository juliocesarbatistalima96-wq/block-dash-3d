// src/bot-ai.js
// Cérebro Q-learning dos bots (persistido em localStorage) e tomada de decisão
// contra os padrões de onda. Sem THREE e sem DOM: `walls`, `bots` e o callback
// de HUD entram por injeção em createBotAI, sem import circular com main.js.

import { ARENA, PHYS, STORAGE } from './constants.js';

// Limiares de altura derivados do corpo (PHYS.player.height = 1.15): obstáculo
// cujo fundo passa disso dá para atravessar por baixo; topo até 0.1 acima do
// corpo é alcançável pelo pulo. Fonte única — não repetir 1.15/1.25 aqui.
const BODY_HEIGHT = PHYS.player.height;
const JUMP_OVER_TOP = BODY_HEIGHT + 0.1;

const BOT_BRAIN_KEY = STORAGE.botBrain || 'blockdash_bot_brain_v1';
const BOT_ACTIONS = ['jump', 'dash', 'dodgeX', 'stayLow'];
const DEFAULT_ACTION_WEIGHT = 1;
const MIN_ACTION_WEIGHT = 0.15;
const MAX_ACTION_WEIGHT = 3.5;
const NEG_DECAY = 0.25;
const NEG_REDISTRIBUTE = 0.08;
const POS_INCREASE = 0.14;
const POS_PASS_Z = 1.5;

// Kinds do cérebro: os nomes de padrão de onda (wall.name) — low, gap,
// breakable, spikes, laser, hazardgate, sliding, sweeper, gauntlet são os
// pedidos; o restante da rotação normal entra junto para nenhum padrão ficar
// fora do aprendizado. Todo kind nasce com peso 1 nas quatro ações.
const BRAIN_KINDS = [
  'low', 'gap', 'breakable', 'spikes', 'laser', 'hazardgate', 'sliding',
  'sweeper', 'gauntlet', 'highhole', 'double', 'glassgate', 'trampoline',
  'slalom', 'stairs', 'floatingSpike', 'maze', 'mix', 'solid'
];

export function createBotAI({ walls, bots, onBrainChange = () => {} }) {
  function defaultActionWeights() {
    const w = {};
    for (const a of BOT_ACTIONS) w[a] = DEFAULT_ACTION_WEIGHT;
    return w;
  }

  function createDefaultBrain() {
    const weights = {};
    for (const kind of BRAIN_KINDS) weights[kind] = defaultActionWeights();
    return { generation: 0, successCount: 0, weights };
  }

  function loadBotBrain() {
    try {
      const raw = localStorage.getItem(BOT_BRAIN_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          const brain = createDefaultBrain();
          if (Number.isFinite(parsed.generation)) brain.generation = parsed.generation;
          if (Number.isFinite(parsed.successCount)) brain.successCount = parsed.successCount;
          if (parsed.weights && typeof parsed.weights === 'object') {
            for (const [kind, saved] of Object.entries(parsed.weights)) {
              if (!saved || typeof saved !== 'object') continue;
              const w = defaultActionWeights();
              for (const a of BOT_ACTIONS) {
                if (Number.isFinite(saved[a])) {
                  w[a] = Math.max(MIN_ACTION_WEIGHT, Math.min(MAX_ACTION_WEIGHT, saved[a]));
                }
              }
              brain.weights[kind] = w;
            }
          }
          return brain;
        }
      }
    } catch {
      /* storage indisponível: cérebro padrão */
    }
    return createDefaultBrain();
  }

  let botBrain = loadBotBrain();

  function brainKindWeights(kind) {
    if (!botBrain.weights[kind]) {
      const w = {};
      for (const a of BOT_ACTIONS) w[a] = DEFAULT_ACTION_WEIGHT;
      botBrain.weights[kind] = w;
    }
    // Garante as quatro ações mesmo em cérebro carregado de um formato antigo.
    const w = botBrain.weights[kind];
    for (const a of BOT_ACTIONS) {
      if (typeof w[a] !== 'number') w[a] = DEFAULT_ACTION_WEIGHT;
    }
    return w;
  }

  function brainActionWeight(kind, action) {
    const w = brainKindWeights(kind);
    return typeof w[action] === 'number' ? w[action] : DEFAULT_ACTION_WEIGHT;
  }

  function setBrainActionWeight(kind, action, value) {
    const w = brainKindWeights(kind);
    w[action] = Math.max(MIN_ACTION_WEIGHT, Math.min(MAX_ACTION_WEIGHT, value));
  }

  // A ação da decisão pesa menos; as alternativas ganham +0.08 (redistribuição).
  function penalizeBotAction(kind, action) {
    const w = brainKindWeights(kind);
    for (const a of BOT_ACTIONS) {
      const cur = typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT;
      if (a === action) {
        w[a] = Math.max(MIN_ACTION_WEIGHT, cur - NEG_DECAY);
      } else {
        w[a] = Math.min(MAX_ACTION_WEIGHT, cur + NEG_REDISTRIBUTE);
      }
    }
    botBrain.generation++;
    scheduleBotBrainSave();
  }

  // A decisão anterior vale mais; clamp no topo.
  function rewardBotAction(kind, action) {
    setBrainActionWeight(kind, action, brainActionWeight(kind, action) + POS_INCREASE);
    botBrain.successCount++;
    scheduleBotBrainSave();
  }

  // Escolha da ação: combina os pesos do cérebro com a skill do bot sobre o
  // conjunto viável para a ameaça da vez (mascaramento por física). Com
  // probabilidade igual à skill, o bot explora o cérebro e pega a ação viável
  // de maior peso; fora isso, sorteia proporcional ao peso. Veterano quase
  // sempre faz o que o cérebro já aprendeu; novato explora mais — e o reforço
  // (positivo ou negativo) é que move os pesos.
  function selectBotAction(bot, kind, feasible = BOT_ACTIONS) {
    const options = feasible.filter((a) => BOT_ACTIONS.includes(a));
    const pool = options.length ? options : BOT_ACTIONS;
    const w = brainKindWeights(kind);
    const skill = Math.max(0, Math.min(1, Number(bot.skill) || 0));

    if (Math.random() < skill) {
      let best = -Infinity;
      for (const a of pool) {
        const value = typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT;
        if (value > best) best = value;
      }
      const winners = pool.filter(
        (a) => (typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT) === best
      );
      return winners[Math.floor(Math.random() * winners.length)];
    }

    let total = 0;
    for (const a of pool) total += typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT;
    if (total <= 0) return pool[0];
    let r = Math.random() * total;
    for (const a of pool) {
      r -= typeof w[a] === 'number' ? w[a] : DEFAULT_ACTION_WEIGHT;
      if (r < 0) return a;
    }
    return pool[pool.length - 1];
  }

  // Reforço negativo atribuído à última decisão: penaliza a ação salva e limpa
  // a decisão para o mesmo erro não contar duas vezes (espinho → eliminação).
  // Se `wallId` for informado, só penaliza quando a decisão era para aquela
  // parede — espinho de uma parede não pode queimar crédito de outra.
  function penalizeLastDecision(bot, wallId = null) {
    const ld = bot ? bot.lastDecision : null;
    if (!ld) return false;
    if (wallId != null && ld.wallId != null && ld.wallId !== wallId) return false;
    penalizeBotAction(ld.kind || 'solid', ld.action || 'stayLow');
    bot.lastDecision = null;
    return true;
  }

  // Reforço positivo O(1): a decisão guarda a referência direta da parede
  // (wallRef), então conferir a passagem é uma leitura, não uma varredura pelo
  // array walls a cada sub-step de cada bot. Parede já descartada sai da cena
  // (disposeWall remove o grupo), e aí não há o que recompensar.
  function reinforcePassedWalls(bot) {
    if (!bot || bot.isPlayer) return;
    const ld = bot.lastDecision;
    if (!ld || ld.wallId == null) return;
    const wall = ld.wallRef;
    if (!wall || !wall.group || !wall.group.parent) return;
    if (wall.group.position.z > bot.pos.z + POS_PASS_Z) {
      rewardBotAction(ld.kind || 'solid', ld.action || 'stayLow');
      bot.lastDecision = null;
    }
  }

  // Persistência com debounce (~2 s) para não custar FPS no loop; o fim da
  // partida chama saveBotBrain diretamente.
  let botBrainSaveTimer = null;
  function scheduleBotBrainSave() {
    if (botBrainSaveTimer) clearTimeout(botBrainSaveTimer);
    botBrainSaveTimer = setTimeout(saveBotBrain, 2000);
  }
  function saveBotBrain() {
    botBrainSaveTimer = null;
    try {
      localStorage.setItem(BOT_BRAIN_KEY, JSON.stringify(botBrain));
    } catch {
      /* sem storage: o cérebro vale só para a sessão */
    }
  }

  function resetBotBrain() {
    botBrain = createDefaultBrain();
    for (const bot of bots) bot.lastDecision = null;
    saveBotBrain();
    onBrainChange();
  }

  // ───────────────────────────── IA dos bots ─────────────────────────────
  function findSafeX(px, pz, r, bot) {
    let bestX = px;
    let bestScore = Infinity;

    for (let x = -ARENA.halfW + 0.75; x <= ARENA.halfW - 0.75; x += 0.55) {
      let blocked = false;
      for (const wall of walls) {
        const wz = wall.group.position.z;
        if (wz > pz + 2.5 || wz < pz - 8) continue;
        for (const b of wall.boxes) {
          if (b.broken || b.laser) continue;
          if (b.hazard) {
            // Espinho é sempre evitado na escolha de faixa quando existe vão
            // livre; o pulo fica como plano B para quem escolheu mal.
            const hTop = b.y + b.h / 2;
            if (hTop > 0.5 && Math.abs(x - b.x) < b.w / 2 + r + 0.1) {
              blocked = true;
              break;
            }
            continue;
          }
          if (b.breakable) {
            // Bloco dourado é passável para quem confia no dash; bots fracos
            // tratam como parede e, em onda rápida, às vezes esquecem de quebrar.
            const canBreak = bot.dashSkill >= 0.34 && !(wall.speed > 18 && bot.dashSkill < 0.62);
            if (!canBreak) {
              blocked = true;
              break;
            }
            continue;
          }
          // Pad de impulso: passagem válida. O próprio contato lança o bot acima
          // da parede alta que vem atrás.
          if (b.bounce) continue;
          const top = b.y + b.h / 2;
          if (top < 1.1) continue;
          if (Math.abs(x - b.x) < b.w / 2 + r + 0.12) {
            blocked = true;
            break;
          }
        }
        if (blocked) break;
      }
      if (blocked) continue;

      const score = Math.abs(x - px) + Math.abs(x - bot.preferredX) * 0.22;
      if (score < bestScore) {
        bestScore = score;
        bestX = x;
      }
    }

    // Erro natural: bot com pouca perícia escolhe um vão pior.
    if (Math.random() > bot.skill) {
      bestX += (Math.random() * 2 - 1) * 1.6;
      bestX = Math.max(-ARENA.halfW + 0.75, Math.min(ARENA.halfW - 0.75, bestX));
    }
    return bestX;
  }

  function decideBot(bot, dec) {
    dec.mx = 0;
    dec.mz = 0;
    dec.jump = false;
    dec.dash = false;
    dec.dx = 0;
    dec.dz = -1;

    const px = bot.pos.x;
    const pz = bot.pos.z;
    const r = PHYS.bot.radius + 0.1;

    let threat = null;
    let threatGap = Infinity;

    for (const wall of walls) {
      const wz = wall.group.position.z;
      if (wz > pz + 2.5 || wz < pz - 12) continue;
      for (const b of wall.boxes) {
        if (b.broken) continue;
        if (Math.abs(px - b.x) > b.w / 2 + r + 0.5) continue;
        const bz = wz + b.z;
        const gap = pz - (bz + b.d / 2);
        if (gap < -2.0 || gap > 9) continue;
        if (gap < threatGap) {
          threatGap = gap;
          threat = { b, bz, wall };
        }
      }
    }

    // Cérebro: a ação sai por seleção ponderada pelos pesos do padrão da parede
    // (wall.name) combinada com a skill, restrita ao que a física da ameaça
    // permite agora — pulo só com o topo alcançável, dash só em bloco quebrável
    // ou no vão aéreo, dodgeX só quando existe faixa segura, stayLow quando dá
    // para passar por baixo (ou quando nada mais é viável). A decisão fica salva
    // para o reforço: penaliza no espinho/eliminação, recompensa quando a parede
    // passa. Sem ameaça, a decisão pendente não é apagada — quem passou foi a
    // última parede, não uma nova.
    let safeX = px;
    if (threat) {
      if (threat.b.bounce) {
        // Trampolim: mantém o bot alinhado ao centro do pad em vez de desviar
        // da parede alta logo atrás (z -3.2) — findSafeX a leria como bloqueio
        // e tiraria o bot de cima do pad, que é onde o impulso acontece.
        safeX = Math.max(
          -ARENA.halfW + 0.75,
          Math.min(ARENA.halfW - 0.75, threat.b.x)
        );
      } else {
        safeX = findSafeX(px, pz, r, bot);
      }
    }
    let action = 'stayLow';
    if (threat) {
      const tb = threat.b;
      const tTop = tb.y + tb.h / 2;
      const tLaserBottom = tb.laser ? tb.y - tb.h / 2 : Infinity;
      const feasible = [];
      if (
        !tb.bounce &&
        bot.grounded &&
        (tTop <= JUMP_OVER_TOP || (tb.laser && tLaserBottom <= BODY_HEIGHT) || tb.kind === 'holeBottom')
      ) {
        feasible.push('jump');
      }
      if (bot.dashCd <= 0 && (tb.breakable || (tb.kind === 'holeBottom' && !bot.grounded))) {
        feasible.push('dash');
      }
      if (Math.abs(safeX - px) > 0.35) feasible.push('dodgeX');
      if ((tb.laser && tLaserBottom > BODY_HEIGHT) || feasible.length === 0) feasible.push('stayLow');

      const kind = threat.wall.name || tb.kind || 'solid';
      action = selectBotAction(bot, kind, feasible);
      bot.lastDecision = { kind, action, wallId: threat.wall.id, wallRef: threat.wall };
    }

    const zHome = 1.5 + (bot.index % 5) * 1.5;
    if (!threat || threatGap > 4.5) {
      if (pz > zHome + 1) dec.mz = -1;
      else if (pz < zHome - 2.5) dec.mz = 0.6;
    } else if (pz > ARENA.halfL - 4) {
      // Perto da borda traseira só resta correr para dentro da arena.
      dec.mz = -1;
    } else {
      // Com ameaça à vista, segura a posição: andar contra a parede dobra a
      // velocidade de aproximação e estraga o tempo do pulo.
      dec.mz = 0;
    }

    dec.mx = Math.max(-1, Math.min(1, (safeX - px) * 1.8));

    if (!threat) return;

    const b = threat.b;
    if (b.laser) {
      // Laser oscilante: usa a altura atual da caixa. Se o fundo já passou da
      // altura do corpo (~1.15), passa por baixo de pé; se está baixo, a ação
      // sorteada do cérebro decide o pulo.
      const laserBottom = b.y - b.h / 2;
      if (laserBottom > BODY_HEIGHT) return;
      if (threatGap < 2.5 && threatGap > -0.5 && bot.grounded && action === 'jump') {
        dec.jump = true;
      }
      return;
    }

    if (b.kind === 'holeBottom') {
      if (threatGap < 3.9 && threatGap > 1.2 && bot.grounded && action === 'jump') {
        dec.jump = true;
      } else if (!bot.grounded && bot.dashCd <= 0 && threatGap < 1.1 && action === 'dash') {
        dec.dash = true;
        dec.dx = 0;
        dec.dz = -1;
      }
      return;
    }

    if (b.breakable) {
      if (threatGap < 2.9 && threatGap > -0.1 && bot.dashCd <= 0 && action === 'dash') {
        dec.dash = true;
        dec.dx = 0;
        dec.dz = -1;
      }
      return;
    }

    if (b.hazard) {
      const top = b.y + b.h / 2;
      // Espinho baixo se pula; o ponto do pulo vem do tempo de subida até
      // passar da altura do bloco, não de um número fixo. Espinho alto é
      // parede: só resta trocar de faixa (tratado em findSafeX).
      if (top <= JUMP_OVER_TOP) {
        // Janela útil do pulo: subir até passar da altura do espinho antes do
        // contato. O 1.0 de folga cobre a latência de reação do bot.
        const lead = 0.11 * threat.wall.speed + 1.0;
        const jitter = bot.jumpError * (Math.random() * 2 - 1);
        if (threatGap < lead + jitter && threatGap > -0.15 && bot.grounded && action === 'jump') {
          dec.jump = true;
        }
      }
      return;
    }

    // Pad de impulso: o contato já lança o bot; pular antes dele só tira o corpo
    // de cima do pad e deixa a parede alta atrás intacta. A faixa fica onde está.
    if (b.bounce) return;

    const top = b.y + b.h / 2;
    if (top <= 1.2) {
      const lead = 2.5 + bot.jumpError * (Math.random() * 2 - 1);
      if (threatGap < lead && threatGap > -0.4 && bot.grounded && action === 'jump') {
        dec.jump = true;
      }
    }
  }

  function botIntent(bot, h) {
    bot.aiTimer -= h;
    if (bot.aiTimer <= 0) {
      bot.aiTimer = bot.reaction * (0.75 + Math.random() * 0.55);
      decideBot(bot, bot.dec);
    }
    reinforcePassedWalls(bot);
    return bot.dec;
  }

  return {
    getBrain() {
      return botBrain;
    },
    saveBotBrain,
    resetBotBrain,
    penalizeLastDecision,
    reinforcePassedWalls,
    findSafeX,
    decideBot,
    botIntent
  };
}
