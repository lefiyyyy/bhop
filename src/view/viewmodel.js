// First-person viewmodel: gloved hand + knife with sway, bob, landing dip,
// on-demand spins and mid-air tricks, 3-hit slash combo, lunge stab, three
// inspects, hit-stop, skin aura particles, slash trails and a menu showcase.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildKnife, buildHand, sleeveMaterial } from './weapons.js';
import { makeSkinMaterials } from './skins.js';
import { particleSprite } from '../world/textures.js';
import { clamp, damp } from '../core/rng.js';

const easeInOut = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const bell = (t) => Math.sin(Math.PI * clamp(t, 0, 1));
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

// ---------------------------------------------------------------- tricks
// Each returns per-frame offsets: knife rotation/position relative to the hand
// (kRot/kPos) and whole-arm offsets (aRot/aPos). t in [0,1].
const TRICKS = {
  twirl: { dur: 0.55, fn: (t, o) => { o.kRot.y = easeInOut(t) * Math.PI * 2; o.aRot.z = bell(t) * 0.15; } },
  doubleTwirl: { dur: 0.75, fn: (t, o) => { o.kRot.y = easeInOut(t) * Math.PI * 4; o.aRot.z = bell(t) * 0.2; o.aPos.y = bell(t) * 1.5; } },
  roll: { dur: 0.6, fn: (t, o) => { o.kRot.z = -easeInOut(t) * Math.PI * 2; o.aRot.y = bell(t) * 0.2; } },
  helicopter: {
    dur: 1.0, fn: (t, o) => {
      // knife spins flat like a rotor between the fingers
      const w = bell(t);
      o.aPos.set(-3 * w, 4 * w, 2 * w);
      o.aRot.x = -0.5 * w;
      o.kRot.x = easeInOut(seg(t, 0.1, 0.9)) * Math.PI * 6;
      o.release = t > 0.1 && t < 0.9;
    },
  },
  flip: {
    dur: 0.85, fn: (t, o) => {
      const air = seg(t, 0.12, 0.82);
      o.kPos.y = bell(air) * 14;
      o.kPos.z = -bell(air) * 3;
      o.kRot.x = -easeInOut(air) * Math.PI * 2;
      o.aPos.y = -bell(t) * 2 + (t < 0.15 ? Math.sin(t / 0.15 * Math.PI) * 2 : 0);
      o.release = air > 0 && air < 1;
    },
  },
  bigFlip: {
    dur: 1.05, fn: (t, o) => {
      const air = seg(t, 0.1, 0.88);
      o.kPos.y = bell(air) * 22;
      o.kPos.x = Math.sin(air * Math.PI * 2) * 2;
      o.kRot.x = -easeInOut(air) * Math.PI * 4;
      o.kRot.y = easeInOut(air) * Math.PI;
      o.aPos.y = -bell(t) * 3;
      o.release = air > 0 && air < 1;
    },
  },
  throwCatch: {
    dur: 1.3, fn: (t, o) => {
      // toss high over the shoulder, arm sweeps up to catch it
      const air = seg(t, 0.12, 0.85);
      o.kPos.y = bell(air) * 30;
      o.kPos.x = -Math.sin(air * Math.PI) * 6;
      o.kPos.z = -bell(air) * 8;
      o.kRot.z = easeInOut(air) * Math.PI * 4;
      o.kRot.x = -easeInOut(air) * Math.PI * 2;
      o.aPos.y = bell(seg(t, 0.55, 1)) * 5 - bell(seg(t, 0, 0.2)) * 3;
      o.aRot.z = bell(seg(t, 0.55, 1)) * 0.3;
      o.release = air > 0 && air < 1;
    },
  },
  bladeDance: {
    dur: 1.1, fn: (t, o) => {
      // rapid alternating flips across the fingers
      const k = t * 4;
      const step = Math.floor(k), f = easeInOut(k - step);
      o.kRot.z = (step % 2 ? 1 - f : f) * Math.PI * (step % 2 ? -1 : 1);
      o.kRot.y = easeInOut(t) * Math.PI * 2;
      o.aRot.y = Math.sin(t * Math.PI * 4) * 0.12;
      o.aPos.y = bell(t) * 2;
    },
  },
  reverseGrip: {
    dur: 1.0, fn: (t, o) => {
      // flick into reverse grip, hold, flick back
      const a = easeOutBack(seg(t, 0, 0.3)), b = easeInOut(seg(t, 0.65, 1));
      o.kRot.z = (a - b) * Math.PI;
      o.aRot.x = (a - b) * 0.25;
      o.aPos.y = -(a - b) * 2;
    },
  },
  ringSpin: {
    dur: 0.75, fn: (t, o, k) => {
      o.pivot = k.ringAt || null;
      o.kRot.z = easeInOut(t) * Math.PI * 4;
      o.aRot.z = bell(t) * 0.1;
    },
  },
  ringStorm: {
    dur: 1.2, fn: (t, o, k) => {
      o.pivot = k.ringAt || null;
      o.kRot.z = easeInOut(t) * Math.PI * 8;
      o.aPos.y = bell(t) * 3;
      o.aRot.z = Math.sin(t * Math.PI * 2) * 0.2;
    },
  },
  balisongAerial: {
    dur: 1.0, fn: (t, o) => {
      const a = easeInOut(seg(t, 0, 0.45)), b = easeInOut(seg(t, 0.55, 1));
      o.handleA = (a - b) * Math.PI;
      o.handleB = -(a - b) * Math.PI;
      o.kRot.y = easeInOut(t) * Math.PI * 2;
      o.aRot.z = bell(t) * 0.2;
    },
  },
  balisongFan: {
    dur: 1.2, fn: (t, o) => {
      const s = Math.sin(t * Math.PI * 4);
      o.handleA = Math.max(0, s) * Math.PI;
      o.handleB = -Math.max(0, -s) * Math.PI;
      o.kRot.z = Math.sin(t * Math.PI * 2) * 0.6;
      o.kRot.y = easeInOut(t) * Math.PI * 2;
    },
  },
  balisongStorm: {
    dur: 1.6, fn: (t, o) => {
      const s = Math.sin(t * Math.PI * 6);
      o.handleA = Math.max(0, s) * Math.PI;
      o.handleB = -Math.max(0, -s) * Math.PI;
      const air = seg(t, 0.45, 0.85);
      o.kPos.y = bell(air) * 18;
      o.kRot.x = -easeInOut(air) * Math.PI * 2;
      o.kRot.y = easeInOut(t) * Math.PI * 4;
      o.release = air > 0 && air < 1;
    },
  },
  // ---- extra tricks (flip / gut / huntsman / karambit / palm) ----
  flipOpen: {
    dur: 1.1, fn: (t, o) => {
      const close = easeInOut(seg(t, 0, 0.25)), open = easeOutBack(seg(t, 0.5, 0.68));
      o.handleA = Math.PI * 0.97 * close * (1 - open);
      o.aRot.z = bell(seg(t, 0.45, 0.85)) * 0.28;
      o.aPos.y = -bell(seg(t, 0, 0.5)) * 1.2 + bell(seg(t, 0.5, 0.85)) * 1.6;
    },
  },
  cartwheel: {
    dur: 1.0, fn: (t, o, k) => {
      o.pivot = k.ringAt || null;
      o.kRot.x = easeInOut(t) * Math.PI * 4;
      o.aRot.y = bell(t) * 0.25;
      o.aPos.y = bell(t) * 1.2;
    },
  },
  hookFlick: {
    dur: 0.7, fn: (t, o) => {
      const a = bell(seg(t, 0, 0.6));
      o.kRot.x = -a * 1.3;
      o.kRot.z = Math.sin(t * Math.PI * 2) * 0.3;
      o.aPos.z = -a * 3;
      o.aRot.x = a * 0.2;
    },
  },
  palmSpin: {
    dur: 1.3, fn: (t, o) => {
      const lay = easeInOut(seg(t, 0, 0.15)) * (1 - easeInOut(seg(t, 0.85, 1)));
      o.kRot.x = -lay * Math.PI / 2;
      o.kRot.z = easeInOut(seg(t, 0.12, 0.88)) * Math.PI * 6;
      o.aPos.y = lay * 1.5;
      o.aRot.x = lay * 0.3;
    },
  },
  heavySlam: {
    dur: 1.0, fn: (t, o) => {
      const u = seg(t, 0.1, 0.75);
      const sl = u < 0.5 ? easeOut(u * 2) * 0.5 : 0.5 + easeInOut((u - 0.5) * 2) * 0.5;
      o.kRot.z = -sl * Math.PI * 2;
      o.aPos.y = bell(seg(t, 0, 0.5)) * 3 - bell(seg(t, 0.75, 1)) * 2;
      o.aRot.x = -bell(seg(t, 0.75, 1)) * 0.25;
    },
  },
  toss: {
    dur: 0.9, fn: (t, o) => {
      const air = seg(t, 0.1, 0.85);
      o.kPos.y = bell(air) * 18;
      o.kRot.z = easeInOut(air) * Math.PI * 3;
      o.kRot.y = easeInOut(air) * Math.PI * 2;
      o.release = air > 0 && air < 1;
    },
  },
};

