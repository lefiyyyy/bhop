// Segment-based course generator. Every campaign map is a deterministic
// sequence of designed segments; spacing is derived from a speed model so every
// gap is reachable from the previous checkpoint.

import { RNG } from '../core/rng.js';

const G = 800;
const JUMP = 301.993;

function airTime(dy, gScale = 1) {
  const g = G * gScale;
  const disc = JUMP * JUMP - 2 * g * dy;
  if (disc <= 0) return 0.2;
  return (JUMP + Math.sqrt(disc)) / g;
}

export const TIER = {
  0: { gain: 0, vmax: 250, safety: 0.78 },
  1: { gain: 8, vmax: 330, safety: 0.8 },
  2: { gain: 16, vmax: 470, safety: 0.82 },
  3: { gain: 24, vmax: 620, safety: 0.8 },
  4: { gain: 30, vmax: 760, safety: 0.8 },
};

export class CourseBuilder {
  constructor(def) {
    this.def = def;
    this.rng = new RNG(def.seed || def.id || 1);
    this.tier = TIER[def.tier ?? 1];
    this.gScale = def.gravity || 1;
    this.blocks = [];
    this.ramps = [];
    this.checkpoints = [];
    this.coins = [];
    this.cores = [];
    this.boosters = [];
    this.pads = [];
    this.tips = [];
    this.path = [];
    this.zones = { start: null, end: null };
    this.heading = def.heading || 0;
    this.last = null;
    this.hop = 0;
    this.section = 0;
    this.sectionMin = [Infinity];
    this.style = def.blockStyle || 'floating';
    this.coinEvery = def.coinEvery || 2;
    this.coinCounter = 0;
    this.blockCount = 0;
  }

  dir(h) { return [-Math.sin(h), -Math.cos(h)]; }
  right(h) { return [Math.cos(h), -Math.sin(h)]; }
  ext(p, ux, uz) { return Math.abs(ux) * p.hx + Math.abs(uz) * p.hz; }

  expectedSpeed() {
    return Math.min(this.tier.vmax, 250 + this.tier.gain * this.hop);
  }

  maxCenterDist(dy, speedOverride) {
    const v = speedOverride || this.expectedSpeed();
    return v * airTime(dy, this.gScale) * this.tier.safety + 16;
  }

  addBlock(p, kind = 'solid', mat = 'top') {
    const thick = this.style === 'pillars' ? null : (p.thick || this.rng.float(28, 56));
    const b = {
      min: [p.cx - p.hx, thick == null ? -99999 : p.top - thick, p.cz - p.hz],
      max: [p.cx + p.hx, p.top, p.cz + p.hz],
      kind, mat, section: this.section,
    };
    this.blocks.push(b);
    this.blockCount++;
    if (p.top < this.sectionMin[this.section]) this.sectionMin[this.section] = p.top;
    return b;
  }

  platform(cx, top, cz, hx, hz, kind, mat, thick) {
    const p = { cx, top, cz, hx, hz, thick };
    p.block = this.addBlock(p, kind, mat);
    this.path.push([cx, top, cz]);
    this.last = p;
    return p;
  }

  // Place the next platform along angle `ang` with a requested edge gap.
  nextPlatform({ ang, gap, hx, hz, dy = 0, kind = 'solid', mat = 'top', speed = null, coin = true, thick }) {
    const [ux, uz] = this.dir(ang);
    const prev = this.last;
    const np = { hx, hz };
    const extA = this.ext(prev, ux, uz), extB = this.ext(np, ux, uz);
    let D = gap + extA + extB;
    const maxD = this.maxCenterDist(dy, speed);
    if (D > maxD) D = Math.max(maxD, extA + extB + 36);
    const cx = prev.cx + ux * D, cz = prev.cz + uz * D;
    const top = prev.top + dy;
    if (coin) {
      this.coinCounter++;
      if (this.coinCounter % this.coinEvery === 0) {
        const apex = Math.max(prev.top, top) + 58;
        this.coins.push([(prev.cx + cx) / 2, apex, (prev.cz + cz) / 2]);
      }
    }
    this.hop++;
    return this.platform(cx, top, cz, hx, hz, kind, mat, thick);
  }

  size(range) {
    const r = this.rng;
    const s = r.range(range);
    const rect = r.chance(0.25);
    if (!rect) return [s / 2, s / 2];
    const long = s * r.float(1.3, 1.9);
    return r.chance(0.5) ? [s / 2, long / 2] : [long / 2, s / 2];
  }

  // ---------------- segments ----------------

