// Procedural audio engine: every sound effect and the music are synthesized with
// WebAudio at runtime (zero download size, no licensing concerns).

import { clamp } from '../core/rng.js';

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.muted = false;          // platform mute (CrazyGames settings / ads)
    this.adMuted = false;
    this.volumes = { master: 0.8, music: 0.45, sfx: 0.85 };
    this.noiseBuf = null;
    this.wind = null;
    this.music = null;
    this.started = false;
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    this.ctx = new AC();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -14;
    this.comp.knee.value = 12;
    this.comp.ratio.value = 4;
    this.comp.attack.value = 0.004;
    this.comp.release.value = 0.2;
    this.master.connect(this.comp);
    this.comp.connect(ctx.destination);
    this.sfxBus = ctx.createGain();
    this.musicBus = ctx.createGain();
    this.sfxBus.connect(this.master);
    this.musicBus.connect(this.master);

    // shared reverb for a sense of space
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._impulse(2.2, 2.5);
    this.reverbSend = ctx.createGain();
    this.reverbSend.gain.value = 0.22;
    this.reverbSend.connect(this.reverb);
    this.reverb.connect(this.master);

    const len = ctx.sampleRate * 2;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    this.applyVolumes();
    // iOS: resume on user gesture
    const resume = () => { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); };
    document.addEventListener('touchend', resume, { passive: true });
    document.addEventListener('click', resume);
    document.addEventListener('keydown', resume);
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      const el = this.music && this.music.el;
      if (document.hidden) { this.ctx.suspend().catch(() => {}); if (el) el.pause(); }
      else { this.ctx.resume().catch(() => {}); if (el && !this.music.stopped) { const p = el.play(); if (p && p.catch) p.catch(() => {}); } }
    });
    this._startWind();
    this.loadSamples();
    return true;
  }

  // CC0 sample bank (see public/assets/CREDITS.md). Synth fallbacks are used
  // until a sample is decoded or when loading fails.
  loadSamples() {
    this.samples = {};
    const names = ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'land', 'land_heavy', 'pad', 'boost', 'checkpoint', 'finish', 'respawn', 'coin', 'core', 'ui_click', 'ui_hover', 'ui_back', 'error', 'purchase', 'reel', 'reveal', 'levelup', 'crumble',
      'swish1', 'swish2', 'swish3', 'swish4', 'swish5', 'swish6', 'slash1', 'slash2', 'slash3', 'hit1', 'hit2', 'hit3', 'stab', 'draw', 'trick', 'gem', 'coins', 'heavy', 'clink1', 'clink2', 'clink3'];
    for (const n of names) {
      fetch(`assets/sfx/${n}.mp3`).then(r => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
        .then(b => this.ctx.decodeAudioData(b))
        .then(buf => { this.samples[n] = buf; })
        .catch(() => {});
    }
  }

  sample(name, vol = 1, rate = 1, reverb = false) {
    const buf = this.samples && this.samples[name];
    if (!buf || !this.ctx) return false;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const g = this.ctx.createGain();
    g.gain.value = vol;
    src.connect(g); g.connect(this.sfxBus);
    if (reverb) g.connect(this.reverbSend);
    src.start();
    return true;
  }

  _impulse(seconds, decay) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  setVolumes(v) {
    this.volumes = { ...this.volumes, ...v };
    this.applyVolumes();
  }

  setPlatformMuted(m) { this.muted = m; this.applyVolumes(); }
  setAdMuted(m) { this.adMuted = m; this.applyVolumes(); }

  applyVolumes() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const m = (this.muted || this.adMuted) ? 0 : this.volumes.master;
    this.master.gain.setTargetAtTime(m, t, 0.05);
    this.sfxBus.gain.setTargetAtTime(this.volumes.sfx, t, 0.05);
    this.musicBus.gain.setTargetAtTime(this.volumes.music * 0.55, t, 0.1);
    if (this.music && this.music.el && !this.music.routed) this.music.el.volume = Math.min(1, m * this.volumes.music * 0.55);
  }

  get now() { return this.ctx ? this.ctx.currentTime : 0; }

  // ---------- primitives ----------
  _env(gainNode, t, a, peak, d, sustain = 0) {
    const g = gainNode.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(0.0001, t);
    g.linearRampToValueAtTime(peak, t + a);
    g.exponentialRampToValueAtTime(Math.max(0.0001, sustain || 0.0001), t + a + d);
  }

  _osc(type, freq, t, dur, peak, dest, opts = {}) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (opts.to) o.frequency.exponentialRampToValueAtTime(opts.to, t + (opts.glide || dur));
    if (opts.detune) o.detune.value = opts.detune;
    const g = ctx.createGain();
    this._env(g, t, opts.attack || 0.005, peak, dur);
    o.connect(g);
    g.connect(dest || this.sfxBus);
    if (opts.reverb) g.connect(this.reverbSend);
    o.start(t);
    o.stop(t + (opts.attack || 0.005) + dur + 0.05);
    return o;
  }

  _noise(t, dur, peak, filterType, freq, q, dest, opts = {}) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = filterType;
    f.frequency.setValueAtTime(freq, t);
    if (opts.to) f.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
    f.Q.value = q || 1;
    const g = ctx.createGain();
    this._env(g, t, opts.attack || 0.002, peak, dur);
    src.connect(f); f.connect(g); g.connect(dest || this.sfxBus);
    if (opts.reverb) g.connect(this.reverbSend);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.1);
  }

  // ---------- game sounds ----------
  footstep(surface = 'concrete', speed = 250) {
    if (!this.ctx) return;
    if (this.sample('step' + (1 + Math.floor(Math.random() * 6)), clamp(speed / 300, 0.35, 1) * 0.55, 0.92 + Math.random() * 0.16)) return;
    const t = this.now;
    const v = clamp(speed / 300, 0.35, 1) * 0.32;
    const base = surface === 'metal' ? 2400 : surface === 'ice' ? 3200 : surface === 'sand' ? 900 : 1500;
    this._noise(t, 0.07, v, 'bandpass', base * (0.85 + Math.random() * 0.3), 1.2);
    this._osc('sine', 90 + Math.random() * 30, t, 0.06, v * 0.7, null, { to: 50 });
    if (surface === 'metal') this._osc('triangle', 1800 + Math.random() * 400, t, 0.08, v * 0.15);
  }

  jump() {
    if (!this.ctx) return;
    const t = this.now;
    // CS-style: a footstep push-off plus a soft cloth whoosh, no arcade blip
    if (this.sample('step' + (1 + Math.floor(Math.random() * 6)), 0.3, 1.08 + Math.random() * 0.08)) {
      this._noise(t + 0.01, 0.12, 0.05, 'bandpass', 900, 0.6, null, { to: 2600 });
      return;
    }
    this._noise(t, 0.09, 0.16, 'highpass', 1800, 0.7, null, { to: 4000 });
    this._osc('sine', 140, t, 0.08, 0.12, null, { to: 220 });
  }

  land(intensity = 0.5, surface = 'concrete') {
    if (!this.ctx) return;
    const t = this.now;
    const v = clamp(intensity, 0.15, 1);
    if (this.sample(v > 0.7 ? 'land_heavy' : 'land', 0.25 + v * 0.45, 0.95 + Math.random() * 0.1)) {
      this._osc('sine', 110, t, 0.1, 0.25 * v, null, { to: 45 });
      return;
    }
    this._osc('sine', 120, t, 0.12, 0.45 * v, null, { to: 40 });
    this._noise(t, 0.1, 0.3 * v, 'lowpass', surface === 'metal' ? 3000 : 1300, 0.8);
    if (surface === 'metal') this._osc('square', 220, t, 0.05, 0.03 * v, null, { to: 180 });
  }

  _startWind() {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 500;
    f.Q.value = 0.6;
    const f2 = ctx.createBiquadFilter();
    f2.type = 'lowpass';
    f2.frequency.value = 2500;
    const g = ctx.createGain();
    g.gain.value = 0;
    src.connect(f); f.connect(f2); f2.connect(g); g.connect(this.sfxBus);
    src.start();
    this.wind = { src, f, g };
  }

  setWind(speed, airborne) {
    if (!this.wind) return;
    const t = this.now;
    const s = clamp((speed - 280) / 1400, 0, 1);
    const vol = s * s * 0.34 * (airborne ? 1 : 0.6);
    this.wind.g.gain.setTargetAtTime(vol, t, 0.12);
    this.wind.f.frequency.setTargetAtTime(350 + s * 1300, t, 0.15);
  }

  silenceWind() { if (this.wind) this.wind.g.gain.setTargetAtTime(0, this.now, 0.05); }

  checkpoint() {
    if (!this.ctx) return;
    const t = this.now;
    if (this.sample('checkpoint', 0.8, 1, true)) { this._osc('sine', 1568, t + 0.08, 0.4, 0.05, null, { reverb: true }); return; }
    [784, 988, 1175].forEach((f, i) => this._osc('triangle', f, t + i * 0.06, 0.35, 0.16, null, { reverb: true }));
    this._osc('sine', 1568, t + 0.18, 0.5, 0.08, null, { reverb: true });
  }

  start() {
    if (!this.ctx) return;
    const t = this.now;
    this._osc('sawtooth', 220, t, 0.25, 0.08, null, { to: 880, glide: 0.2 });
    this._noise(t, 0.2, 0.08, 'highpass', 3000, 0.5);
  }

  finish(gold) {
    if (!this.ctx) return;
    this.sample('finish', 0.7, 1, true);
    const t = this.now;
    const notes = gold ? [523, 659, 784, 1047, 1319] : [523, 659, 784, 1047];
    notes.forEach((f, i) => {
      this._osc('square', f, t + i * 0.09, 0.4, 0.06, null, { reverb: true });
      this._osc('triangle', f * 2, t + i * 0.09, 0.5, 0.07, null, { reverb: true });
    });
    this._osc('sine', 130, t, 0.8, 0.2, null, { to: 65 });
  }

  fail() {
    if (!this.ctx) return;
    const t = this.now;
    this._osc('sawtooth', 300, t, 0.35, 0.09, null, { to: 70 });
    this._noise(t, 0.35, 0.18, 'lowpass', 2000, 0.6, null, { to: 200 });
  }

  respawn() {
    if (!this.ctx) return;
    if (this.sample('respawn', 0.6)) return;
    const t = this.now;
    this._osc('sine', 300, t, 0.25, 0.12, null, { to: 900, reverb: true });
  }

  coin(pitch = 1) {
    if (!this.ctx) return;
    if (this.sample('coin', 0.7, pitch * 1.1)) return;
    const t = this.now;
    this._osc('square', 1318 * pitch, t, 0.06, 0.05);
    this._osc('square', 1760 * pitch, t + 0.05, 0.18, 0.05, null, { reverb: true });
  }

  core() {
    if (!this.ctx) return;
    const t = this.now;
    if (this.sample('core', 0.55, 1.2, true)) { [880, 1319].forEach((f, i) => this._osc('sine', f, t + i * 0.08, 0.6, 0.05, null, { reverb: true })); return; }
    [659, 880, 1109, 1319, 1760].forEach((f, i) => this._osc('sine', f, t + i * 0.05, 0.6, 0.09, null, { reverb: true }));
    this._noise(t, 0.6, 0.06, 'highpass', 6000, 0.5, null, { reverb: true });
  }

  boost() {
    if (!this.ctx) return;
    if (this.sample('boost', 0.6, 1.1)) return;
    const t = this.now;
    this._osc('sawtooth', 120, t, 0.35, 0.12, null, { to: 600 });
    this._noise(t, 0.3, 0.2, 'bandpass', 800, 1, null, { to: 5000 });
  }

  pad() {
    if (!this.ctx) return;
    if (this.sample('pad', 0.75)) return;
    const t = this.now;
    this._osc('sine', 180, t, 0.4, 0.3, null, { to: 720 });
    this._osc('square', 360, t, 0.25, 0.05, null, { to: 1440 });
  }

  crumble() {
    if (!this.ctx) return;
    if (this.sample('crumble', 0.6, 0.8)) return;
    const t = this.now;
    this._noise(t, 0.4, 0.2, 'lowpass', 900, 0.7, null, { to: 200 });
    this._osc('sine', 70, t, 0.3, 0.2, null, { to: 35 });
  }

  swish(heavy = false) {
    if (!this.ctx) return;
    if (this.sample(heavy ? 'heavy' : 'swish' + (1 + Math.floor(Math.random() * 6)), heavy ? 0.7 : 0.55, 0.9 + Math.random() * 0.25)) return;
    const t = this.now;
    this._noise(t, heavy ? 0.22 : 0.15, heavy ? 0.3 : 0.22, 'bandpass', heavy ? 900 : 1400, 2.2, null, { to: heavy ? 3500 : 5000, attack: 0.03 });
  }

  // knife hits a surface: metal clash + low thump
  knifeHit(heavy = false) {
    if (!this.ctx) return;
    this.sample('hit' + (1 + Math.floor(Math.random() * 3)), heavy ? 0.8 : 0.6, 0.95 + Math.random() * 0.15);
    this._osc('sine', heavy ? 90 : 130, this.now, 0.1, heavy ? 0.3 : 0.18, null, { to: 50 });
  }

  slashSound(step = 0) {
    if (!this.ctx) return;
    if (!this.sample('slash' + (1 + (step % 3)), 0.5, 1 + step * 0.06)) this.swish(false);
  }

  stabSound() {
    if (!this.ctx) return;
    if (!this.sample('stab', 0.7, 1.05)) this.swish(true);
  }

  drawSound() { if (this.ctx) this.sample('draw', 0.45, 1.1); }
  clink() { if (this.ctx) this.sample('clink' + (1 + Math.floor(Math.random() * 3)), 0.35, 1.2 + Math.random() * 0.3); }
  gem(pitch = 1) { if (this.ctx && !this.sample('gem', 0.7, pitch)) this.coin(pitch); }
  coinsBurst() { if (this.ctx && !this.sample('coins', 0.7)) this.coin(1.2); }

  shatter() {
    if (!this.ctx) return;
    this.sample('gem', 0.8, 0.8);
    this._noise(this.now, 0.25, 0.25, 'highpass', 3000, 0.8, null, { to: 9000 });
    [1568, 2093, 2637].forEach((f, i) => this._osc('triangle', f, this.now + i * 0.04, 0.25, 0.04, null, { reverb: true }));
  }

  milestone(level = 0) {
    if (!this.ctx) return;
    const t = this.now;
    [523, 784, 1047].forEach((f, i) => this._osc('square', f * (1 + level * 0.12), t + i * 0.05, 0.16, 0.05, null, { reverb: true }));
    this._noise(t, 0.4, 0.12, 'bandpass', 1500, 1, null, { to: 6000 });
  }

  trick(intensity = 1) {
    if (!this.ctx) return;
    if (this.sample('trick', 0.35, 1.2 + Math.random() * 0.2)) { setTimeout(() => this.clink(), 420 + intensity * 120); return; }
    const t = this.now;
    for (let i = 0; i < 2 + Math.floor(intensity * 2); i++) {
      this._noise(t + i * 0.07, 0.08, 0.08, 'bandpass', 2400 + i * 400, 3, null, { attack: 0.02 });
    }
    this._osc('triangle', 2600, t + 0.05, 0.05, 0.02);
  }

  flick() {
    if (!this.ctx) return;
    const t = this.now;
    this._osc('square', 2200 + Math.random() * 400, t, 0.03, 0.04);
    this._noise(t, 0.04, 0.06, 'highpass', 5000, 1);
  }

  uiHover() {
    if (!this.ctx) return;
    if (this.sample('ui_hover', 0.35)) return;
    this._osc('sine', 1800, this.now, 0.035, 0.03);
  }

  uiClick() {
    if (!this.ctx) return;
    if (this.sample('ui_click', 0.6)) return;
    const t = this.now;
    this._osc('triangle', 900, t, 0.05, 0.08);
    this._osc('sine', 1400, t + 0.02, 0.06, 0.05);
  }

  uiBack() {
    if (!this.ctx) return;
    if (this.sample('ui_back', 0.6)) return;
    this._osc('triangle', 700, this.now, 0.07, 0.07, null, { to: 450 });
  }

  error() {
    if (!this.ctx) return;
    if (this.sample('error', 0.6)) return;
    const t = this.now;
    this._osc('square', 200, t, 0.12, 0.05);
    this._osc('square', 150, t + 0.12, 0.15, 0.05);
  }

  purchase() {
    if (!this.ctx) return;
    if (this.sample('purchase', 0.7)) return;
    const t = this.now;
    [1046, 1318, 1568].forEach((f, i) => this._osc('triangle', f, t + i * 0.05, 0.2, 0.08, null, { reverb: true }));
  }

  reelTick(p = 1) {
    if (!this.ctx) return;
    if (this.sample('reel', 0.5, p)) return;
    this._osc('square', 1600 * p, this.now, 0.025, 0.05);
  }

  reveal(rarityIndex = 0) {
    if (!this.ctx) return;
    this.sample('reveal', 0.5 + rarityIndex * 0.06, 0.9 + rarityIndex * 0.05, true);
    const t = this.now;
    const base = 392 * Math.pow(1.122, rarityIndex);
    const chord = [1, 1.25, 1.5, 2, 2.5];
    chord.slice(0, 3 + Math.min(2, Math.floor(rarityIndex / 2))).forEach((m, i) => {
      this._osc('sawtooth', base * m, t + i * 0.04, 1.2, 0.04, null, { reverb: true, attack: 0.02 });
      this._osc('sine', base * m * 2, t + i * 0.04, 1.4, 0.05, null, { reverb: true });
    });
    if (rarityIndex >= 4) this._noise(t, 1.2, 0.08, 'highpass', 7000, 0.5, null, { reverb: true });
    this._osc('sine', 80, t, 0.6, 0.3, null, { to: 40 });
  }

  levelUp() {
    if (!this.ctx) return;
    this.sample('levelup', 0.7);
    const t = this.now;
    [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => this._osc('square', f, t + i * 0.07, 0.25, 0.05, null, { reverb: true }));
  }

  streak(level) {
    if (!this.ctx) return;
    const f = 600 * Math.pow(1.06, Math.min(level, 24));
    this._osc('triangle', f, this.now, 0.08, 0.05);
  }

  // ---------- music ----------
  playMusic(track) {
    if (!this.ctx) return;
    if (this.music && this.music.track === track) return;
    this.stopMusic();
    // streamed CC0 tracks; the synth sequencer stays as a fallback
    this.music = new StreamMusic(this, track);
    this.music.start();
  }

  stopMusic() {
    if (this.music) { this.music.stop(); this.music = null; }
  }
}

