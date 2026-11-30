// Architectural course builder: classic enclosed bhop maps.
// A course is a chain of spaces (stage rooms, corner connectors, finish room)
// with walls, pilasters, lamps, doorways, liquid pits and bhop blocks on stems.
// Stage contents are authored with deterministic pattern helpers.

import { RNG } from '../core/rng.js';
import { MOVE } from '../physics/movement.js';

const DIST = 1.12;        // hop distance scale (movement is faster than the authored baseline)
const T = 32;            // wall thickness
const PIT = 176;         // pit depth below room floor
const LIQ = 116;         // liquid surface below room floor
const CAP = 16;          // block cap thickness
const DOOR_H = 320;

// cardinal heading index -> forward / right (yaw convention: forward = (-sin, -cos))
const FWD = [[0, -1], [-1, 0], [0, 1], [1, 0]];
const RIGHT = [[1, 0], [0, -1], [-1, 0], [0, 1]];

export class RoomCourse {
  constructor(def) {
    this.def = def;
    this.rng = new RNG(def.seed || 1);
    this.h = 0;                 // heading index
    this.origin = [0, 0];       // world XZ of the current space entry edge centre
    this.y = 0;                 // current floor height
    this.blocks = [];           // bhop block caps + platforms (path / physics relevant)
    this.solids = [];           // walls, stems, pilasters, beams, ceilings (collidable)
    this.decor = [];            // non-collidable boxes {min,max,mat}
    this.liquids = [];
    this.lamps = [];
    this.signs = [];
    this.arrows = [];
    this.ladders = [];
    this.coins = [];
    this.targets = [];
    this.cores = [];
    this.boosters = [];
    this.pads = [];
    this.tips = [];
    this.path = [];
    this.checkpoints = [];
    this.killBelow = [];
    this.zones = { start: null, end: null };
    this.stageNo = 0;
    this.prevExitDoor = false;  // current space entry edge is an existing doorway
    this.coinEvery = def.coinEvery || 2;
    this.coinCounter = 0;
    this.spaces = [];
  }

  // ---- coordinate helpers -------------------------------------------------
  w(lx, ly, lz) {
    const f = FWD[this.h], r = RIGHT[this.h];
    return [this.origin[0] + r[0] * lx + f[0] * lz, this.y + ly, this.origin[1] + r[1] * lx + f[1] * lz];
  }