const TRICK_LABELS = {
  twirl: 'TWIRL', doubleTwirl: 'DOUBLE TWIRL', roll: 'KNUCKLE ROLL', helicopter: 'HELICOPTER', flip: 'FLIP', bigFlip: 'SKY FLIP',
  throwCatch: 'OVER THE TOP', bladeDance: 'BLADE DANCE', reverseGrip: 'REVERSE FLICK', ringSpin: 'RING SPIN', ringStorm: 'RING STORM',
  balisongAerial: 'AERIAL', balisongFan: 'FAN', balisongStorm: 'BUTTERFLY STORM', toss: 'TOSS',
  flipOpen: 'FLIP OPEN', cartwheel: 'CARTWHEEL', hookFlick: 'HOOK FLICK', palmSpin: 'PALM SPIN', heavySlam: 'HAMMER',
};

const TRICKSETS = {
  tactical: [['twirl', 'roll', 'reverseGrip'], ['doubleTwirl', 'flip', 'bladeDance'], ['bigFlip', 'helicopter', 'throwCatch']],
  talon: [['ringSpin', 'cartwheel'], ['cartwheel', 'reverseGrip', 'ringSpin'], ['ringStorm', 'cartwheel', 'throwCatch']],
  flip: [['flipOpen'], ['flipOpen', 'twirl'], ['flipOpen', 'bigFlip', 'throwCatch']],
  gut: [['hookFlick', 'twirl'], ['hookFlick', 'roll', 'reverseGrip'], ['palmSpin', 'hookFlick', 'throwCatch']],
  huntsman: [['heavySlam'], ['twirl', 'heavySlam'], ['bigFlip', 'heavySlam', 'throwCatch']],
  balisong: [['balisongAerial'], ['balisongAerial', 'balisongFan'], ['balisongStorm', 'balisongFan', 'throwCatch']],
  bayonet: [['twirl', 'roll'], ['flip', 'doubleTwirl', 'reverseGrip'], ['bigFlip', 'helicopter', 'throwCatch']],
  kukri: [['roll', 'twirl'], ['flip', 'bladeDance'], ['bigFlip', 'throwCatch', 'helicopter']],
  cleaver: [['roll', 'flip'], ['flip', 'doubleTwirl'], ['bigFlip', 'throwCatch']],
  kunai: [['ringSpin', 'toss'], ['toss', 'ringSpin', 'bladeDance'], ['ringStorm', 'throwCatch', 'helicopter']],
};