// Streams the CC0 soundtrack (assets/music) through the music bus. The menu
// loops one track; runs rotate through a playlist so retries never restart it.
const RUN_TRACKS = ['run1', 'run2', 'run3', 'run4', 'run5', 'run6'];
let runCursor = Math.floor(Math.random() * RUN_TRACKS.length);

class StreamMusic {
  constructor(engine, track) {
    this.e = engine;
    this.track = track;
    const el = document.createElement('audio');
    el.preload = 'auto';
    el.loop = track === 'menu';
    this.el = el;
    const ctx = engine.ctx;
    this.out = ctx.createGain();
    this.out.gain.value = 0;
    this.out.connect(engine.musicBus);
    this.routed = false;
    try { ctx.createMediaElementSource(el).connect(this.out); this.routed = true; } catch (e) { /* plays unrouted */ }
    el.addEventListener('ended', () => { if (!this.stopped && !el.loop) this.next(); });
    el.addEventListener('error', () => this.fallback());
  }

  file() {
    if (this.track === 'menu') return 'menu';
    const f = RUN_TRACKS[runCursor % RUN_TRACKS.length];
    return f;
  }

  start() {
    this.el.src = `assets/music/${this.file()}.mp3`;
    const p = this.el.play();
    if (p && p.catch) p.catch(() => {});
    const t = this.e.ctx.currentTime;
    this.out.gain.cancelScheduledValues(t);
    this.out.gain.setValueAtTime(0.0001, t);
    this.out.gain.linearRampToValueAtTime(0.95, t + 1.4);
    this.e.applyVolumes();
  }