  start() {
    const top = 0;
    this.platform(0, top, 0, 224, 224, 'solid', 'start', 64);
    this.zones.start = { min: [-224, top, -224], max: [224, top + 160, 224] };
    this.spawn = { pos: [0, top + 1, 96], yaw: this.heading };
    this.checkpoints.push({ index: 0, min: [-224, top, -224], max: [224, top + 160, 224], spawn: [0, top + 1, 96], yaw: this.heading, section: 0 });
  }

  checkpoint(opts = {}) {
    const ang = this.heading;
    const gap = opts.gap || 70;
    const p = this.nextPlatform({ ang, gap, hx: 176, hz: 176, dy: opts.dy || 0, mat: 'special', thick: 64 });
    this.section++;
    this.sectionMin.push(p.top);
    const idx = this.checkpoints.length;
    const [ux, uz] = this.dir(ang);
    this.checkpoints.push({
      index: idx,
      min: [p.cx - p.hx, p.top, p.cz - p.hz],
      max: [p.cx + p.hx, p.top + 180, p.cz + p.hz],
      spawn: [p.cx - ux * 90, p.top + 1, p.cz - uz * 90],
      yaw: ang,
      section: this.section,
    });
    this.hop = 0;
    return p;
  }

  finish(opts = {}) {
    const ang = this.heading;
    const p = this.nextPlatform({ ang, gap: opts.gap || 80, hx: 240, hz: 240, dy: opts.dy || 0, mat: 'finish', thick: 64 });
    this.zones.end = { min: [p.cx - p.hx, p.top, p.cz - p.hz], max: [p.cx + p.hx, p.top + 200, p.cz + p.hz] };
    return p;
  }

  hops({ n = 6, gap = [60, 120], size = [112, 144], dy = [0, 0], turn = 0, zig = 0, kind = 'solid', jitter = 0.08, mat = 'top' } = {}) {
    const r = this.rng;
    let zsign = r.sign();
    for (let i = 0; i < n; i++) {
      const t = Array.isArray(turn) ? r.float(turn[0], turn[1]) : turn;
      this.heading += t;
      let ang = this.heading + r.float(-jitter, jitter);
      if (zig) { ang += zsign * zig; zsign = -zsign; }
      const [hx, hz] = this.size(size);
      const k = kind === 'mixed' ? (r.chance(0.35) ? 'fragile' : 'solid') : kind;
      this.nextPlatform({ ang, gap: r.range(gap), hx, hz, dy: r.range(dy), kind: k, mat: k === 'fragile' ? 'fragile' : mat });
    }
  }

  stairs({ n = 5, rise = [28, 40], gap = [50, 90], size = [112, 140] } = {}) {
    this.hops({ n, gap, size, dy: rise, jitter: 0.12 });
  }

  drop({ n = 5, fall = [-60, -36], gap = [80, 140], size = [112, 140] } = {}) {
    this.hops({ n, gap, size, dy: fall, jitter: 0.12 });
  }

  curve({ n = 8, total = Math.PI / 2, dir = null, gap = [60, 120], size = [104, 136] } = {}) {
    // Curves always steer back toward the course's base heading so the track
    // meanders instead of looping over itself.
    const mag = Math.min(Math.abs(total), Math.PI * 0.85);
    const base = this.def.heading || 0;
    const off = this.heading - base;
    const d = dir || (Math.abs(off) > 0.15 ? -Math.sign(off) : this.rng.sign());
    this.hops({ n, gap, size, turn: (mag / n) * d, jitter: 0.04 });
  }

  zigzag({ n = 8, angle = 0.55, gap = [60, 110], size = [96, 128] } = {}) {
    this.hops({ n, gap, size, zig: angle, jitter: 0.03 });
  }

  pillars({ n = 8, gap = [70, 120], size = [56, 72] } = {}) {
    this.hops({ n, gap, size: size, jitter: 0.15 });
  }

  fragile({ n = 6, gap = [60, 110], size = [104, 128] } = {}) {
    this.hops({ n, gap, size, kind: 'fragile', jitter: 0.1 });
  }

  // Booster platform launches the player; followed by a long gap.
  booster({ power = 650, gap = [320, 420], landSize = 200 } = {}) {
    const ang = this.heading;
    const p = this.nextPlatform({ ang, gap: 70, hx: 112, hz: 112, mat: 'special' });
    const [ux, uz] = this.dir(ang);
    this.boosters.push({ min: [p.cx - 80, p.top, p.cz - 80], max: [p.cx + 80, p.top + 40, p.cz + 80], dir: [ux, 0, uz], power, pos: [p.cx, p.top, p.cz] });
    const g = this.rng.range(gap);
    this.nextPlatform({ ang, gap: g, hx: landSize / 2, hz: landSize / 2, speed: power * 0.95, coin: true });
  }