// short "catch" beat between chained tricks: the arm dips and settles
const CATCH = { dur: 0.32, fn: (t, o) => { o.aPos.y = -Math.sin(t * Math.PI) * 1.6; o.aRot.x = Math.sin(t * Math.PI) * 0.12; } };

// full knife routines for the SPIN button (2–4 s each, original sequences)
const ROUTINES = {
  tactical: [['twirl', 'flip', 'doubleTwirl'], ['reverseGrip', 'bladeDance', 'throwCatch'], ['helicopter', 'bigFlip'], ['roll', 'palmSpin', 'throwCatch']],
  talon: [['ringSpin', 'ringStorm'], ['cartwheel', 'ringSpin', 'throwCatch'], ['reverseGrip', 'ringStorm', 'cartwheel'], ['cartwheel', 'palmSpin', 'ringStorm']],
  flip: [['flipOpen', 'doubleTwirl', 'flipOpen'], ['palmSpin', 'flipOpen'], ['flipOpen', 'helicopter', 'throwCatch']],
  gut: [['hookFlick', 'palmSpin', 'hookFlick'], ['roll', 'hookFlick', 'throwCatch'], ['reverseGrip', 'palmSpin', 'bigFlip']],
  huntsman: [['heavySlam', 'palmSpin', 'heavySlam'], ['helicopter', 'heavySlam'], ['doubleTwirl', 'throwCatch', 'heavySlam']],
  balisong: [['balisongAerial', 'balisongFan', 'balisongStorm'], ['balisongFan', 'throwCatch'], ['balisongAerial', 'bigFlip', 'balisongAerial']],
  bayonet: [['twirl', 'flip', 'reverseGrip'], ['helicopter', 'throwCatch'], ['doubleTwirl', 'bigFlip', 'roll']],
  kukri: [['roll', 'bladeDance', 'flip'], ['helicopter', 'throwCatch'], ['twirl', 'bigFlip']],
  cleaver: [['roll', 'flip', 'doubleTwirl'], ['bigFlip', 'throwCatch'], ['reverseGrip', 'helicopter']],
  kunai: [['toss', 'ringSpin', 'throwCatch'], ['ringStorm', 'toss'], ['helicopter', 'bladeDance', 'toss']],
};

