// Áudio 100% procedural (Web Audio API). Nenhum arquivo externo.
// Todos os sons nascem de osciladores e de um buffer de ruído gerado em runtime.

const MASTER_GAIN = 0.55;

// Melodia chiptune em semicolcheias (32 passos = 4 compassos C–Am–F–G).
// 0 = silêncio no passo. O baixo é montado da raiz do acorde em _playStep.
const MELODY = [
  76, 0, 79, 84, 79, 0, 81, 79,
  69, 0, 72, 76, 81, 0, 76, 72,
  65, 0, 69, 72, 77, 0, 72, 69,
  67, 0, 71, 74, 79, 0, 74, 71
];
const BASS_ROOTS = [36, 33, 29, 31]; // C2 A1 F1 G1 (midi)
const MUSIC_STEP = 60 / 142 / 2; // 142 BPM, semicolcheia

function midiHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noise = null;
    this.muted = false;
    this.started = false;
    this.volume = 1;
    this.musicOn = false;
    this._musicWanted = false;
    this._musicTimer = null;
    this._musicGain = null;
    this._beat = 0;
    this._nextNote = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;

    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : MASTER_GAIN * this.volume;
    this.master.connect(this.ctx.destination);

    this.noise = this._noiseBuffer();
    this.started = true;
    this._ambience();
    if (this._musicWanted) this.setArcadeMusic(true);
  }

  setVolume(value) {
    const n = Number(value);
    this.volume = Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 1;
    if (this.master && this.ctx) {
      const target = this.muted ? 0 : MASTER_GAIN * this.volume;
      this.master.gain.setTargetAtTime(target, this.ctx.currentTime, 0.03);
    }
    return this.volume;
  }

  setMuted(value) {
    this.muted = value;
    if (this.master && this.ctx) {
      const target = value ? 0 : MASTER_GAIN * this.volume;
      this.master.gain.setTargetAtTime(target, this.ctx.currentTime, 0.03);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  _noiseBuffer() {
    const len = Math.floor(this.ctx.sampleRate * 2);
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  _ambience() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.035;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.Q.value = 0.7;
    filter.connect(gain).connect(this.master);

    for (const freq of [55, 82.5, 110]) {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (Math.random() - 0.5) * 8;
      osc.connect(filter);
      osc.start(t);
    }

    // LFO lento no filtro para o drone respirar.
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.06;
    lfoGain.gain.value = 70;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start(t);
  }

  _tone({ freq, to, dur = 0.15, type = 'sine', gain = 0.2, delay = 0, attack = 0.006 }) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(1, freq), t0);
    if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  _noise({ dur = 0.2, gain = 0.2, freq = 1200, q = 1.2, type = 'bandpass', delay = 0, sweepTo = null }) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, t0);
    filter.Q.value = q;
    if (sweepTo) filter.frequency.exponentialRampToValueAtTime(Math.max(20, sweepTo), t0 + dur);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(filter).connect(g).connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.03);
  }

  // Batida arcade procedural: loop de baixo + melodia chiptune agendado com
  // lookahead. O gain vai pro master, então volume do SFX e o MUTE mandam
  // nela junto. Sobe o _musicWanted mesmo sem ctx (o init liga depois).
  setArcadeMusic(on) {
    this._musicWanted = !!on;
    if (!this.ctx) return;
    if (on && !this.musicOn) {
      this.musicOn = true;
      if (!this._musicGain) {
        this._musicGain = this.ctx.createGain();
        this._musicGain.gain.value = 0.5;
        this._musicGain.connect(this.master);
      }
      this._beat = 0;
      this._nextNote = this.ctx.currentTime + 0.06;
      this._musicTimer = setInterval(() => this._scheduleMusic(), 80);
      this._scheduleMusic();
    } else if (!on && this.musicOn) {
      this.musicOn = false;
      clearInterval(this._musicTimer);
      this._musicTimer = null;
    }
  }

  _scheduleMusic() {
    if (!this.musicOn || !this.ctx) return;
    while (this._nextNote < this.ctx.currentTime + 0.18) {
      this._playStep(this._beat, this._nextNote);
      this._nextNote += MUSIC_STEP;
      this._beat = (this._beat + 1) % 32;
    }
  }

  _playStep(step, t) {
    if (this.muted) return; // o relógio anda, mas nenhum nó é criado no mute
    const dur = MUSIC_STEP * 0.95;
    const bar = (step / 8) | 0;
    const root = BASS_ROOTS[bar];
    const inBar = step % 8;
    const bassMidi = inBar % 2 === 0 ? root : root + 7;

    const bass = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bass.type = 'triangle';
    bass.frequency.value = midiHz(bassMidi);
    bassGain.gain.setValueAtTime(0.2, t);
    bassGain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    bass.connect(bassGain).connect(this._musicGain);
    bass.start(t);
    bass.stop(t + dur + 0.02);

    const mel = MELODY[step];
    if (mel > 0) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = midiHz(mel);
      g.gain.setValueAtTime(0.055, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.9);
      osc.connect(g).connect(this._musicGain);
      osc.start(t);
      osc.stop(t + dur);
    }

    if (inBar % 2 === 1 && this.noise) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 6000;
      const hg = this.ctx.createGain();
      hg.gain.setValueAtTime(0.025, t);
      hg.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
      src.connect(hp).connect(hg).connect(this._musicGain);
      src.start(t);
      src.stop(t + 0.05);
    }
  }

  jump() {
    // Boing duplo e elástico: dois esticões de pitch dentro de um som só.
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, t);
    osc.frequency.exponentialRampToValueAtTime(640, t + 0.09);
    osc.frequency.setValueAtTime(420, t + 0.11);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.24);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.3);
    this._noise({ dur: 0.09, gain: 0.05, freq: 2400, q: 0.8 });
  }

  dash() {
    this._noise({ dur: 0.22, gain: 0.2, freq: 2200, sweepTo: 260, type: 'bandpass', q: 0.9 });
    this._tone({ freq: 220, to: 70, dur: 0.16, type: 'sawtooth', gain: 0.12 });
    // Baque de mergulho: thump grave + bafo de ar por baixo do corpo.
    this._tone({ freq: 150, to: 45, dur: 0.2, type: 'sine', gain: 0.22 });
    this._noise({ dur: 0.3, gain: 0.14, freq: 500, sweepTo: 120, type: 'lowpass', q: 0.7, delay: 0.02 });
  }

  // Recarga do dash pronta: blip curto e agudo, abaixo do resto do mix.
  dashReady() {
    this._tone({ freq: 880, to: 1180, dur: 0.055, type: 'sine', gain: 0.06 });
  }

  // Pad de impulso: mola ascendente (dois tons) + sopro de ar subindo.
  bounce(vol = 1) {
    this._tone({ freq: 240, to: 720, dur: 0.16, type: 'sine', gain: 0.14 * vol });
    this._tone({ freq: 480, to: 1180, dur: 0.1, type: 'triangle', gain: 0.07 * vol, delay: 0.02 });
    this._noise({ dur: 0.16, gain: 0.09 * vol, freq: 700, sweepTo: 2600, q: 0.9 });
  }

  land() {
    this._tone({ freq: 130, to: 55, dur: 0.09, type: 'sine', gain: 0.12 });
    this._noise({ dur: 0.07, gain: 0.06, freq: 700, q: 1.4 });
  }

  bump(vol = 1) {
    this._tone({ freq: 105, to: 42, dur: 0.14, type: 'square', gain: 0.1 * vol });
    this._noise({ dur: 0.11, gain: 0.08 * vol, freq: 520, q: 1.1 });
  }

  // Impacto dos espinhos: baque metálico + arranhão de ruído.
  spike() {
    this._tone({ freq: 170, to: 46, dur: 0.3, type: 'sawtooth', gain: 0.2 });
    this._tone({ freq: 94, to: 38, dur: 0.36, type: 'square', gain: 0.1, delay: 0.02 });
    this._noise({ dur: 0.24, gain: 0.16, freq: 1500, sweepTo: 170, q: 1.1 });
  }

  breakBlock(vol = 1) {
    this._noise({ dur: 0.24, gain: 0.24 * vol, freq: 1700, sweepTo: 220, type: 'bandpass', q: 0.8 });
    this._tone({ freq: 190, to: 58, dur: 0.2, type: 'square', gain: 0.1 * vol });
  }

  // Quebra de bloco em combo: o som base mais um tom agudo que sobe com a
  // sequência (passo limitado a 8 para não estourar o mix).
  comboBreak(step = 1) {
    this.breakBlock();
    const freq = 520 + Math.min(step, 8) * 90;
    this._tone({ freq, to: freq * 1.28, dur: 0.13, type: 'triangle', gain: 0.11 });
  }

  eliminate(vol = 1) {
    this._tone({ freq: 420, to: 65, dur: 0.55, type: 'sawtooth', gain: 0.16 * vol });
    this._noise({ dur: 0.5, gain: 0.14 * vol, freq: 900, sweepTo: 110, q: 0.8 });
  }

  laser() {
    this._noise({ dur: 0.24, gain: 0.22, freq: 2600, sweepTo: 500, type: 'highpass', q: 0.7 });
    this._tone({ freq: 940, to: 120, dur: 0.2, type: 'square', gain: 0.08 });
  }

  wave() {
    this._tone({ freq: 660, dur: 0.1, type: 'triangle', gain: 0.16, delay: 0 });
    this._tone({ freq: 880, dur: 0.14, type: 'triangle', gain: 0.16, delay: 0.12 });
    this._noise({ dur: 0.16, gain: 0.05, freq: 3000, q: 1.2, delay: 0.02 });
  }

  victory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this._tone({ freq: f, dur: 0.34, type: 'triangle', gain: 0.2, delay: i * 0.13 });
      this._tone({ freq: f / 2, dur: 0.34, type: 'sine', gain: 0.08, delay: i * 0.13 });
    });
    this._noise({ dur: 0.7, gain: 0.06, freq: 4200, q: 0.6, delay: 0.1 });
  }

  ui() {
    this._tone({ freq: 720, to: 980, dur: 0.06, type: 'triangle', gain: 0.1 });
  }
}

export const audio = new AudioEngine();