  box(lx0, ly0, lz0, lx1, ly1, lz1) {
    const a = this.w(lx0, ly0, lz0), b = this.w(lx1, ly1, lz1);
    return {
      min: [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2])],
      max: [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.max(a[2], b[2])],
    };
  }

  solid(lx0, ly0, lz0, lx1, ly1, lz1, mat, extra = {}) {
    const b = this.box(lx0, ly0, lz0, lx1, ly1, lz1);
    this.solids.push({ ...b, mat, ...extra });
    return b;
  }

  deco(lx0, ly0, lz0, lx1, ly1, lz1, mat) {
    const b = this.box(lx0, ly0, lz0, lx1, ly1, lz1);
    this.decor.push({ ...b, mat });
    return b;
  }

  yaw() { return this.h * Math.PI / 2; }

  // ---- architecture ---------------------------------------------------------
  // Build walls + lamps for a rectangular space (local x in [-W/2,W/2], z in [0,L]).
  walls(W, L, { H = 448, bottom = -PIT, exit = 'front', roof = false, lampEvery = 384, entryOpen = this.prevExitDoor, sideDoor = null, doorY = 0 } = {}) {
    const top = H;
    const hw = W / 2;
    const dw = Math.min(W - 96, 384);
    const z0 = entryOpen ? 0 : -T;
    // side walls (with optional door for connectors)
    for (const side of [-1, 1]) {
      const x0 = side < 0 ? -hw - T : hw, x1 = side < 0 ? -hw : hw + T;
      const zEnd = exit === 'front' ? L : L + T;
      if (sideDoor === side) {
        const zc = L / 2, d0 = zc - dw / 2, d1 = zc + dw / 2;
        this.solid(x0, bottom, z0, x1, top, d0, 'wall');
        this.solid(x0, bottom, d1, x1, top, zEnd, 'wall');
        this.solid(x0, DOOR_H, d0, x1, top, d1, 'wall');
        this.doorFrame('side', side, hw, d0, d1);
      } else {
        this.solid(x0, bottom, z0, x1, top, zEnd, 'wall');
      }
    }
    // entry wall (start room only); when this space is wider than the doorway
    // side of the previous one, close the gaps either side.
    if (!entryOpen) this.solid(-hw - T, bottom, -T, hw + T, top, 0, 'wall');
    else if (this.prevWidth && W > this.prevWidth + 1) {
      const pw = this.prevWidth / 2 + T;
      this.solid(-hw - T, bottom, -T, -pw, top, 0, 'wall');
      this.solid(pw, bottom, -T, hw + T, top, 0, 'wall');
    }
    // exit wall
    if (exit === 'front') {
      this.solid(-hw - T, bottom, L, -dw / 2, top, L + T, 'wall');
      this.solid(dw / 2, bottom, L, hw + T, top, L + T, 'wall');
      this.solid(-dw / 2, doorY + DOOR_H, L, dw / 2, top, L + T, 'wall');
      this.doorFrame('front', 0, 0, -dw / 2, dw / 2, L, doorY);
    } else {
      this.solid(-hw - T, bottom, L, hw + T, top, L + T, 'wall');
    }
    // pilasters + lamps
    const n = Math.max(1, Math.floor(L / lampEvery));
    for (let i = 0; i <= n; i++) {
      const z = Math.min(L - 24, Math.max(24, (i * L) / n));
      for (const side of [-1, 1]) {
        if (sideDoor === side && Math.abs(z - L / 2) < dw / 2 + 40) continue;
        const xi = side * hw;
        this.solid(xi - side * 18, bottom, z - 22, xi, top, z + 22, 'pillar');
        // lamp fixture on the pilaster face
        const lx = xi - side * 18;
        this.deco(lx - side * 4, 196, z - 10, lx, 236, z + 10, 'lamp');
        this.lamps.push({ pos: this.w(lx - side * 6, 216, z), normal: this.dirLocal(-side, 0) });
      }
    }
    // glowing floor-line trim and cornice along the side walls
    for (const side of [-1, 1]) {
      const xi = side * hw;
      this.deco(xi - side * 3, 6, z0 + T, xi, 10, (exit === 'front' ? L : L + T) - T, 'trim');
      this.deco(xi - side * 14, top - 18, z0, xi, top, exit === 'front' ? L : L + T, 'cornice');
    }
    this.prevWidth = sideDoor ? L : W;
    if (roof) {
      this.solid(-hw - T, top, z0, hw + T, top + 24, L + T, 'ceiling');
      for (let z = 160; z < L - 80; z += 320) {
        this.solid(-hw, top - 36, z - 16, hw, top, z + 16, 'beam');
        if (z + 160 < L) this.deco(-hw * 0.5, top - 2, z + 100, hw * 0.5, top, z + 220, 'panel');
      }
    }
  }

  dirLocal(lx, lz) {
    const f = FWD[this.h], r = RIGHT[this.h];
    return [r[0] * lx + f[0] * lz, 0, r[1] * lx + f[1] * lz];
  }

  doorFrame(kind, side, hw, d0, d1, L, y0 = 0) {
    if (kind === 'front') {
      this.deco(d0 - 10, y0, L - 3, d0, y0 + DOOR_H, L + T + 3, 'trim');
      this.deco(d1, y0, L - 3, d1 + 10, y0 + DOOR_H, L + T + 3, 'trim');
      this.deco(d0 - 10, y0 + DOOR_H, L - 3, d1 + 10, y0 + DOOR_H + 10, L + T + 3, 'trim');
    } else {
      const x0 = side < 0 ? -hw - T - 3 : hw - 3, x1 = side < 0 ? -hw + 3 : hw + T + 3;
      this.deco(x0, 0, d0 - 10, x1, DOOR_H, d0, 'trim');
      this.deco(x0, 0, d1, x1, DOOR_H, d1 + 10, 'trim');
      this.deco(x0, DOOR_H, d0 - 10, x1, DOOR_H + 10, d1 + 10, 'trim');
    }
  }

  platform(lx0, lz0, lx1, lz1, top, mat = 'floor') {
    const b = this.box(lx0, top - (top - (-PIT)), lz0, lx1, top, lz1);
    b.min[1] = this.y - PIT; b.max[1] = this.y + top;
    const blk = { min: b.min, max: b.max, kind: 'solid', mat, platform: true };
    this.blocks.push(blk);
    return blk;
  }

  pathPoint(blk) {
    this.path.push([(blk.min[0] + blk.max[0]) / 2, blk.max[1], (blk.min[2] + blk.max[2]) / 2]);
  }

  // ---- spaces ---------------------------------------------------------------
  start({ W = 640, L = 520, roof = false, H = 448 } = {}) {
    this.walls(W, L, { exit: 'front', roof, H, entryOpen: false });
    const p = this.platform(-W / 2, 0, W / 2, L, 0, 'floor');
    this.pathPoint(p);
    this.zones.start = { min: p.min.slice(), max: [p.max[0], p.max[1] + 220, p.max[2]] };
    this.zones.start.min[1] = p.max[1];
    const sp = this.w(0, 1, L * 0.3);
    this.spawn = { pos: sp, yaw: this.yaw() };
    this.checkpoints.push({ index: 0, ...this.zones.start, spawn: sp, yaw: this.yaw(), section: 0 });
    this.killBelow.push(this.y - LIQ + 4);
    this.signs.push({ pos: this.w(0, DOOR_H + 70, L - 2), normal: this.dirLocal(0, -1), text: 'STAGE 1', size: 300 });
    this.arrows.push({ pos: this.w(0, 0.6, L * 0.62), dir: this.dirLocal(0, 1), size: 120 });
    this.signs.push({ pos: this.w(-W / 2 + 2, 220, L * 0.45), normal: this.dirLocal(1, 0), text: this.def.name.toUpperCase(), size: Math.min(420, L * 0.8), small: true });
    this.advance(L);
  }

  advance(L) {
    const f = FWD[this.h];
    this.origin = [this.origin[0] + f[0] * (L + T), this.origin[1] + f[1] * (L + T)];
    this.prevExitDoor = true;
    // walkway through the doorway (fills the wall gap)
    const f2 = FWD[this.h], r = RIGHT[this.h];
    const ox = this.origin[0] - f2[0] * T, oz = this.origin[1] - f2[1] * T;
    const a = [ox - r[0] * 192, oz - r[1] * 192], b = [ox + r[0] * 192 + f2[0] * T, oz + r[1] * 192 + f2[1] * T];
    this.solids.push({ min: [Math.min(a[0], b[0]), this.y - PIT, Math.min(a[1], b[1])], max: [Math.max(a[0], b[0]), this.y, Math.max(a[1], b[1])], mat: 'floor' });
  }

  // A stage: entry platform (checkpoint), pit with authored blocks, exit platform.
  stage(opts, fn) {
    const { W = 640, roof = false, H = roof ? 400 : 448, E = 320, X = 288, liquid = null } = opts;
    // winding: extra corner every other room, always against the previous turn
    if (this.def.autoTurn !== false && this.def.id !== 'tutorial' && this.stageNo >= 1 && this.stageNo % 2 === 1 && !this.turnedSinceStage) {
      this.turn(this.lastTurnDir === 'left' ? 'right' : 'left');
    }
    this.turnedSinceStage = false;
    this.stageNo++;
    const stage = new StagePen(this, E);
    // pre-pass: let the pattern author blocks in local space
    fn(stage);
    // flow: past the warm-up room every stage also climbs or dives
    if (this.def.flow !== false && this.def.id !== 'tutorial' && this.stageNo > 1 && stage.tail !== 0) {
      const k = this.stageNo % 3;
      if (k === 2) stage.pad({ D: 205, size: 152, rise: 150, landD: 245, land: 200 });
      else if (k === 0 && stage.y >= 3 * 46) stage.drop(3, { D: 210, size: 132, fall: 46, amp: 55 });
      else if (k === 1) stage.boost({ D: 200, size: 150, gapD: 430, land: 230 });
      else stage.stairs(3, { D: 200, size: 132, rise: 30, amp: 50 });
    }
    const L = stage.z + (stage.tail ? Math.max(120, stage.tail - 70) : 0) + X;
    const width = Math.max(W, stage.maxX * 2 + 160);
    const exitTop = stage.y;
    // checkpoint (entry platform)
    const entry = this.platform(-width / 2, 0, width / 2, E, 0, 'floor');
    this.pathPoint(entry);
    if (this.stageNo > 1 || this.checkpoints.length === 0) {
      const sp = this.w(0, 1, E * 0.35);
      const idx = this.checkpoints.length;
      this.checkpoints.push({ index: idx, min: [entry.min[0], entry.max[1], entry.min[2]], max: [entry.max[0], entry.max[1] + 220, entry.max[2]], spawn: sp, yaw: this.yaw(), section: idx });
      this.killBelow.push(this.y - LIQ + 4);
    }
    this.arrows.push({ pos: this.w(0, 0.6, E * 0.6), dir: this.dirLocal(0, 1), size: 110 });
    // slashable crystal targets beside the checkpoint
    const side = this.stageNo % 2 ? 1 : -1;
    this.targets.push(this.w(side * (width / 2 - 90), 96, E * 0.55));
    if (this.stageNo % 2 === 0) this.targets.push(this.w(-side * (width / 2 - 90), 130, E * 0.3));
    // stage number painted on the wall
    this.signs.push({ pos: this.w(-width / 2 + 2, 230, E * 0.5), normal: this.dirLocal(1, 0), text: String(this.stageNo), size: 260, big: true });
    // pit
    this.solids.push({ ...this.box(-width / 2, -PIT - 24, E, width / 2, -PIT, L - X), mat: 'pitfloor' });
    const lq = this.box(-width / 2, -LIQ, E, width / 2, -LIQ, L - X);
    this.liquids.push({ min: lq.min, max: lq.max, type: liquid || this.def.liquid || 'water' });
    // hazard edge strips along the platform lips
    this.deco(-width / 2, -10, E - 1, width / 2, 0, E + 1, 'hazard');
    this.deco(-width / 2, exitTop - 10, L - X - 1, width / 2, exitTop, L - X + 1, 'hazard');
    // emit authored blocks
    for (const it of stage.items) this.emit(it, L - X);
    // exit platform
    const exit = this.platform(-width / 2, L - X, width / 2, L, exitTop, 'floor');
    this.pathPoint(exit);
    if (stage.coinsOnExit) this.coins.push(this.w(0, exitTop + 50, L - X / 2));
    this.walls(width, L, { exit: opts.exit || 'front', roof, H: Math.max(H, exitTop + 400), doorY: exitTop });
    this.lastExitSign = { pos: this.w(0, exitTop + DOOR_H + 70, L - 2), normal: this.dirLocal(0, -1), text: `STAGE ${this.stageNo + 1}`, size: 300 };
    this.signs.push(this.lastExitSign);
    this.y += exitTop;
    this.advanceFrom(L, exitTop);
    return this;
  }

  advanceFrom(L, exitTop) {
    // the walkway sits at the new floor height
    this.y -= 0;
    const f = FWD[this.h];
    this.origin = [this.origin[0] + f[0] * (L + T), this.origin[1] + f[1] * (L + T)];
    this.prevExitDoor = true;
    const r = RIGHT[this.h];
    const ox = this.origin[0] - f[0] * T, oz = this.origin[1] - f[1] * T;
    const a = [ox - r[0] * 192, oz - r[1] * 192], b = [ox + r[0] * 192 + f[0] * T, oz + r[1] * 192 + f[1] * T];
    this.solids.push({ min: [Math.min(a[0], b[0]), this.y - PIT, Math.min(a[1], b[1])], max: [Math.max(a[0], b[0]), this.y, Math.max(a[1], b[1])], mat: 'floor' });
    void exitTop;
  }

  emit(it, pitEnd) {
    if (it.type === 'block') {
      const s2x = it.sx / 2, s2z = it.sz / 2;
      const cap = this.box(it.x - s2x, it.y - CAP, it.z - s2z, it.x + s2x, it.y, it.z + s2z);
      const kind = it.kind || 'solid';
      const blk = { min: cap.min, max: cap.max, kind, mat: it.mat || (kind === 'fragile' ? 'fragile' : kind === 'ice' ? 'ice' : 'block'), cap: true };
      this.blocks.push(blk);
      if (!it.noPath) this.pathPoint(blk);
      if (kind !== 'fragile' && !it.noStem) {
        const inset = Math.min(10, s2x * 0.25, s2z * 0.25);
        this.solids.push({ ...this.box(it.x - s2x + inset, -PIT, it.z - s2z + inset, it.x + s2x - inset, it.y - CAP, it.z + s2z - inset), mat: 'stem' });
      }
      if (it.coin) this.coins.push(this.w(it.coin[0], it.coin[1], it.coin[2]));
      if (it.core) this.cores.push(this.w(it.x, it.y + 48, it.z));
      if (it.booster) {
        const c = this.w(it.x, it.y, it.z);
        const d = this.dirLocal(0, 1);
        this.boosters.push({ min: [c[0] - s2x, c[1], c[2] - s2z].map((v, i) => i === 1 ? v : v), max: [c[0] + s2x, c[1] + 40, c[2] + s2z], dir: d, power: it.booster, pos: c });
        // fix min/max ordering for rotated rooms
        const bo = this.boosters[this.boosters.length - 1];
        const b2 = this.box(it.x - s2x, it.y, it.z - s2z, it.x + s2x, it.y + 40, it.z + s2z);
        bo.min = b2.min; bo.max = b2.max;
      }
      if (it.pad) {
        const c = this.w(it.x, it.y, it.z);
        const b2 = this.box(it.x - s2x, it.y, it.z - s2z, it.x + s2x, it.y + 30, it.z + s2z);
        this.pads.push({ min: b2.min, max: b2.max, power: it.pad, pos: c });
      }
    } else if (it.type === 'wallblock') {
      this.solids.push({ ...this.box(it.x0, it.y0, it.z0, it.x1, it.y1, it.z1), mat: it.mat || 'pillar' });
    } else if (it.type === 'ladder') {
      const b = this.box(it.x - it.w / 2, it.y0, it.z - 8, it.x + it.w / 2, it.y1, it.z + 8);
      this.ladders.push({ min: b.min, max: b.max, normal: this.dirLocal(0, -1), top: this.y + it.y1 });
    } else if (it.type === 'tip') {
      const b = this.box(-400, -40, it.z0, 400, 260, it.z1);
      this.tips.push({ text: it.text, touch: it.touch, min: b.min, max: b.max });
    }
    void pitEnd;
  }

  // 90° corner room; acts as a rest area between stages.
  turn(dir = 'left', { S = 896, roof = false } = {}) {
    this.lastTurnDir = dir;
    this.turnedSinceStage = true;
    const side = dir === 'left' ? -1 : 1;
    this.walls(S, S, { exit: 'side', sideDoor: side, roof });
    const p = this.platform(-S / 2, 0, S / 2, S, 0, 'floor');
    this.pathPoint(p);
    this.arrows.push({ pos: this.w(side * S * 0.18, 0.6, S * 0.5), dir: this.dirLocal(side, 0), size: 120 });
    // walkway through the side door
    const r = RIGHT[this.h], f = FWD[this.h];
    const cx = this.origin[0] + f[0] * (S / 2) + r[0] * side * (S / 2 + T / 2);
    const cz = this.origin[1] + f[1] * (S / 2) + r[1] * side * (S / 2 + T / 2);
    const ex = Math.abs(r[0]) > 0.5 ? T / 2 : 192, ez = Math.abs(r[0]) > 0.5 ? 192 : T / 2;
    this.solids.push({ min: [cx - ex, this.y - PIT, cz - ez], max: [cx + ex, this.y, cz + ez], mat: 'floor' });
    // new origin: beyond the side wall, heading rotated
    const ncx = this.origin[0] + f[0] * (S / 2) + r[0] * side * (S / 2 + T);
    const ncz = this.origin[1] + f[1] * (S / 2) + r[1] * side * (S / 2 + T);
    this.origin = [ncx, ncz];
    this.h = (this.h + (side < 0 ? 1 : 3)) % 4;
    this.prevExitDoor = true;
  }

  finish({ W = 704, L = 640, roof = false } = {}) {
    if (this.lastExitSign) { this.lastExitSign.text = 'FINISH'; this.lastExitSign.gold = true; }
    this.walls(W, L, { exit: 'none', roof, H: 520 });
    const p = this.platform(-W / 2, 0, W / 2, L, 0, 'finish');
    this.pathPoint(p);
    this.zones.end = { min: [p.min[0], p.max[1], p.min[2]], max: [p.max[0], p.max[1] + 240, p.max[2]] };
    this.signs.push({ pos: this.w(0, 300, L - 2), normal: this.dirLocal(0, -1), text: 'FINISH', size: 420, gold: true });
    this.finishCenter = this.w(0, 0, L / 2);
  }

  build() {
    const bmin = [Infinity, Infinity, Infinity], bmax = [-Infinity, -Infinity, -Infinity];
    for (const s of [...this.blocks, ...this.solids]) {
      for (let i = 0; i < 3; i++) { bmin[i] = Math.min(bmin[i], s.min[i]); bmax[i] = Math.max(bmax[i], s.max[i]); }
    }
    let len = 0;
    for (let i = 1; i < this.path.length; i++) {
      const a = this.path[i - 1], b = this.path[i];
      len += Math.hypot(b[0] - a[0], b[2] - a[2]);
    }
    return {
      arch: true,
      blocks: this.blocks, solids: this.solids, decor: this.decor, liquids: this.liquids, lamps: this.lamps,
      signs: this.signs, arrows: this.arrows, ladders: this.ladders, ramps: [],
      checkpoints: this.checkpoints, coins: this.coins, cores: this.cores, targets: this.targets, boosters: this.boosters, pads: this.pads,
      tips: this.tips, path: this.path, zones: this.zones, spawn: this.spawn,
      failY: bmin[1] - 200, killBelow: this.killBelow, bounds: { min: bmin, max: bmax }, length: len,
    };
  }
}