// ---------------------------------------------------------------- inspects
const INSPECTS = [
  {
    dur: 3.2, fn: (t, o, k) => {
      const w = easeOut(seg(t, 0, 0.18)) * (1 - easeInOut(seg(t, 0.85, 1)));
      o.aPos.set(-6 * w, 3 * w, 2 * w);
      const turn = easeInOut(seg(t, 0.2, 0.5)) * Math.PI * 0.9 - easeInOut(seg(t, 0.55, 0.8)) * Math.PI * 0.9;
      o.aRot.set(Math.sin(t * Math.PI * 2) * 0.1 * w, turn * w, -0.9 * w);
      if (k.handles) {
        const a = Math.sin(seg(t, 0.3, 0.8) * Math.PI * 3);
        o.handleA = Math.max(0, a) * Math.PI * w;
        o.handleB = -Math.max(0, -a) * Math.PI * w;
      }
      o.kRot.y = easeInOut(seg(t, 0.6, 0.8)) * Math.PI * 2 * w;
    },
  },
  {
    // "flex": bring the blade close, run along the edge, tap the spine
    dur: 3.4, fn: (t, o) => {
      const w = easeOut(seg(t, 0, 0.2)) * (1 - easeInOut(seg(t, 0.82, 1)));
      o.aPos.set(-9 * w, 5 * w, 6 * w);
      o.aRot.set(-0.3 * w, (0.4 + Math.sin(seg(t, 0.2, 0.8) * Math.PI) * 0.8) * w, -1.2 * w);
      o.kRot.z = Math.sin(seg(t, 0.55, 0.75) * Math.PI * 2) * 0.25 * w;
      o.kRot.x = easeInOut(seg(t, 0.25, 0.5)) * Math.PI * w - easeInOut(seg(t, 0.5, 0.7)) * Math.PI * w;
    },
  },
  {
    // "showcase": the knife floats out of the hand and turns in front of you
    dur: 3.6, fn: (t, o) => {
      const w = easeOut(seg(t, 0.05, 0.25)) * (1 - easeInOut(seg(t, 0.78, 0.95)));
      o.aPos.set(-2 * w, -4 * w, 0);
      o.kPos.set(-10 * w, 12 * w, -6 * w);
      o.kRot.set(0.4 * w, easeInOut(seg(t, 0.2, 0.8)) * Math.PI * 4, -0.6 * w);
      o.release = w > 0.05;
    },
  },
];

const SLASH = [
  { dur: 0.32, fn: (t, o) => { const e = t < 0.35 ? -easeOut(t / 0.35) : -1 + easeInOut((t - 0.35) / 0.65); o.aRot.y = -e * 0.9; o.aRot.z = e * 0.7; o.aPos.x = e * 5; o.aPos.z = -bell(t) * 4; } },
  { dur: 0.32, fn: (t, o) => { const e = t < 0.35 ? easeOut(t / 0.35) : 1 - easeInOut((t - 0.35) / 0.65); o.aRot.y = -e * 0.8; o.aRot.z = e * 0.9; o.aPos.x = e * 5; o.aPos.y = e * 2; o.aPos.z = -bell(t) * 4; } },
  { dur: 0.42, fn: (t, o) => { const e = t < 0.3 ? easeOut(t / 0.3) : 1 - easeInOut((t - 0.3) / 0.7); o.aRot.x = e * 1.1 - bell(seg(t, 0, 0.25)) * 0.6; o.aPos.y = -e * 4 + bell(seg(t, 0, 0.25)) * 4; o.aPos.z = -bell(t) * 6; o.kRot.y = e * Math.PI * 0.5; } },
];
const STAB = { dur: 0.6, fn: (t, o) => { const e = t < 0.25 ? easeInOut(t / 0.25) : t < 0.42 ? 1 : 1 - easeInOut((t - 0.42) / 0.58); o.aPos.z = -e * 14; o.aPos.y = e * 2.5; o.aRot.x = -e * 0.95; o.aPos.x = -e * 4; } };
const DRAW = { dur: 0.7, fn: (t, o) => { const e = 1 - easeOutBack(t); o.aPos.y = -e * 18; o.aRot.x = e * 1.2; o.kRot.y = (1 - easeOut(t)) * Math.PI * 2; } };

function zeroOffsets(o) {
  o.kPos.set(0, 0, 0); o.kRot.set(0, 0, 0); o.aPos.set(0, 0, 0); o.aRot.set(0, 0, 0);
  o.handleA = 0; o.handleB = 0; o.release = false; o.pivot = null;
}

// ---------------------------------------------------------------- aura FX
const AURA = {
  embers: { color: [1, 0.45, 0.1], color2: [1, 0.85, 0.3], vel: [0, 9, 0], spread: 3, size: 1.6, life: 0.9, grav: -4 },
  frost: { color: [0.6, 0.9, 1], color2: [1, 1, 1], vel: [0, -2, 0], spread: 2, size: 1.3, life: 1.2, grav: 2 },
  sparks: { color: [0.3, 0.9, 1], color2: [1, 0.3, 0.95], vel: [0, 0, 0], spread: 14, size: 1.0, life: 0.4, grav: 10 },
  void: { color: [0.6, 0.2, 1], color2: [1, 0.3, 0.8], vel: [0, 0, 0], spread: 4, size: 1.8, life: 0.8, grav: 0, swirl: true },
  electric: { color: [0.5, 0.9, 1], color2: [1, 1, 1], vel: [0, 0, 0], spread: 18, size: 0.9, life: 0.18, grav: 0 },
  rainbow: { color: [1, 1, 1], color2: [1, 1, 1], vel: [0, 4, 0], spread: 4, size: 1.4, life: 1.0, grav: 0, hue: true },
  petals: { color: [1, 0.6, 0.8], color2: [1, 0.9, 0.95], vel: [-2, -3, 0], spread: 3, size: 1.8, life: 1.4, grav: 2 },
  stars: { color: [0.8, 0.85, 1], color2: [1, 0.9, 0.6], vel: [0, 1, 0], spread: 2, size: 1.2, life: 1.5, grav: 0, twinkle: true },
  toxic: { color: [0.5, 1, 0.2], color2: [0.9, 1, 0.4], vel: [0, 5, 0], spread: 3, size: 1.5, life: 1.0, grav: -2 },
  glitch: { color: [1, 0.1, 0.4], color2: [0.1, 0.95, 1], vel: [0, 0, 0], spread: 10, size: 1.2, life: 0.15, grav: 0 },
};

