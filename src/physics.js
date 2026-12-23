// src/physics.js
// Física do personagem, colisão com paredes/personagens, quebra de blocos e
// impulso de trampolim. Sem DOM e sem estado global de main.js: `walls`,
// `characters`, `player`, `fx`, `audio`, `state`, `net` e os callbacks de
// eliminação/recompensa entram por injeção em createPhysics.

import * as THREE from 'three';
import { ARENA, PHYS } from './constants.js';
import { createSeededRng } from './waves.js';

// Semente padrão do PRNG da física. `resetRandom(seed)` troca a sequência; sem
// reset, a mesma semente garante que duas simulações idênticas produzam os
// mesmos empurrões (o Math.random() antigo quebrava replay e testes).
const DEFAULT_PHYSICS_SEED = 0x51ed270b;

export function createPhysics({
  walls,
  characters,
  player,
  fx,
  audio,
  state,
  net,
  netBroadcast,
  netSendToHost,
  netFlags,
  eliminate,
  penalizeLastDecision,
  showToast,
  triggerImpact
}) {
  // Vetor temporário único dos loops de colisão/partículas: fx.burst e
  // fx.shards só leem pos.x/y/z sincronamente (nunca guardam a referência),
  // então nenhum `new THREE.Vector3` por impacto entra no GC do passo fixo.
  const _tmpVec = new THREE.Vector3();

  // PRNG próprio da física (mulberry32 semeado). Só as duas decisões aleatórias
  // cosméticas do passo o consomem: knockback lateral do espinho e direção de
  // separação quando dois corpos coincidem. Determinismo sem tocar no gameplay.
  let random = createSeededRng(DEFAULT_PHYSICS_SEED);
  function resetRandom(seed = DEFAULT_PHYSICS_SEED) {
    random = createSeededRng(seed >>> 0);
  }

  // runSpeed/facing no fim do passo (e também no passo em que o laser/cerca
  // mata: antes o return antecipado pulava essa atualização).
  function syncMotionState(ch) {
    ch.runSpeed = Math.hypot(ch.vel.x, ch.vel.z);
    if (ch.runSpeed > 0.45) {
      ch.facing = Math.atan2(-ch.vel.x, -ch.vel.z);
    }
  }

  function tryJump(ch) {
    if (!ch.alive || ch.dashTime > 0 || ch.stun > 0) return false;
    if (!(ch.grounded || ch.coyote > 0)) return false;

    const P = ch.isPlayer ? PHYS.player : PHYS.bot;
    ch.vel.y = P.jump;
    ch.grounded = false;
    ch.coyote = 0;
    ch.jumpBuffer = 0;

    if (ch.isPlayer) {
      audio.jump();
      // Pulo: nuvem de poeira + anel de faíscas que abre rente ao chão.
      fx.dust(ch.pos, 12, 0xd8fbff);
      fx.burst(ch.pos, 0x9ff8ff, 9, {
        speed: 2.6,
        up: 1.7,
        grav: -5,
        drag: 2.6,
        life: 0.42,
        size: 0.085,
        glow: true
      });
      fx.emit(ch.pos.x, ch.pos.y + 0.05, ch.pos.z, 0xffffff, {
        speed: 0.4, up: 0.4, grav: -1.5, drag: 4,
        life: 0.22, size: 0.2, glow: true
      });
    } else if (Math.abs(ch.pos.z - player.pos.z) < 24) {
      fx.dust(ch.pos, 2, ch.color);
    }
    return true;
  }

  function tryDash(ch, dx, dz) {
    if (!ch.alive || ch.dashCd > 0) return false;
    if (!ch.grounded && ch.dashUsed) return false;
    if (ch.stun > 0) return false;

    let len = Math.hypot(dx, dz);
    if (len < 1e-4) {
      dx = 0;
      dz = -1;
      len = 1;
    }
    dx /= len;
    dz /= len;

    // Dash é um impulso horizontal limpo: sem subida e sem gravidade enquanto
    // durar. No ar isso evita a parábola que atrapalhava alinhar o bloco dourado.
    const airDash = !ch.grounded;
    ch.vel.x = dx * PHYS.dash.speed;
    ch.vel.z = dz * PHYS.dash.speed;
    ch.vel.y = 0;
    ch.dashTime = PHYS.dash.time;
    ch.dashCd = PHYS.dash.cooldown;
    ch.trailTimer = 0;
    if (airDash) ch.dashUsed = true;
    ch.grounded = false;

    if (ch.isPlayer) {
      audio.dash();
      fx.dust(ch.pos, 14);
      // Explosão curta de faíscas para trás (a direção do impulso é dx/dz).
      fx.burst(_tmpVec.set(ch.pos.x, ch.pos.y + 0.5, ch.pos.z), ch.trailColor, 12, {
        speed: 4.2,
        up: 3.2,
        grav: -7,
        drag: 2.2,
        life: 0.34,
        size: 0.085,
        glow: true,
        vx: -dx * 4.5,
        vz: -dz * 4.5
      });
      fx.emit(ch.pos.x - dx * 0.35, ch.pos.y + 0.55, ch.pos.z - dz * 0.35, 0xffffff, {
        speed: 0.3, up: 0.3, grav: 0, drag: 5,
        life: 0.2, size: 0.26, glow: true
      });
      state.shake = Math.max(state.shake, 0.2);
      state.fovKick = Math.max(state.fovKick, 3.4);
    }
    return true;
  }

  // Espinhos não matam: arremessam para trás e para cima e atordoa por 0,5 s.
  // A eliminação só vem depois, se o corpo cair da plataforma ou tocar no laser.
  function hitHazard(ch, wall, b) {
    if (ch.hazardCd > 0) return;
    // Bot que alcançou um bloco de espinho: a ação da decisão daquela parede
    // perde peso (uma vez só — a decisão é limpa no reforço).
    if (!ch.isPlayer) penalizeLastDecision(ch, wall.id);
    ch.hazardCd = PHYS.hazard.cooldown;
    ch.stun = PHYS.hazard.stun;
    ch.dashTime = 0;
    ch.grounded = false;
    ch.dashUsed = false;

    // Devolve o corpo para trás da face do bloco, no sentido +Z (o mesmo para
    // onde a parede viaja), e soma o empurrão à velocidade dela.
    const bz = wall.group.position.z + b.z;
    const bodyRadius = ch.isPlayer ? PHYS.player.radius : PHYS.bot.radius;
    const rear = bz + b.d / 2 + bodyRadius + 0.03;
    if (ch.pos.z < rear) ch.pos.z = rear;

    ch.vel.z = Math.max(ch.vel.z, wall.speed + PHYS.hazard.knockZ);
    ch.vel.y = Math.max(ch.vel.y, PHYS.hazard.knockY);
    ch.vel.x += (random() * 2 - 1) * 2.2;

    const at = _tmpVec.set(ch.pos.x, ch.pos.y + 0.55, ch.pos.z);
    fx.burst(at, 0xff3345, 16, {
      speed: 7,
      up: 6,
      life: 0.5,
      size: 0.14,
      glow: true
    });
    fx.burst(at, 0xfff0c0, 8, {
      speed: 4,
      up: 5,
      life: 0.3,
      size: 0.09,
      glow: true
    });

    if (ch.isPlayer) {
      audio.spike();
      state.shake = Math.max(state.shake, 0.55);
      state.fovKick = Math.max(state.fovKick, 4.2);
      triggerImpact();
    }
  }

  function breakBox(wall, b, source) {
    if (b.broken) return;
    b.broken = true;
    if (b.mesh) b.mesh.visible = false;

    // Quebra sincronizada: host propaga a própria (bots/host) e retransmite a
    // dos clientes; cliente avisa o host, que aplica e retransmite aos outros.
    if (wall.netSeq != null && !netFlags.applyingRemoteBreak) {
      // Índice estável gravado em createWall; fallback para o índice do array
      // cobre paredes construídas fora do createWall (testes/headless).
      const boxIndex = Number.isInteger(b.boxIndex) ? b.boxIndex : wall.boxes.indexOf(b);
      const msg = { type: 'break', wallSeq: wall.netSeq, boxIndex };
      if (net.role === 'host') netBroadcast(msg);
      else if (net.role === 'client') netSendToHost(msg);
    }

    const wp = _tmpVec.set(b.x, b.y, wall.group.position.z + b.z);
    // Estilhaços de ouro + lascas de cristal claras + clarão aditivo no centro.
    fx.shards(wp, 0xffc23a, 26);
    fx.shards(wp, 0xfff1c2, 8);
    fx.burst(wp, 0x9fe8ff, 10, {
      speed: 5.5,
      up: 5,
      life: 0.5,
      size: 0.1,
      glow: true,
      vz: wall.speed * 0.35
    });
    fx.burst(wp, 0xfff3c4, 14, {
      speed: 9,
      up: 8,
      life: 0.45,
      size: 0.07,
      vz: wall.speed * 0.35,
      grav: -10,
      glow: true
    });

    const dist = player.alive ? player.pos.distanceTo(wp) : 20;

    if (source && source.isPlayer) {
      state.breakCombo += 1;
      state.comboTimer = 3.2;
      audio.comboBreak(state.breakCombo);
      if (state.breakCombo >= 2) showToast(`COMBO ${state.breakCombo}X`);
      state.shake = Math.max(state.shake, 0.34);
      state.fovKick = Math.max(state.fovKick, 2.4);
    } else if (state.mode !== 'menu') {
      // Demo do menu: a quebra aparece, mas sem áudio nem tremor de câmera.
      audio.breakBlock(Math.max(0.18, 1 - dist / 45));
      if (player.alive && dist < 14) {
        state.shake = Math.max(state.shake, 0.1);
      }
    }
  }

  function simulateCharacter(ch, h, intent) {
    if (!ch.alive) return;

    const P = ch.isPlayer ? PHYS.player : PHYS.bot;
    ch.prevY = ch.pos.y;
    const prevX = ch.pos.x;
    const prevZ = ch.pos.z;

    // Recarga do dash: som só na borda ready=false→true. A flag por personagem
    // impede repetir o blip enquanto dashCd fica em 0. O dash aéreo também
    // conta: recuperar no ar (pousar num bloco ou o cooldown zerar) toca o som.
    const dashReadyBefore = ch.dashReadyState;
    if (ch.dashCd > 0) ch.dashCd = Math.max(0, ch.dashCd - h);
    const dashReadyNow = ch.dashCd <= 0 && (ch.grounded || !ch.dashUsed);
    ch.dashReadyState = dashReadyNow;
    if (dashReadyNow && !dashReadyBefore && ch.isPlayer) audio.dashReady();
    if (ch.hazardCd > 0) ch.hazardCd = Math.max(0, ch.hazardCd - h);
    if (ch.bounceCd > 0) ch.bounceCd = Math.max(0, ch.bounceCd - h);
    if (ch.jumpBuffer > 0) ch.jumpBuffer = Math.max(0, ch.jumpBuffer - h);
    if (ch.bumpCd > 0) ch.bumpCd -= h;
    // Stun congela a intenção só neste passo: nunca muta o objeto `intent`, que
    // para bots é a decisão em cache (`bot.dec`) compartilhada — zerá-lo apagava
    // a decisão até o próximo aiTimer e adicionava latência pós-atordoamento.
    const stunned = ch.stun > 0;
    if (stunned) ch.stun = Math.max(0, ch.stun - h);

    // Jump buffer: se o pulo foi apertado um pouco antes do chão, ele dispara
    // no primeiro passo com piso disponível (inclusive no coyote time).
    if (ch.jumpBuffer > 0 && ch.stun <= 0 && ch.dashTime <= 0 && (ch.grounded || ch.coyote > 0)) {
      tryJump(ch);
    }
    if (!stunned) {
      if (intent.jump) tryJump(ch);
      if (intent.dash) tryDash(ch, intent.dx, intent.dz);
    }

    let mx = stunned ? 0 : intent.mx;
    let mz = stunned ? 0 : intent.mz;
    const len = Math.hypot(mx, mz);
    if (len > 1e-4) {
      mx /= len;
      mz /= len;
    } else {
      mx = 0;
      mz = 0;
    }

    if (ch.dashTime > 0) {
      ch.trailTimer -= h;
      if (ch.trailTimer <= 0) {
        ch.trailTimer = 0.026;
        const sp = Math.hypot(ch.vel.x, ch.vel.z);
        if (sp > 1 && (ch.isPlayer || Math.abs(ch.pos.z - player.pos.z) < 24)) {
          const inv = 1 / sp;
          fx.dashTrail(
            ch.pos.x,
            ch.pos.y + 0.55,
            ch.pos.z,
            ch.isPlayer ? ch.trailColor : ch.color,
            ch.vel.x * inv,
            ch.vel.z * inv,
            ch.isPlayer ? 3 : 1
          );
          // Mergulho do jogador levanta poeira/faísca por baixo do corpo.
          if (ch.isPlayer) {
            fx.dust(ch.pos, 3, 0xd8fbff);
            fx.dashTrail(
              ch.pos.x, ch.pos.y + 0.18, ch.pos.z,
              0xffffff, ch.vel.x * inv, ch.vel.z * inv, 1
            );
          }
        }
      }
      ch.dashTime -= h;
    } else {
      const accel = ch.grounded ? P.accelGround : P.accelAir;
      const k = 1 - Math.exp(-accel * h);
      ch.vel.x += (mx * P.speed - ch.vel.x) * k;
      ch.vel.z += (mz * P.speed - ch.vel.z) * k;
    }

    // Dash aéreo ignora a gravidade para manter a linha reta; fora dele, a queda
    // recebe o multiplicador de aterrissagem firme.
    if (ch.dashTime <= 0) {
      const fall = ch.vel.y < 0 ? PHYS.fallMultiplier : 1;
      ch.vel.y += PHYS.gravity * fall * h;
    }
    ch.pos.x += ch.vel.x * h;
    ch.pos.z += ch.vel.z * h;
    ch.pos.y += ch.vel.y * h;

    let grounded = false;
    let carried = 0;
    // Raio da entidade: player e bot têm o mesmo valor hoje, mas a física lê o
    // raio do tipo certo (P) para não quebrar se um deles mudar.
    const r = P.radius;
    const bodyH = PHYS.bodyH;
    const hitInset = PHYS.hitInset;

    for (const wall of walls) {
      const wz = wall.group.position.z;
      if (wz < ch.pos.z - 10 || wz > ch.pos.z + 10) continue;

      for (const b of wall.boxes) {
        if (b.broken) continue;

        const bx = b.x;
        const bz = wz + b.z;
        // 12% de margem a menos em X/Z mata o encostão fantasma. Durante o
        // dash, bloco quebrável ganha caixa frontal maior para o break perdoar
        // raspar de lado; o resto do mundo continua com a caixa reduzida.
        const inset = ch.dashTime > 0 && b.breakable ? PHYS.dashHitInset : hitInset;
        const hw = (b.w / 2) * inset;
        const hd = (b.d / 2) * inset;
        // Limite lateral de ejeção: em caixa larga o limite encolhido (hw + r)
        // cai DENTRO do visual da parede, e o corpo desliza "através" da quina
        // por dentro do modelo. Ejetar pelo menos até a face visual + folga
        // mantém o centro fora do footprint desenhado em qualquer largura.
        const sideBound = Math.max(hw + r, b.w / 2 + r * 0.55);
        const hh = b.h / 2;
        const top = b.y + hh;
        const bottom = b.y - hh;
        // Laser e espinho também perdem 12% no eixo Y: passar raspando por cima
        // ou por baixo não mata nem empurra.
        const yPad = hh * (1 - hitInset);

        // Faixa visual fora da hitbox: em caixa larga, hw + r < b.w/2 e o centro
        // entra no desenho da parede deslizando pela quina sem nunca colidir
        // (o bean da foto, encostado na quina interna do vão). Se o centro está
        // dentro do footprint visual — e não é pouso no topo — ejeta pela face
        // visual mais próxima antes dos testes de colisão de baixo.
        if (!b.laser && !b.hazard && !b.bounce && !(ch.dashTime > 0 && b.breakable)) {
          const landingNow =
            ch.vel.y <= 0.01 && ch.prevY >= top - 0.04 && ch.pos.y <= top + 0.03;
          if (
            !landingNow &&
            Math.abs(ch.pos.x - bx) < b.w / 2 &&
            Math.abs(ch.pos.z - bz) < b.d / 2 &&
            ch.pos.y < top - 0.01 &&
            ch.pos.y + bodyH > bottom + 0.01
          ) {
            const vPenX = b.w / 2 - Math.abs(ch.pos.x - bx);
            const vPenZ = b.d / 2 - Math.abs(ch.pos.z - bz);
            if (vPenX < vPenZ) {
              const side = ch.pos.x >= bx ? 1 : -1;
              ch.pos.x = bx + side * (b.w / 2 + r * 0.55);
              if (ch.vel.x * side < 0) ch.vel.x = 0;
            } else {
              const sideZ = ch.pos.z >= bz ? 1 : -1;
              ch.pos.z = bz + sideZ * (b.d / 2 + r * 0.55);
              if (sideZ > 0) ch.vel.z = Math.max(ch.vel.z, wall.speed);
              else ch.vel.z = Math.min(ch.vel.z, wall.speed);
            }
            if (Math.abs(ch.pos.x - bx) >= hw + r || Math.abs(ch.pos.z - bz) >= hd + r) continue;
          }
        }

        if (Math.abs(ch.pos.x - bx) >= hw + r) continue;
        if (Math.abs(ch.pos.z - bz) >= hd + r) continue;

        const yOverlap = ch.pos.y < top - 0.01 && ch.pos.y + bodyH > bottom + 0.01;
        const yOverlapTight = ch.pos.y < top - yPad && ch.pos.y + bodyH > bottom + yPad;

        if (b.laser) {
          // Laser é letal: encostar elimina na hora.
          if (yOverlapTight) {
            syncMotionState(ch);
            eliminate(ch, 'laser');
            return;
          }
          continue;
        }

        // Espinhos: qualquer contato (inclusive pousar em cima) dá knockback.
        if (b.hazard) {
          if (ch.pos.y < top - yPad + 0.06 && ch.pos.y + bodyH > bottom + yPad + 0.01) {
            hitHazard(ch, wall, b);
          }
          continue;
        }

        // Pad de impulso: encostar lança o corpo para cima com a mola e devolve
        // o dash aéreo. O cooldown evita re-trigger a cada passo do passo fixo
        // (o pad tem 1,6 m de profundidade e a parede anda ~0,05 m por passo).
        if (b.bounce) {
          if (yOverlap && ch.bounceCd <= 0) {
            ch.bounceCd = 0.25;
            ch.vel.y = P.jump * 1.58;
            ch.grounded = false;
            ch.coyote = 0;
            ch.dashUsed = false;

            const at = _tmpVec.set(ch.pos.x, ch.pos.y + 0.35, ch.pos.z);
            fx.burst(at, 0x1de9b6, 12, {
              speed: 4.5,
              up: 7,
              life: 0.45,
              size: 0.1,
              glow: true
            });

            if (ch.isPlayer) {
              audio.bounce();
              state.fovKick = Math.max(state.fovKick, 2.2);
            } else if (player.alive && ch.pos.distanceTo(player.pos) < 14) {
              audio.bounce(0.35);
            }
          }
          continue;
        }

        if (yOverlap && ch.dashTime > 0 && b.breakable) {
          breakBox(wall, b, ch);
          continue;
        }

        // Pousar em cima do bloco.
        if (ch.vel.y <= 0.01 && ch.prevY >= top - 0.04 && ch.pos.y <= top + 0.03) {
          ch.pos.y = top;
          ch.vel.y = 0;
          grounded = true;
          carried = Math.max(carried, wall.speed);
          continue;
        }

        if (yOverlap) {
          // Depenetração pelo eixo de menor penetração. Bater de frente tem penZ
          // pequeno e resolve em Z, como sempre. Raspar a quina tem penX pequeno e
          // resolve em X: a posição sai pela lateral e a velocidade em Z fica
          // intacta — atrito zero no contato lateral, então o corpo desliza pela
          // quina sem frear (side clutch) em vez de ser jogado para trás.
          const penX = hw + r - Math.abs(ch.pos.x - bx);
          const penZ = hd + r - Math.abs(ch.pos.z - bz);

          if (penX < penZ) {
            const side = ch.pos.x >= bx ? 1 : -1;
            ch.pos.x = bx + side * sideBound;
            // Só cancela o componente que entra no bloco; o que sai continua.
            if (ch.vel.x * side < 0) ch.vel.x = 0;
            // Quina: quem entrou pela frente/trás NÃO desliza para dentro do
            // canal lateral — segurando diagonal no canto, o corpo era ejetado
            // pra lateral com o Z ainda dentro da parede e atravessava o bloco
            // deslizando por dentro da profundidade dele. Volta pra face de
            // origem; contornar a quina só por fora do footprint continua livre.
            if (prevZ >= bz + hd + r) {
              ch.pos.z = bz + hd + r;
              ch.vel.z = Math.max(ch.vel.z, wall.speed);
            } else if (prevZ <= bz - hd - r) {
              ch.pos.z = bz - hd - r;
              ch.vel.z = Math.min(ch.vel.z, wall.speed);
            }
          } else {
            if (ch.isPlayer && ch.bumpCd <= 0) {
              const closing = Math.abs(ch.vel.z - wall.speed);
              if (closing > 4) {
                ch.bumpCd = 0.4;
                const force = Math.min(1, (closing - 4) / 12);
                state.shake = Math.max(state.shake, 0.16 + force * 0.34);
                state.fovKick = Math.max(state.fovKick, 1.4 + force * 2);
                audio.bump();
                fx.dust(ch.pos, 3, 0x9fd8ff);
              }
            }
            if (ch.pos.z >= bz) {
              ch.pos.z = bz + hd + r;
              ch.vel.z = Math.max(ch.vel.z, wall.speed);
            } else {
              ch.pos.z = bz - hd - r;
              ch.vel.z = Math.min(ch.vel.z, wall.speed);
            }
            // Quina simétrica: quem entrou pela lateral não fura pela frente —
            // volta também pra face lateral de origem, sem deslizar por dentro.
            if (prevX >= bx + sideBound) {
              ch.pos.x = bx + sideBound;
              if (ch.vel.x < 0) ch.vel.x = 0;
            } else if (prevX <= bx - sideBound) {
              ch.pos.x = bx - sideBound;
              if (ch.vel.x > 0) ch.vel.x = 0;
            }
          }
        }
      }
    }

    if (carried > 0) ch.pos.z += carried * h;

    // Plataforma: chão sempre sólido dentro dos limites (Block Dash clássico,
    // sem painéis que caem). Fora de ARENA.halfW/halfL é vazio de verdade (killY).
    if (Math.abs(ch.pos.x) <= ARENA.halfW && Math.abs(ch.pos.z) <= ARENA.halfL) {
      if (ch.pos.y <= 0) {
        ch.pos.y = 0;
        if (ch.vel.y < 0) ch.vel.y = 0;
        grounded = true;
      }
    }

    // Cerca de laser lateral: encostar nas bordas esquerda/direita elimina na
    // hora. O corpo encosta no plano quando o centro chega a um raio da borda;
    // acima dos feixes passa. Fundo e traseira não têm cerca — ali é queda.
    if (ch.pos.y < 1.32 && Math.abs(ch.pos.x) > ARENA.halfW - r) {
      syncMotionState(ch);
      eliminate(ch, 'fence');
      return;
    }

    if (grounded) {
      if (!ch.grounded && ch.isPlayer && ch.vel.y <= 0) {
        // aterrissagem: poeira + anel de faíscas no ponto de contato
        audio.land();
        fx.dust(ch.pos, 10);
        fx.burst(ch.pos, 0xc8f4ff, 8, {
          speed: 3.6,
          up: 1.2,
          grav: -4,
          drag: 3,
          life: 0.3,
          size: 0.075,
          glow: true
        });
      }
      ch.grounded = true;
      ch.coyote = P.coyote;
      ch.dashUsed = false;

      // Pulo bufferizado dispara já no quadro da aterrissagem.
      if (ch.jumpBuffer > 0 && ch.stun <= 0 && ch.dashTime <= 0) {
        tryJump(ch);
      }
    } else {
      ch.grounded = false;
      ch.coyote = Math.max(0, ch.coyote - h);
    }

    syncMotionState(ch);

    if (ch.pos.y < PHYS.killY) {
      eliminate(ch);
    }
  }

  // Colisão jogador x bots e bot x bot. Separa os corpos e converte o dash em
  // empurrão: quem está em dash tem "peso" e arremessa o outro para o lado.
  // Head Bounce: quem cai de cabeça em outro personagem quica como trampolim
  // (impulsão maior que o pulo e dash aéreo devolvido); quem está embaixo
  // recebe um leve empurrão para baixo.
  function tryHeadBounce(topCh, botCh) {
    if (!topCh || !botCh || !topCh.alive || !botCh.alive) return false;
    if (topCh.vel.y >= -1) return false;
    if (topCh.pos.y <= botCh.pos.y + 0.75 || topCh.pos.y >= botCh.pos.y + 1.25) return false;
    // Impulsão do próprio corpo (bot usa PHYS.bot.jump): antes todo mundo
    // quicava com a constante do jogador.
    topCh.vel.y = (topCh.isPlayer ? PHYS.player.jump : PHYS.bot.jump) * 1.15;
    topCh.grounded = false;
    topCh.dashUsed = false;
    botCh.vel.y -= 3;
    if (topCh.isPlayer) {
      audio.bounce();
      fx.burst(
        _tmpVec.set(
          (topCh.pos.x + botCh.pos.x) / 2,
          topCh.pos.y + 0.05,
          (topCh.pos.z + botCh.pos.z) / 2
        ),
        0x2ee6ff,
        10,
        { speed: 3, up: 2, life: 0.4, size: 0.1, glow: true }
      );
    } else if (player.alive && topCh.pos.distanceTo(player.pos) < 14) {
      audio.bounce(0.3);
    }
    return true;
  }

  function resolveCharacterCollisions() {
    const C = PHYS.collide;

    for (let i = 0; i < characters.length; i++) {
      const a = characters[i];
      if (!a.alive) continue;

      for (let j = i + 1; j < characters.length; j++) {
        const b = characters[j];
        if (!b.alive) continue;
        if (Math.abs(b.pos.y - a.pos.y) > 1.05) continue;

        // Soma dos raios reais de cada corpo; C.gap continua sendo a folga.
        const minDist =
          (a.isPlayer ? PHYS.player.radius : PHYS.bot.radius) +
          (b.isPlayer ? PHYS.player.radius : PHYS.bot.radius) +
          C.gap;

        const dx = b.pos.x - a.pos.x;
        const dz = b.pos.z - a.pos.z;
        const d2 = dx * dx + dz * dz;

        // Head Bounce tem alcance horizontal próprio (raios + 0,12): testado
        // antes da separação normal, que ele substitui neste passo quando pega.
        const rA = a.isPlayer ? PHYS.player.radius : PHYS.bot.radius;
        const rB = b.isPlayer ? PHYS.player.radius : PHYS.bot.radius;
        const bounceReach = rA + rB + 0.12;
        if (d2 < bounceReach * bounceReach && (tryHeadBounce(a, b) || tryHeadBounce(b, a))) {
          continue;
        }

        if (d2 >= minDist * minDist) continue;

        let d = Math.sqrt(d2);
        let nx;
        let nz;
        if (d < 1e-4) {
          const angle = random() * Math.PI * 2;
          nx = Math.cos(angle);
          nz = Math.sin(angle);
          d = 0;
        } else {
          nx = dx / d;
          nz = dz / d;
        }

        const overlap = minDist - d;
        const aDash = a.dashTime > 0;
        const bDash = b.dashTime > 0;
        const aShare = aDash && !bDash ? 0.16 : bDash && !aDash ? 0.84 : 0.5;
        const bShare = 1 - aShare;

        a.pos.x -= nx * overlap * aShare;
        a.pos.z -= nz * overlap * aShare;
        b.pos.x += nx * overlap * bShare;
        b.pos.z += nz * overlap * bShare;

        const impulse = aDash !== bDash ? C.dashImpulse : C.normalImpulse;
        a.vel.x -= nx * impulse * aShare;
        a.vel.z -= nz * impulse * aShare;
        b.vel.x += nx * impulse * bShare;
        b.vel.z += nz * impulse * bShare;

        if (aDash !== bDash) {
          const victim = aDash ? b : a;
          const dasher = aDash ? a : b;
          // Dash acertando corpo: pulo vertical maior para o empurrão parecer
          // impacto de verdade, não um deslize.
          victim.vel.y = Math.max(victim.vel.y, 2.4);
          victim.grounded = false;
          if (victim.isPlayer || dasher.isPlayer) {
            state.shake = Math.max(state.shake, 0.2);
            state.fovKick = Math.max(state.fovKick, 1.2);
          }
          if (dasher.isPlayer && dasher.bumpCd <= 0) {
            dasher.bumpCd = 0.25;
            audio.bump(0.45);
          }
          fx.burst(_tmpVec.set(victim.pos.x, victim.pos.y + 0.6, victim.pos.z), victim.color, 5, {
            speed: 3.4,
            up: 3,
            life: 0.35,
            size: 0.1,
            glow: true
          });
        } else if (!aDash && !bDash) {
          // Esbarrão sem dash: quique vertical leve e um pouco de atrito nos
          // dois corpos (estilo Stumble Guys), sem parar o movimento.
          a.vel.y = Math.max(a.vel.y, 1.1);
          b.vel.y = Math.max(b.vel.y, 1.1);
          a.vel.x *= 0.9;
          a.vel.z *= 0.9;
          b.vel.x *= 0.9;
          b.vel.z *= 0.9;
        }
      }
    }
  }

  return {
    tryJump,
    tryDash,
    hitHazard,
    breakBox,
    simulateCharacter,
    resolveCharacterCollisions,
    tryHeadBounce,
    resetRandom
  };
}