// Pattern pen: authors blocks in stage-local space (x lateral, z forward, y up).
// `D` is always the true centre-to-centre hop distance, lateral offsets included.
export class StagePen {
  constructor(course, E) {
    this.c = course;
    this.items = [];
    this.z = E;
    this.x = 0;
    this.y = 0;
    this.maxX = 0;
    this.tail = 200;
    this.count = 0;
    this.first = true;
  }

  // place a block whose centre is D away from the previous one
  place(x, D, size, opts = {}) {
    D *= DIST; // faster movement, longer hops
    if (this.afterRail) { size = Math.max(size, 150); this.afterRail = false; } // fair landing coming off a beam at speed
    // keep direction changes humane: at most ~37° off the room axis per hop
    const maxLat = D * 0.6;
    if (!this.first && Math.abs(x - this.x) > maxLat) x = this.x + Math.sign(x - this.x) * maxLat;
    const lat = x - this.x;
    const prevX = this.x, prevZ = this.z, prevY = this.y - (opts.rise || 0);
    let dz;
    if (this.first) { dz = Math.max(size / 2 + 110, D - 70); this.first = false; }
    else dz = Math.sqrt(Math.max(D * D - lat * lat, (D * 0.45) ** 2));
    this.z += dz;
    const sx = opts.sx || size, sz = opts.sz || size;
    const it = { type: 'block', x, y: this.y, z: this.z, sx, sz, ...opts };
    delete it.rise;
    this.count++;
    if (it.coin === undefined && this.c.coinEvery && this.count % this.c.coinEvery === 0) {
      it.coin = [(prevX + x) / 2, Math.max(prevY, this.y) + 62, (prevZ + this.z) / 2];
    }
    this.items.push(it);
    this.maxX = Math.max(this.maxX, Math.abs(x) + sx / 2);
    this.x = x;
    this.tail = D;
    return it;
  }