class AuraFX {
  constructor() {
    this.N = 160;
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(this.N * 3);
    this.col = new Float32Array(this.N * 3);
    this.size = new Float32Array(this.N);
    this.alpha = new Float32Array(this.N);
    this.vel = new Float32Array(this.N * 3);
    this.life = new Float32Array(this.N);
    this.max = new Float32Array(this.N);
    this.base = new Float32Array(this.N);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: particleSprite() } },
      vertexShader: 'attribute float size; attribute float alpha; attribute vec3 color; varying float vA; varying vec3 vC; void main(){ vA = alpha; vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * 300.0 / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform sampler2D uMap; varying float vA; varying vec3 vC; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vC * 2.0, t.a * vA); }',
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 20;
    this.cursor = 0;
    this.type = null;
    this.acc = 0;
  }

  setType(t) { this.type = t && AURA[t] ? t : null; this.life.fill(0); this.alpha.fill(0); }

  emitAt(p, cfg, boost = 1) {
    const i = this.cursor; this.cursor = (this.cursor + 1) % this.N;
    const s = cfg.spread * boost;
    this.pos.set([p.x, p.y, p.z], i * 3);
    this.vel.set([cfg.vel[0] + (Math.random() - 0.5) * s, cfg.vel[1] + (Math.random() - 0.5) * s, cfg.vel[2] + (Math.random() - 0.5) * s], i * 3);
    const c = Math.random() < 0.5 ? cfg.color : cfg.color2;
    if (cfg.hue) {
      const col = new THREE.Color().setHSL(Math.random(), 1, 0.6);
      this.col.set([col.r, col.g, col.b], i * 3);
    } else this.col.set(c, i * 3);
    this.base[i] = cfg.size * (0.6 + Math.random() * 0.8);
    this.max[i] = this.life[i] = cfg.life * (0.6 + Math.random() * 0.7);
  }

  update(dt, blade, rate) {
    if (!this.type) { this.points.visible = false; return; }
    this.points.visible = true;
    const cfg = AURA[this.type];
    this.acc += dt * rate;
    while (this.acc > 1 && blade) {
      this.acc -= 1;
      const k = Math.random();
      const p = blade.a.clone().lerp(blade.b, k);
      this.emitAt(p, cfg, rate > 60 ? 1.8 : 1);
    }
    for (let i = 0; i < this.N; i++) {
      if (this.life[i] <= 0) { this.alpha[i] = 0; continue; }
      this.life[i] -= dt;
      const j = i * 3;
      this.vel[j + 1] -= (cfg.grav || 0) * dt;
      if (cfg.swirl) {
        const x = this.vel[j], z = this.vel[j + 2];
        this.vel[j] = x * Math.cos(dt * 6) - z * Math.sin(dt * 6);
        this.vel[j + 2] = x * Math.sin(dt * 6) + z * Math.cos(dt * 6);
      }
      this.pos[j] += this.vel[j] * dt; this.pos[j + 1] += this.vel[j + 1] * dt; this.pos[j + 2] += this.vel[j + 2] * dt;
      const t = this.life[i] / this.max[i];
      this.alpha[i] = cfg.twinkle ? t * (0.5 + 0.5 * Math.sin(this.life[i] * 30)) : t;
      this.size[i] = this.base[i] * (0.4 + t * 0.8);
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true; g.attributes.alpha.needsUpdate = true;
    g.attributes.size.needsUpdate = true; g.attributes.color.needsUpdate = true;
  }
}

const SHOW_Z = 48;
const RIM_BASE = new THREE.Color(0x88aaff);

export class ViewModel {
  constructor(renderer) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(68, 1, 0.5, 200);
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.env;
    this.scene.environmentIntensity = 0.8;
    // CC0 studio panorama (Poly Haven "Studio Small 09") for premium reflections
    new THREE.TextureLoader().load('assets/env/studio.jpg', (tex) => {
      tex.mapping = THREE.EquirectangularReflectionMapping;
      tex.colorSpace = THREE.SRGBColorSpace;
      const rt = pmrem.fromEquirectangular(tex);
      this.scene.environment = rt.texture;
      this.scene.environmentIntensity = 1.1;
      tex.dispose();
      pmrem.dispose();
    }, undefined, () => pmrem.dispose());
    this.key = new THREE.DirectionalLight(0xffffff, 1.6);
    this.key.position.set(-3, 5, 4);
    this.scene.add(this.key);
    this.rim = new THREE.DirectionalLight(0x88aaff, 1.2);
    this.rim.position.set(4, 2, -3);
    this.scene.add(this.rim);
    this.ambient = new THREE.HemisphereLight(0xffffff, 0x404040, 0.6);
    this.scene.add(this.ambient);