  next() {
    runCursor++;
    this.el.src = `assets/music/${this.file()}.mp3`;
    const p = this.el.play();
    if (p && p.catch) p.catch(() => {});
  }

  fallback() {
    if (this.stopped || this.synth) return;
    this.synth = new MusicPlayer(this.e, this.track);
    this.synth.start();
  }

  stop() {
    this.stopped = true;
    if (this.track !== 'menu') runCursor++; // next run starts on a fresh track
    const t = this.e.ctx.currentTime;
    this.out.gain.cancelScheduledValues(t);
    this.out.gain.setValueAtTime(this.out.gain.value, t);
    this.out.gain.linearRampToValueAtTime(0.0001, t + 0.5);
    const el = this.el;
    setTimeout(() => { el.pause(); el.removeAttribute('src'); el.load(); try { this.out.disconnect(); } catch (e) { /* noop */ } }, 600);
    if (this.synth) this.synth.stop();
  }
}

// Simple step sequencer synth. Two tracks: 'menu' (chill synthwave) and 'run' (driving).
const SCALE_MINOR = [0, 2, 3, 5, 7, 8, 10];

class MusicPlayer {
  constructor(engine, track) {
    this.e = engine;
    this.track = track;
    this.bpm = track === 'menu' ? 96 : 128;
    this.step = 0;
    this.timer = null;
    this.out = engine.ctx.createGain();
    this.out.gain.value = 0;
    this.filter = engine.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = track === 'menu' ? 2600 : 5200;
    this.out.connect(this.filter);
    this.filter.connect(engine.musicBus);
    this.delay = engine.ctx.createDelay(1);
    this.delay.delayTime.value = (60 / this.bpm) * 0.75;
    this.fb = engine.ctx.createGain();
    this.fb.gain.value = 0.3;
    this.delay.connect(this.fb); this.fb.connect(this.delay);
    this.delay.connect(this.out);
    this.nextTime = 0;
    // progression (scale degrees, root A)
    this.prog = track === 'menu' ? [0, 5, 3, 4] : [0, 0, 5, 6, 3, 3, 4, 4];
    this.root = 57; // A3
  }