  ramp(v, i, n) { return Array.isArray(v) ? v[0] + (v[1] - v[0]) * (n > 1 ? i / (n - 1) : 0) : v; }

  line(n, { D = 190, size = 120, x = 0, kind } = {}) {
    for (let i = 0; i < n; i++) this.place(x, this.ramp(D, i, n), size, { kind });
    return this;
  }

  zig(n, { D = 190, size = 112, amp = 70, kind } = {}) {
    for (let i = 0; i < n; i++) {
      const d = this.ramp(D, i, n);
      this.place((i % 2 ? 1 : -1) * Math.min(amp, d * 0.28), d, size, { kind });
    }
    return this;
  }

  wave(n, { D = 190, size = 112, amp = 150, period = 8, phase = 0, kind } = {}) {
    for (let i = 0; i < n; i++) this.place(Math.round(Math.sin((i / period) * Math.PI * 2 + phase) * amp), this.ramp(D, i, n), size, { kind });
    return this;
  }

  diag(n, { D = 190, size = 112, from = -160, to = 160, kind } = {}) {
    for (let i = 0; i < n; i++) this.place(from + (to - from) * (n > 1 ? i / (n - 1) : 0), this.ramp(D, i, n), size, { kind });
    return this;
  }

  stairs(n, { D = 180, size = 120, rise = 26, x = 0, amp = 0 } = {}) {
    for (let i = 0; i < n; i++) { this.y += rise; this.place(x + (amp ? (i % 2 ? amp : -amp) : 0), D, size, { rise }); }
    return this;
  }