  // Jump pad onto a higher level.
  pad({ power = 720, rise = [180, 240], gap = [160, 240] } = {}) {
    const ang = this.heading;
    const p = this.nextPlatform({ ang, gap: 70, hx: 112, hz: 112, mat: 'special' });
    this.pads.push({ min: [p.cx - 70, p.top, p.cz - 70], max: [p.cx + 70, p.top + 30, p.cz + 70], power, pos: [p.cx, p.top, p.cz] });
    const dy = this.rng.range(rise);
    // airtime with pad impulse
    const g = G * this.gScale;
    const disc = power * power - 2 * g * dy;
    const t = (power + Math.sqrt(Math.max(0, disc))) / g;
    const v = Math.max(250, this.expectedSpeed());
    const maxD = v * t * 0.8;
    const [hx, hz] = [140, 140];
    const [ux, uz] = this.dir(ang);
    const D = Math.min(this.rng.range(gap) + p.hx + hx, maxD);
    this.hop++;
    this.platform(p.cx + ux * D, p.top + dy, p.cz + uz * D, hx, hz, 'solid', 'top');
  }

  long({ n = 3, gap = [200, 300], size = [140, 180] } = {}) {
    for (let i = 0; i < n; i++) {
      const [hx, hz] = this.size(size);
      this.nextPlatform({ ang: this.heading + this.rng.float(-0.1, 0.1), gap: this.rng.range(gap), hx, hz });
    }
  }

  ice({ n = 5, gap = [70, 120], size = [128, 176] } = {}) {
    this.hops({ n, gap, size, kind: 'ice', mat: 'ice', jitter: 0.1 });
  }

  turn(angle) { this.heading += angle; }

  tip(text, opts = {}) {
    const p = this.last;
    this.tips.push({ text, min: [p.cx - p.hx - 40, p.top - 20, p.cz - p.hz - 40], max: [p.cx + p.hx + 40, p.top + 200, p.cz + p.hz + 40], keys: opts.keys || null });
  }

  // Secret collectible: a small block off to the side.
  secret(core = true) {
    const p = this.last;
    const side = this.rng.sign();
    const [rx, rz] = this.right(this.heading);
    const [ux, uz] = this.dir(this.heading);
    const off = this.rng.float(340, 400);
    const fwd = this.rng.float(-40, 60);
    const cx = p.cx + rx * off * side + ux * fwd, cz = p.cz + rz * off * side + uz * fwd;
    const top = p.top + this.rng.float(10, 40);
    this.addBlock({ cx, top, cz, hx: 44, hz: 44, thick: 36 }, 'solid', 'special');
    if (core) this.cores.push([cx, top + 48, cz]);
  }

  // ---------------- surf ----------------
  snapHeading() {
    const q = Math.round(this.heading / (Math.PI / 2));
    this.heading = q * (Math.PI / 2);
  }

  surf({ ramps = 4, length = [1400, 2200], drop = [140, 220], shift = [80, 220], halfBase = 288, height = 400, slope = 0.12, flipChance = 0.35 } = {}) {
    this.snapHeading();
    const r = this.rng;
    const h = this.heading;
    const [ux, uz] = this.dir(h);
    const [rx, rz] = this.right(h);
    const p = this.last;
    // lateral coordinate measured along right vector from platform center
    let lat = 0;
    // start just past the platform's far edge
    let s0 = this.ext(p, ux, uz) + 40;
    let ridgeTop = p.top - 50;
    // which face the player rides: +1 = left face (ridge is to the right of the player)
    let face = 1;
    const baseX = p.cx, baseZ = p.cz;
    for (let i = 0; i < ramps; i++) {
      const L = r.range(length);
      const ridgeLat = lat + face * halfBase * 0.5;
      const ridgeEnd = ridgeTop - L * slope;
      const pt = (s, l, y) => [baseX + ux * s + rx * l, y, baseZ + uz * s + rz * l];
      const s1 = s0 + L;
      const by0 = ridgeTop - height, by1 = ridgeEnd - height;
      const pts = {
        L0: pt(s0, ridgeLat - halfBase, by0), R0: pt(s0, ridgeLat + halfBase, by0), T0: pt(s0, ridgeLat, ridgeTop),
        L1: pt(s1, ridgeLat - halfBase, by1), R1: pt(s1, ridgeLat + halfBase, by1), T1: pt(s1, ridgeLat, ridgeEnd),
      };
      this.ramps.push({ pts, section: this.section });
      this.sectionMin[this.section] = Math.min(this.sectionMin[this.section], by1);
      // coins along the face line
      for (let c = 1; c <= 3; c++) {
        const s = s0 + (L * c) / 4;
        const yR = ridgeTop - (s - s0) * slope;
        const faceLat = ridgeLat - face * halfBase * 0.42;
        this.coins.push(pt(s, faceLat, yR - height * 0.42 + 40));
      }
      this.path.push(pt(s0 + L / 2, ridgeLat - face * halfBase * 0.4, (ridgeTop + ridgeEnd) / 2 - height * 0.4));
      // player lateral position when leaving the ramp ~ face middle
      lat = ridgeLat - face * halfBase * 0.42;
      s0 = s1 + r.float(140, 260);
      ridgeTop = ridgeEnd - r.range(drop);
      if (r.chance(flipChance)) face = -face;
      lat += r.float(-1, 1) * r.range(shift) * 0.5;
    }
    // landing platform after the ramps, aligned with player lateral position
    const landTop = ridgeTop + 10 - height * 0.35;
    const cx = baseX + ux * (s0 + 420) + rx * lat, cz = baseZ + uz * (s0 + 420) + rz * lat;
    const hx = Math.abs(ux) > 0.5 ? 480 : 360;
    const hz = Math.abs(ux) > 0.5 ? 360 : 480;
    this.platform(cx, landTop, cz, hx, hz, 'solid', 'special', 80);
    this.hop = 4;
  }