  midi(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  degree(d, octave = 0) {
    const i = ((d % 7) + 7) % 7;
    const o = Math.floor(d / 7);
    return this.root + SCALE_MINOR[i] + 12 * (o + octave);
  }

  start() {
    const ctx = this.e.ctx;
    this.nextTime = ctx.currentTime + 0.1;
    this.out.gain.setTargetAtTime(1, ctx.currentTime, 0.8);
    this.timer = setInterval(() => this.schedule(), 50);
  }

  stop() {
    clearInterval(this.timer);
    const ctx = this.e.ctx;
    this.out.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
    const out = this.out;
    setTimeout(() => { try { out.disconnect(); } catch (e) { /* ignore */ } }, 2000);
  }

  schedule() {
    const ctx = this.e.ctx;
    if (ctx.state !== 'running') { this.nextTime = ctx.currentTime + 0.1; return; }
    const stepDur = 60 / this.bpm / 4;
    while (this.nextTime < ctx.currentTime + 0.2) {
      this.playStep(this.step, this.nextTime, stepDur);
      this.step++;
      this.nextTime += stepDur;
    }
  }

  voice(type, freq, t, dur, vol, opts = {}) {
    const ctx = this.e.ctx;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    if (opts.detune) o.detune.value = opts.detune;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + (opts.a || 0.01));
    g.gain.setValueAtTime(vol * (opts.s || 0.7), t + dur * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + (opts.r || 0.1));
    let node = o;
    if (opts.lp) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(opts.lp, t);
      if (opts.lpTo) f.frequency.exponentialRampToValueAtTime(opts.lpTo, t + dur);
      f.Q.value = opts.q || 4;
      o.connect(f);
      node = f;
    }
    node.connect(g);
    g.connect(this.out);
    if (opts.send) g.connect(this.delay);
    o.start(t);
    o.stop(t + dur + (opts.r || 0.1) + 0.05);
  }

  kick(t, vol = 0.55) {
    const ctx = this.e.ctx;
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g); g.connect(this.out);
    o.start(t); o.stop(t + 0.35);
    // sidechain duck
    this.out.gain.setValueAtTime(0.55, t);
    this.out.gain.linearRampToValueAtTime(1, t + 0.18);
  }

  hat(t, vol = 0.06, open = false) {
    const ctx = this.e.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.e.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 8000;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (open ? 0.18 : 0.04));
    src.connect(f); f.connect(g); g.connect(this.out);
    src.start(t, Math.random()); src.stop(t + 0.2);
  }

  snare(t, vol = 0.18) {
    const ctx = this.e.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.e.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1800;
    f.Q.value = 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    src.connect(f); f.connect(g); g.connect(this.out);
    g.connect(this.e.reverbSend);
    src.start(t, Math.random()); src.stop(t + 0.25);
    this.voice('triangle', 190, t, 0.06, 0.12, { r: 0.05 });
  }

  playStep(step, t, sd) {
    const bar = Math.floor(step / 16);
    const s = step % 16;
    const chordDeg = this.prog[bar % this.prog.length];
    const section = Math.floor(bar / 8) % 4; // arrangement variation
    if (this.track === 'menu') {
      if (s === 0) {
        // pad chord
        [0, 2, 4, 7].forEach((iv, i) => {
          const f = this.midi(this.degree(chordDeg + iv, 0));
          this.voice('sawtooth', f, t, sd * 16, 0.035, { a: 0.6, r: 0.8, lp: 900, q: 1, detune: i * 6 - 9 });
          this.voice('sawtooth', f, t, sd * 16, 0.025, { a: 0.6, r: 0.8, lp: 900, q: 1, detune: 9 - i * 6 });
        });
      }
      if (s % 4 === 0) this.voice('triangle', this.midi(this.degree(chordDeg, -2)), t, sd * 3, 0.16, { r: 0.05 });
      if (section > 0 && s % 2 === 0) {
        const arp = [0, 2, 4, 7, 9, 7, 4, 2];
        const f = this.midi(this.degree(chordDeg + arp[(s / 2) % 8], 1));
        this.voice('square', f, t, sd * 1.2, 0.03, { lp: 2400, send: true, r: 0.05 });
      }
      if (section >= 2) {
        if (s === 0 || s === 8) this.kick(t, 0.35);
        if (s === 4 || s === 12) this.snare(t, 0.08);
        if (s % 2 === 1) this.hat(t, 0.025);
      }
    } else {
      // driving run track
      if (s % 4 === 0) this.kick(t, 0.5);
      if (s === 4 || s === 12) this.snare(t, 0.15);
      if (s % 2 === 1) this.hat(t, 0.05, s === 7 || s === 15);
      if (s % 2 === 0 || s === 15) this.hat(t, 0.02);
      // offbeat bass
      const bassNote = this.degree(chordDeg, -2);
      if (s % 4 === 2 || s % 4 === 3) this.voice('sawtooth', this.midi(bassNote), t, sd * 0.9, 0.12, { lp: 700, lpTo: 200, q: 8, r: 0.03 });
      if (s % 4 === 0) this.voice('square', this.midi(bassNote - 12), t, sd * 1.5, 0.08, { lp: 300, r: 0.03 });
      // lead arp
      if (section !== 0 || bar % 2 === 1) {
        const pat = [0, 4, 7, 9, 7, 4, 11, 7, 0, 4, 7, 12, 9, 7, 4, 2];
        const n = this.degree(chordDeg + (pat[s] % 7) + 7 * Math.floor(pat[s] / 7) * 0, 1) + (pat[s] >= 7 ? 12 : 0);
        this.voice('sawtooth', this.midi(n), t, sd * 0.8, 0.028, { lp: 3500, lpTo: 1200, q: 3, send: true, r: 0.04 });
      }
      if (s === 0 && bar % 2 === 0) {
        [0, 2, 4].forEach((iv, i) => {
          const f = this.midi(this.degree(chordDeg + iv, 0));
          this.voice('sawtooth', f, t, sd * 30, 0.02, { a: 0.3, r: 0.6, lp: 1400, q: 1, detune: i * 7 - 7 });
        });
      }
    }
  }
}

export const Audio = new AudioEngine();