  drop(n, { D = 200, size = 120, fall = 28, x = 0, amp = 0 } = {}) {
    for (let i = 0; i < n; i++) { this.y -= fall; this.place(x + (amp ? (i % 2 ? amp : -amp) : 0), D, size, { rise: -fall }); }
    return this;
  }

  // two lanes: the player picks one
  pairs(n, { D = 200, size = 100, gapX = 240, kind } = {}) {
    for (let i = 0; i < n; i++) {
      const d = this.ramp(D, i, n);
      const keepX = this.x;
      this.x = -gapX / 2 + (keepX + gapX / 2); // keep lateral reference on the main lane
      this.place(-gapX / 2, d, size, { kind });
      const twin = { ...this.items[this.items.length - 1], x: gapX / 2, noPath: true, coin: null };
      this.items.push(twin);
      this.maxX = Math.max(this.maxX, gapX / 2 + size / 2);
    }
    return this;
  }

  // long narrow beam to land on and keep hopping along
  rail(len = 448, { D = 200, width = 44, x = 0 } = {}) {
    width = Math.max(width, 64); // faster movement needs a fairer beam
    const it = this.place(x, D + len / 2 - 70, width, { sx: width, sz: len });
    this.z += len / 2 - 70;
    it.z = this.z - (len / 2 - 70);
    this.tail = 220;
    this.afterRail = true;
    return this;
  }