  surfCheckpoint() {
    // the current last platform becomes a checkpoint
    const p = this.last;
    const [ux, uz] = this.dir(this.heading);
    this.section++;
    this.sectionMin.push(p.top);
    this.checkpoints.push({
      index: this.checkpoints.length,
      min: [p.cx - p.hx, p.top, p.cz - p.hz],
      max: [p.cx + p.hx, p.top + 200, p.cz + p.hz],
      spawn: [p.cx - ux * 200, p.top + 1, p.cz - uz * 200],
      yaw: this.heading,
      section: this.section,
    });
    this.boosters.push({ min: [p.cx + ux * 200 - 90, p.top, p.cz + uz * 200 - 90], max: [p.cx + ux * 200 + 90, p.top + 40, p.cz + uz * 200 + 90], dir: [ux, 0, uz], power: 520, pos: [p.cx + ux * 200, p.top, p.cz + uz * 200] });
  }

  surfFinish() {
    const p = this.last;
    p.block.mat = 'finish';
    this.zones.end = { min: [p.cx - p.hx, p.top, p.cz - p.hz], max: [p.cx + p.hx, p.top + 220, p.cz + p.hz] };
  }

  build() {
    let minTop = Infinity, maxTop = -Infinity;
    const bmin = [Infinity, Infinity, Infinity], bmax = [-Infinity, -Infinity, -Infinity];
    const grow = (p) => { for (let i = 0; i < 3; i++) { bmin[i] = Math.min(bmin[i], p[i]); bmax[i] = Math.max(bmax[i], p[i]); } };
    for (const b of this.blocks) {
      minTop = Math.min(minTop, b.max[1]);
      maxTop = Math.max(maxTop, b.max[1]);
      grow([b.min[0], b.max[1], b.min[2]]); grow(b.max);
    }
    for (const r of this.ramps) {
      for (const k of Object.keys(r.pts)) { grow(r.pts[k]); minTop = Math.min(minTop, r.pts[k][1]); }
    }
    const failY = minTop - (this.ramps.length ? 120 : 190);
    for (const b of this.blocks) if (b.min[1] < -9999) b.min[1] = failY - 40;
    // kill heights per section
    const killBelow = this.sectionMin.map((m, i) => {
      const next = this.sectionMin[i + 1] ?? m;
      return Math.min(m, next) - (this.ramps.length ? 420 : 260);
    });
    // path length for medal estimation
    let len = 0;
    for (let i = 1; i < this.path.length; i++) {
      const a = this.path[i - 1], b = this.path[i];
      len += Math.hypot(b[0] - a[0], b[2] - a[2]) + Math.abs(b[1] - a[1]) * 0.3;
    }
    return {
      blocks: this.blocks,
      ramps: this.ramps,
      checkpoints: this.checkpoints,
      coins: this.coins,
      cores: this.cores,
      boosters: this.boosters,
      pads: this.pads,
      tips: this.tips,
      path: this.path,
      zones: this.zones,
      spawn: this.spawn,
      failY,
      killBelow,
      bounds: { min: bmin, max: bmax },
      length: len,
    };
  }
}