    this.root = new THREE.Group();
    this.armGroup = new THREE.Group();
    this.handAnchor = new THREE.Group();
    this.knifeHolder = new THREE.Group();
    this.root.add(this.armGroup);
    this.armGroup.add(this.handAnchor);
    this.camera.add(this.root);
    this.scene.add(this.camera);

    this.sleeveMat = sleeveMaterial();
    this.offsets = { kPos: new THREE.Vector3(), kRot: new THREE.Euler(), aPos: new THREE.Vector3(), aRot: new THREE.Euler(), handleA: 0, handleB: 0, release: false, pivot: null };
    this.sway = new THREE.Vector2();
    this.bobT = 0; this.bobAmt = 0;
    this.landDip = 0; this.landVel = 0;
    this.airLift = 0;
    this.current = null;
    this.slashIndex = 0;
    this.lastSlash = 0;
    this.inspectIndex = 0;
    this.trickCycle = 0;
    this.time = 0;
    this.freeze = 0;
    this.trail = new SlashTrail();
    this.camera.add(this.trail.mesh);
    this.aura = new AuraFX();
    this.camera.add(this.aura.points);
    this.visible = true;
    this.showcase = 0;      // 0..1 blend into the menu turntable pose
    this.showcaseOn = false;
    this.showNdc = new THREE.Vector2(0.1, 0.06); // where the showcase knife sits on screen (NDC)
    this.showcaseHand = false; // glove previews keep the hand on the display stand
    this.showPos = new THREE.Vector3(0, 0, -SHOW_Z);
    this.showQuat = new THREE.Quaternion();
    this.showEuler = new THREE.Euler();
    this.keyBase = 1.6;
    this.lastTrickName = '';
  }

  setLighting(sunColor, intensity = 1) {
    this.key.color.set(sunColor);
    this.key.intensity = 1.1 + intensity * 0.2;
    this.keyBase = this.key.intensity;
  }

  equip(knifeType, knifeSkin, gloveSkin) {
    if (this.knife) { this.handAnchor.remove(this.knifeHolder); this.knifeHolder = new THREE.Group(); }
    if (this.hand) this.handAnchor.remove(this.hand);
    this.disposeMats();
    this.knifeMats = makeSkinMaterials(knifeSkin, 'knife');
    this.gloveMats = makeSkinMaterials(gloveSkin, 'gloves');
    const k = buildKnife(knifeType, this.knifeMats);
    this.knife = k;
    this.knifeType = knifeType;
    this.knifeHolder.add(k.group);
    this.hand = buildHand(this.gloveMats.handle, this.sleeveMat, k.gripRadius);
    this.handAnchor.add(this.hand);
    this.handAnchor.add(this.knifeHolder);
    const pos = new THREE.Vector3(9.5, -10.5, -22);
    const Y = new THREE.Vector3(-0.55, 0.62, -0.58).normalize();
    const Z = pos.clone().negate().normalize();
    Z.sub(Y.clone().multiplyScalar(Z.dot(Y))).normalize();
    const X = new THREE.Vector3().crossVectors(Y, Z).normalize();
    this.basePos = pos;
    this.baseQuat = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
    this.handAnchor.quaternion.copy(this.baseQuat);
    this.handAnchor.position.copy(pos);
    this.handAnchor.scale.setScalar(0.76);
    k.group.rotation.y = Math.PI;
    // blade segment helpers (knife-local) for aura + trail
    this.bladeA = new THREE.Object3D(); this.bladeA.position.set(0, k.tipY * 0.15, 0); k.group.add(this.bladeA);
    this.trail.setColor(this.knifeMats.glowColor, this.knifeMats.def.trailWidth || 1);
    this.aura.setType(this.knifeMats.def.aura || null);
    this.play(DRAW);
  }

  disposeMats() {
    for (const m of [this.knifeMats, this.gloveMats]) {
      if (!m) continue;
      m.blade.dispose(); m.handle.dispose(); m.accent.dispose();
    }
  }

  // play one animation (clears any queued routine)
  play(def) { this.queue = []; this.current = { def, t: 0 }; return true; }
  isBusy() { return !!this.current; }

  // play a chained routine: several tricks back to back with a catch beat between
  playRoutine(names, slow = 1.35) {
    const defs = [];
    names.forEach((n, i) => {
      const base = TRICKS[n];
      if (!base) return;
      defs.push({ dur: base.dur * slow, fn: base.fn });
      if (i < names.length - 1) defs.push(CATCH);
    });
    if (!defs.length) return false;
    this.queue = defs.slice(1);
    this.current = { def: defs[0], t: 0 };
    this.lastTrickName = names.map(n => TRICK_LABELS[n] || n.toUpperCase()).join(' › ');
    return this.lastTrickName;
  }

  // automatic routine on a hop (only when idle); longer chains at higher speed
  trick(level = 0) {
    if (this.current && this.current.def !== DRAW) return false;
    const sets = TRICKSETS[this.knifeType] || TRICKSETS.tactical;
    const set = sets[clamp(level, 0, sets.length - 1)];
    const pick = () => set[Math.floor(Math.random() * set.length)];
    const names = level >= 2 ? [pick(), pick()] : [pick()];
    this.trail.burst = 0.8;
    return this.playRoutine(names, 1.3);
  }

  // player-triggered combo: a 2–4 second routine from this knife's playbook
  spin() {
    const list = ROUTINES[this.knifeType] || ROUTINES.tactical;
    const names = list[this.trickCycle++ % list.length];
    this.trail.burst = 1.2;
    return this.playRoutine(names, 1.35);
  }

  inspect() {
    this.play(INSPECTS[this.inspectIndex++ % INSPECTS.length]);
  }

  // returns 'slash' | 'stab' and the combo step
  slash(heavy = false) {
    const now = this.time;
    if (heavy) { this.play(STAB); this.trail.burst = 0.45; return { kind: 'stab', step: 0 }; }
    if (now - this.lastSlash > 0.65) this.slashIndex = 0;
    const step = this.slashIndex % 3;
    this.play(SLASH[step]);
    this.slashIndex++;
    this.lastSlash = now;
    this.trail.burst = 0.4;
    return { kind: 'slash', step };
  }

  hitStop(t = 0.06) { this.freeze = Math.max(this.freeze, t); }

  onLand(strength) { this.landVel -= clamp(strength, 0, 1.4) * 22; }
  onJump() { this.landVel += 10; }

  setShowcase(on) {
    if (on !== this.showcaseOn) this.trail.reset();
    this.showcaseOn = on;
  }

  update(dt, ctx) {
    this.time += dt;
    if (this.knifeMats) this.knifeMats.update(this.time);
    if (this.gloveMats) this.gloveMats.update(this.time);
    this.showcase = damp(this.showcase, this.showcaseOn ? 1 : 0, 5, dt);

    const tx = clamp(-ctx.mouseDX * 0.012, -2.2, 2.2);
    const ty = clamp(ctx.mouseDY * 0.012, -2.2, 2.2);
    this.sway.x = damp(this.sway.x, tx, 10, dt);
    this.sway.y = damp(this.sway.y, ty, 10, dt);
    const moving = ctx.onGround && ctx.speed > 30;
    this.bobAmt = damp(this.bobAmt, moving && ctx.bob ? clamp(ctx.speed / 250, 0, 1.2) : 0, 8, dt);
    this.bobT += dt * (6 + clamp(ctx.speed / 250, 0, 2) * 4);
    this.airLift = damp(this.airLift, ctx.onGround ? 0 : clamp(ctx.vy / 400, -1, 1), 6, dt);
    this.landVel += (-this.landDip * 180 - this.landVel * 14) * dt;
    this.landDip += this.landVel * dt;

    const r = this.root;
    const sc = 1 - this.showcase;
    r.position.set(
      (this.sway.x * 1.2 + Math.cos(this.bobT) * 0.6 * this.bobAmt) * sc,
      (-this.sway.y + Math.abs(Math.sin(this.bobT)) * -0.6 * this.bobAmt + this.landDip * 0.12 + this.airLift * 0.8) * sc,
      0,
    );
    r.rotation.set((this.sway.y * 0.05 - this.airLift * 0.04) * sc, this.sway.x * 0.07 * sc, (this.sway.x * 0.04 + Math.cos(this.bobT) * 0.012 * this.bobAmt) * sc);
    this.armGroup.position.set(0, Math.sin(this.time * 1.6) * 0.25, 0);

    // animation (with hit-stop)
    const o = this.offsets;
    zeroOffsets(o);
    if (this.freeze > 0) this.freeze -= dt;
    if (this.current) {
      const c = this.current;
      if (this.freeze <= 0) c.t += dt / c.def.dur;
      if (c.t >= 1) {
        const next = this.queue && this.queue.shift();
        this.current = next ? { def: next, t: 0 } : null;
        if (next) { this.trail.burst = Math.max(this.trail.burst, 0.5); if (this.onBeat) this.onBeat(); }
      } else c.def.fn(c.t, o, this.knife || {});
    }
    this.armGroup.position.add(o.aPos);
    this.armGroup.rotation.set(o.aRot.x, o.aRot.y, o.aRot.z);

    // menu showcase: hand hidden, knife on a slow turntable, placed by screen position
    if (this.knife && this.basePos) {
      const s = this.showcase;
      const cam = this.camera;
      const halfH = Math.tan(cam.fov * Math.PI / 360) * SHOW_Z;
      this.showPos.set(halfH * cam.aspect * this.showNdc.x, halfH * this.showNdc.y + Math.sin(this.time * 1.1) * 0.45, -SHOW_Z);
      this.showQuat.setFromEuler(this.showEuler.set(0.1, this.time * 0.5, -0.6, 'YXZ'));
      this.handAnchor.position.copy(this.basePos).lerp(this.showPos, s);
      this.handAnchor.quaternion.copy(this.baseQuat).slerp(this.showQuat, s);
      this.handAnchor.scale.setScalar(0.76 - s * 0.1);
      if (this.hand) this.hand.visible = s < 0.5 || this.showcaseHand;
      // studio lighting while on display
      this.key.intensity = this.keyBase + (2.4 - this.keyBase) * s;
      if (this.knifeMats) this.rim.color.copy(RIM_BASE).lerp(this.knifeMats.glowColor, s * 0.85);
      this.rim.intensity = 1.2 + s * 2.2;
    }
    if (o.pivot) {
      const p = o.pivot;
      this.knifeHolder.position.set(-p.x, p.y, -p.z).add(o.kPos);
      this.knifeHolder.rotation.set(o.kRot.x, o.kRot.y, o.kRot.z);
      this.knife.group.position.set(p.x, -p.y, p.z);
    } else {
      this.knifeHolder.position.copy(o.kPos);
      if (this.showcase > 0.01 && this.knife && !this.showcaseHand) this.knifeHolder.position.y -= (this.knife.tipY - 9) * 0.5 * this.showcase;
      this.knifeHolder.rotation.set(o.kRot.x, o.kRot.y, o.kRot.z);
      if (this.knife) this.knife.group.position.set(0, 0, 0);
    }
    if (this.knife && this.knife.handles) {
      this.knife.handles[0].rotation.z = o.handleA;
      this.knife.handles[1].rotation.z = o.handleB;
    }
    if (this.hand) {
      const open = o.release ? 1 : 0;
      for (let i = 0; i < 4; i++) this.hand.children[i].scale.setScalar(1 + open * 0.08);
    }

    // blade segment in camera space for trail + aura
    if (this.knife) {
      this.camera.updateMatrixWorld(true);
      const a = new THREE.Vector3(), b = new THREE.Vector3();
      this.bladeA.getWorldPosition(a); this.knife.tip.getWorldPosition(b);
      this.camera.worldToLocal(a); this.camera.worldToLocal(b);
      const busy = this.current && this.current.def !== DRAW;
      this.trail.update(dt, b, busy || ctx.speed > 900);
      const rate = (busy ? 90 : 16) + this.showcase * 30;
      this.aura.update(dt, { a, b }, rate);
    }
  }
}