  gap({ D = 320, size = 176, x = 0 } = {}) { this.place(x, D, size); this.tail = 230; return this; }

  sinkers(n, opts = {}) { return this.line(n, { ...opts, kind: 'fragile' }); }
  sinkZig(n, opts = {}) { return this.zig(n, { ...opts, kind: 'fragile' }); }

  boost({ power = 650, D = 190, size = 144, land = 208, gapD = 400, x = 0 } = {}) {
    // the launch speed is derived from the gap so the hop lands on the target block
    const g = this.c.def.gravity || 1;
    power = Math.round(gapD * DIST / (2 * MOVE.jumpImpulse / (MOVE.gravity * g)) * 1.02);
    // chained boosters: coming off a boost landing you are fast, so the next pad sits further out
    const chained = this.items.length && this.items[this.items.length - 1] === this.boostLand;
    this.place(x, chained ? Math.max(D, this.boostGap * 0.95) : D, size, { booster: power, mat: 'special' });
    this.boostLand = this.place(x, gapD, land);
    this.boostGap = gapD;
    this.tail = 240;
    return this;
  }

  pad({ power = 720, D = 190, size = 144, rise = 200, landD = 300, land = 200, x = 0 } = {}) {
    this.place(x, D, size, { pad: power, mat: 'special' });
    this.y += rise;
    this.place(x, landD, land, { rise });
    this.tail = 230;
    return this;
  }

  secret({ side = 1, off = 210, rise = 24, size = 72 } = {}) {
    let x = this.x + side * off;
    if (Math.abs(x) > 330) x = this.x - side * off;
    x = Math.max(-330, Math.min(330, x));
    this.items.push({ type: 'block', x, y: this.y + rise, z: this.z + 30, sx: size, sz: size, noPath: true, core: true, mat: 'special', coin: null });
    this.maxX = Math.max(this.maxX, Math.abs(x) + size / 2);
    return this;
  }

  column({ size = 96, height = 420, x = 0, dz = 0 } = {}) {
    const z = this.z + dz;
    this.items.push({ type: 'wallblock', x0: x - size / 2, y0: -176, z0: z - size / 2, x1: x + size / 2, y1: height, z1: z + size / 2, mat: 'pillar' });
    this.maxX = Math.max(this.maxX, Math.abs(x) + size / 2);
    return this;
  }

  // ledge + tower face with a ladder: climb `height` to the exit level
  ladderUp(height = 256, { D = 170, ledge = 176 } = {}) {
    this.place(0, D, ledge, { sx: 224, sz: ledge, coin: null });
    const faceZ = this.z + ledge / 2;
    this.items.push({ type: 'wallblock', x0: -224, y0: -176, z0: faceZ, x1: 224, y1: this.y + height, z1: faceZ + 96, mat: 'pillar' });
    this.items.push({ type: 'ladder', x: 0, w: 88, y0: this.y, y1: this.y + height, z: faceZ - 8 });
    this.y += height;
    this.z = faceZ + 96;
    this.tail = 0;
    return this;
  }

  tip(text, touch = null, back = 200) {
    this.items.push({ type: 'tip', text, touch, z0: this.z - back, z1: this.z + 400 });
    return this;
  }
}