// Glowing ribbon behind the blade tip.
class SlashTrail {
  constructor() {
    this.N = 26;
    this.points = [];
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(this.N * 2 * 3);
    this.alpha = new Float32Array(this.N * 2);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    const idx = [];
    for (let i = 0; i < this.N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    geo.setIndex(idx);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(0x66ccff) } },
      vertexShader: 'attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 uColor; varying float vA; void main(){ gl_FragColor = vec4(uColor * 1.8, vA); }',
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
    this.burst = 0;
    this.strength = 0;
    this.width = 1;
  }

  setColor(c, width = 1) { this.mat.uniforms.uColor.value.copy(c); this.width = width; this.reset(); }

  reset() { this.points.length = 0; this.strength = 0; this.mesh.visible = false; }

  update(dt, tip, active) {
    this.burst = Math.max(0, this.burst - dt);
    const want = active || this.burst > 0;
    // start a fresh ribbon each time it becomes active so stale history never streaks
    if (want && this.strength < 0.02) this.points.length = 0;
    this.strength = damp(this.strength, want ? 1 : 0, 10, dt);
    this.points.unshift(tip.clone());
    if (this.points.length > this.N) this.points.length = this.N;
    for (let i = 0; i < this.N; i++) {
      const p = this.points[Math.min(i, this.points.length - 1)];
      const q = this.points[Math.min(i + 1, this.points.length - 1)];
      const dir = new THREE.Vector3().subVectors(p, q);
      const w = 1.0 * this.width * (1 - i / this.N);
      const side = new THREE.Vector3(-dir.y, dir.x, 0).normalize().multiplyScalar(w);
      if (!isFinite(side.x)) side.set(0, w, 0);
      this.pos.set([p.x + side.x, p.y + side.y, p.z], i * 6);
      this.pos.set([p.x - side.x, p.y - side.y, p.z], i * 6 + 3);
      const a = Math.pow(1 - i / this.N, 1.6) * this.strength * 0.8;
      this.alpha[i * 2] = a; this.alpha[i * 2 + 1] = a;
    }
    this.mesh.geometry.attributes.position.needsUpdate = true;
    this.mesh.geometry.attributes.alpha.needsUpdate = true;
    this.mesh.visible = this.strength > 0.01;
  }
}

export { TRICKS, TRICK_LABELS };
