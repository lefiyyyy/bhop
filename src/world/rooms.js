// Architectural course builder: classic enclosed bhop maps.
// A course is a chain of spaces (stage rooms, corner connectors, finish room)
// with walls, pilasters, lamps, doorways, liquid pits and bhop blocks on stems.
// Stage contents are authored with deterministic pattern helpers.

import { RNG } from '../core/rng.js';
import { MOVE, airTime, Movement, Player, surfAssist } from '../physics/movement.js';
import { CollisionWorld, rampBrushFromPoints } from '../physics/collision.js';
import { STYLES } from './themes.js';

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
    this.ramps = [];
    this.launchers = [];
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
    // open-sky worlds: no walls; props, a shared ground / sea and gates instead
    this.st = STYLES[def.style] || null;
    this.out = (this.st && this.st.outdoor) || null;
    this.props = [];
    this.floors = [0];
  }

  // scenery for an open-sky space (replaces walls)
  dress(W, L, { exit = 'front', sideDoor = null } = {}) {
    const o = this.out, set = PROP_SETS[o.props] || {}, rng = this.rng, hw = W / 2;
    this.floors.push(this.y);
    const prop = (type, lx, lz, extra = {}) => this.props.push({ type, pos: this.w(lx, 0, lz), ry: rng.float(0, Math.PI * 2), ...extra });
    const pickW = (list) => { const tot = list.reduce((a, x) => a + x[1], 0); let r = rng.float(0, tot); for (const x of list) { if ((r -= x[1]) <= 0) return x; } return list[0]; };
    // rows hugging the course (columns, torches)
    if (set.row) {
      for (let z = 90; z < L - 40; z += set.rowEvery) {
        for (const sd of [-1, 1]) {
          if (sideDoor === sd && Math.abs(z - L / 2) < 300) continue;
          const t = set.row(rng);
          if (!t) continue;
          prop(t, sd * (hw + 80), z, { ground: true, reach: this.y + (t === 'torch' ? 0 : 250), ry: 0, s: 1 });
        }
      }
    }
    // scattered scenery beside the course
    const n = Math.max(2, Math.round(L / 150));
    for (const sd of [-1, 1]) {
      for (let i = 0; i < n; i++) {
        const [type, , sr, cols] = pickW(set.scatter || [['bush', 1, [1, 1]]]);
        const lx = sd * (hw + rng.float(set.islands ? 280 : 170, set.islands ? 820 : 720)), lz = rng.float(-60, L + 60);
        const sc = rng.float(sr[0], sr[1]);
        const color = cols ? rng.pick(cols) : undefined;
        const unit = type === 'rock' || type === 'crystal';
        const extra = { s: sc, color, optional: i % 2 === 1 };
        if (unit) { extra.sx = rng.float(0.8, 1.3); extra.sy = rng.float(0.6, 1.1); extra.sz = rng.float(0.8, 1.3); }
        if (set.islands) {
          // a floating (or sea) island with the prop on top
          const iy = set.sea || o.sea ? null : rng.float(-300, -40);
          const isc = rng.float(140, 260);
          const isl = { type: 'island', pos: this.w(lx, iy ?? 0, lz), s: isc, sy: 0.9, ry: rng.float(0, 6.28), color: set.islandTint, optional: extra.optional };
          if (iy == null) isl.sea = true;
          this.props.push(isl);
          this.props.push({ type, pos: this.w(lx, iy ?? 0, lz), ry: rng.float(0, 6.28), ...extra, sea: iy == null, seaLift: 4 });
        } else {
          prop(type, lx, lz, { ...extra, ground: !!o.ground, sea: !o.ground && !!o.sea, seaLift: unit ? 0 : 6 });
        }
      }
    }
    // a few big background shapes
    for (const [type, sr, cols] of set.far || []) {
      for (const sd of [-1, 1]) {
        if (!rng.chance(0.6)) continue;
        const sc = rng.float(sr[0], sr[1]);
        const extra = { s: sc, color: cols ? rng.pick(cols) : undefined, optional: true };
        if (type === 'rock') { extra.sx = rng.float(0.9, 1.6); extra.sy = rng.float(0.7, 1.4); extra.sz = rng.float(0.9, 1.6); }
        prop(type, sd * (hw + rng.float(900, 1700)), rng.float(0, L), { ...extra, ground: !!o.ground, sea: !o.ground && !!o.sea, far: true });
      }
    }
    // clouds
    if (o.clouds || set.clouds) {
      const below = o.clouds && !o.ground;
      for (let i = 0; i < 3; i++) {
        const sc = rng.float(160, 380);
        this.props.push({ type: 'cloud', pos: this.w(rng.sign() * (hw + rng.float(300, 1500)), below ? rng.float(-900, -380) : rng.float(700, 1300), rng.float(0, L)), s: sc, sy: 0.6, ry: rng.float(0, 6.28), far: true, optional: true });
      }
    }
    // checkpoint gate at the exit
    if (o.gates && exit === 'front') {
      const gx = Math.min(hw - 60, 250);
      for (const sd of [-1, 1]) this.props.push({ type: 'column', pos: this.w(sd * gx, 0, L - 30), s: 1, ry: 0, ground: true, reach: this.y + DOOR_H + 8, gate: true });
      this.deco(-gx - 50, DOOR_H, L - 60, gx + 50, DOOR_H + 46, L, 'pillar');
    }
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
    if (this.out) { this.dress(W, L, { exit, sideDoor }); return; }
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
    b.min[1] = this.y + (this.pitBottom ?? Math.min(0, top) - PIT); b.max[1] = this.y + top;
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
    if (!this.out) this.signs.push({ pos: this.w(-W / 2 + 2, 220, L * 0.45), normal: this.dirLocal(1, 0), text: this.def.name.toUpperCase(), size: Math.min(420, L * 0.8), small: true });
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
    // winding: a corner before every room, always against the previous turn.
    // Corners (also the ones a map asks for) are laid once this room's width
    // is known, big enough that neither neighbour can overlap the other.
    let corner = this.pendingTurn || null;
    this.pendingTurn = null;
    if (!corner && this.def.autoTurn !== false && this.def.id !== 'tutorial' && this.stageNo >= 1) {
      corner = { dir: this.lastTurnDir === 'left' ? 'right' : 'left', opts: {} };
    }
    this.stageNo++;
    const stage = new StagePen(this, E);
    // pre-pass: let the pattern author blocks in local space
    fn(stage);
    // flow: past the warm-up room every stage also climbs or dives
    if (this.def.flow !== false && this.def.id !== 'tutorial' && this.stageNo > 1 && stage.tail !== 0 && !stage.surfEnd) {
      // a seeded surprise per room: you never know what comes next
      const pool = ['pad', 'boost', 'rings', 'pillars', 'rings', 'pillars', 'stairs'];
      if (stage.y >= 3 * 46) pool.push('drop', 'drop');
      const pick = pool[Math.floor(this.rng.float(0, pool.length - 0.001))];
      if (pick === 'pad') stage.pad({ D: 205, size: 152, rise: 150, landD: 245, land: 200 });
      else if (pick === 'drop') stage.drop(3, { D: 210, size: 132, fall: 46, amp: 55 });
      else if (pick === 'boost') stage.boost({ D: 200, size: 150, gapD: 430, land: 230 });
      else if (pick === 'rings') stage.rings(this.rng.chance(0.5) ? 1 : 2);
      else if (pick === 'pillars') stage.pillars(this.rng.chance(0.5) ? 4 : 5);
      else stage.stairs(3, { D: 200, size: 132, rise: 30, amp: 50 });
    }
    const L = stage.z + (stage.tail ? Math.max(120, stage.tail - 70) : 0) + X;
    // lowest walkable level: surf sections dive below the entry floor, so the
    // pit, liquid, walls and kill plane follow them down
    let lo = Math.min(0, stage.y);
    for (const it of stage.items) if (it.type === 'block' && !it.noPath) lo = Math.min(lo, it.y);
    this.pitBottom = lo - PIT;
    for (const it of stage.items) {
      if (it.type !== 'ramp') continue;
      // enclosed rooms: the ramp faces run down toward the pit floor (deep halls: they float)
      if (!this.out) extendRamp(it.pts, Math.max(this.pitBottom, Math.min(it.pts.L0[1], it.pts.L1[1]) - 520));
      for (const k of ['L0', 'R0', 'L1', 'R1']) stage.maxX = Math.max(stage.maxX, Math.abs(it.pts[k][0]));
    }
    const width = Math.max(W, stage.maxX * 2 + 160);
    if (corner) this.layTurn(corner, width);
    this.lastWidth = width;
    const exitTop = stage.y;
    // checkpoint (entry platform)
    const entry = this.platform(-width / 2, 0, width / 2, E, 0, 'floor');
    this.pathPoint(entry);
    if (this.stageNo > 1 || this.checkpoints.length === 0) {
      const sp = this.w(0, 1, E * 0.35);
      const idx = this.checkpoints.length;
      this.checkpoints.push({ index: idx, min: [entry.min[0], entry.max[1], entry.min[2]], max: [entry.max[0], entry.max[1] + 220, entry.max[2]], spawn: sp, yaw: this.yaw(), section: idx });
      this.killBelow.push(this.y + lo - LIQ + 4);
    } else if (this.killBelow.length) {
      const k = this.killBelow.length - 1;
      this.killBelow[k] = Math.min(this.killBelow[k], this.y + lo - LIQ + 4);
    }
    this.arrows.push({ pos: this.w(0, 0.6, E * 0.6), dir: this.dirLocal(0, 1), size: 110 });
    // slashable crystal targets beside the checkpoint
    const side = this.stageNo % 2 ? 1 : -1;
    this.targets.push(this.w(side * (width / 2 - 90), 96, E * 0.55));
    if (this.stageNo % 2 === 0) this.targets.push(this.w(-side * (width / 2 - 90), 130, E * 0.3));
    // stage number painted on the wall
    if (!this.out) {
      this.signs.push({ pos: this.w(-width / 2 + 2, 230, E * 0.5), normal: this.dirLocal(1, 0), text: String(this.stageNo), size: 260, big: true });
      // pit
      this.solids.push({ ...this.box(-width / 2, lo - PIT - 24, E, width / 2, lo - PIT, L - X), mat: 'pitfloor' });
      const lq = this.box(-width / 2, lo - LIQ, E, width / 2, lo - LIQ, L - X);
      this.liquids.push({ min: lq.min, max: lq.max, type: liquid || this.def.liquid || 'water' });
    }
    // hazard edge strips along the platform lips
    this.deco(-width / 2, -10, E - 1, width / 2, 0, E + 1, 'hazard');
    this.deco(-width / 2, exitTop - 10, L - X - 1, width / 2, exitTop, L - X + 1, 'hazard');
    // emit authored blocks
    for (const it of stage.items) this.emit(it, L - X);
    // exit platform
    const exit = this.platform(-width / 2, L - X, width / 2, L, exitTop, 'floor');
    this.pathPoint(exit);
    if (stage.coinsOnExit) this.coins.push(this.w(0, exitTop + 50, L - X / 2));
    this.walls(width, L, { exit: opts.exit || 'front', roof, H: Math.max(H, exitTop + 400, stage.top + 260), doorY: exitTop, bottom: lo - PIT });
    this.pitBottom = null;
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
      if (it.landing) blk.landing = true; // surf landing slab: run along it, then hop on
      const o = this.out;
      const shaped = (it.shape || (o && (o.shape === 'hex' || o.shape === 'round'))) && Math.abs(it.sx - it.sz) < 1 && !it.booster && !it.pad && kind !== 'fragile';
      if (shaped) blk.shape = it.shape || o.shape;
      this.blocks.push(blk);
      if (!it.noPath) this.pathPoint(blk);
      if (kind !== 'fragile' && !it.noStem) {
        const pb = Math.min(this.pitBottom ?? -PIT, it.y - CAP - 8); // stems always hang below the cap
        if (!o && shaped) {
          blk.stemTo = this.y + pb;
        } else if (!o) {
          const inset = Math.min(10, s2x * 0.25, s2z * 0.25);
          this.solids.push({ ...this.box(it.x - s2x + inset, pb, it.z - s2z + inset, it.x + s2x - inset, it.y - CAP, it.z + s2z - inset), mat: 'stem' });
        } else if (o.stem === 'full') {
          if (shaped) blk.stemTo = this.y + pb;
          else {
            const inset = Math.min(10, s2x * 0.25, s2z * 0.25);
            this.solids.push({ ...this.box(it.x - s2x + inset, pb, it.z - s2z + inset, it.x + s2x - inset, it.y - CAP, it.z + s2z - inset), mat: 'stem', stem: true });
          }
        } else if (o.stem === 'post') {
          for (const sd of [-1, 1]) {
            const px = it.x + sd * s2x * 0.6;
            this.solids.push({ ...this.box(px - 8, pb, it.z - 8, px + 8, it.y - CAP, it.z + 8), mat: 'stem', stem: true });
          }
        }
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
      const y0 = it.y0 === -PIT && this.pitBottom != null ? this.pitBottom : it.y0;
      this.solids.push({ ...this.box(it.x0, y0, it.z0, it.x1, it.y1, it.z1), mat: it.mat || 'pillar' });
    } else if (it.type === 'ramp') {
      // surf ramp segment: triangular prism (a curved ramp is a run of these)
      const pts = {};
      for (const k of ['L0', 'R0', 'T0', 'L1', 'R1', 'T1']) pts[k] = this.w(it.pts[k][0], it.pts[k][1], it.pts[k][2]);
      this.ramps.push({ pts, dir: this.dirLocal(0, 1), rideDist: it.K });
      if (it.entry) {
        const pt = this.w(it.entry[0], it.entry[1], it.entry[2]);
        pt.ramp = this.ramps.length - 1;
        this.path.push(pt);
      }
    } else if (it.type === 'launch') {
      // aimed launcher (flight ring / surf end gate): trigger box, arc target, apex
      const b = this.box(it.c[0] - it.hx, it.c[1] - it.hy0, it.c[2] - it.hz, it.c[0] + it.hx, it.c[1] + it.hy1, it.c[2] + it.hz);
      const d = this.dirLocal(Math.sin(it.psi || 0), Math.cos(it.psi || 0));
      this.launchers.push({ min: b.min, max: b.max, pos: this.w(it.c[0], it.c[1], it.c[2]), target: this.w(it.target[0], it.target[1], it.target[2]),
        apex: this.y + it.apex, kind: it.kind, r: it.r, dir: [d[0], d[2]], slowmo: !!it.slowmo, needJump: !!it.needJump,
        runA: it.runA ? this.w(it.runA[0], it.runA[1], it.runA[2]) : null, runB: it.runB ? this.w(it.runB[0], it.runB[1], it.runB[2]) : null });
    } else if (it.type === 'coin') {
      this.coins.push(this.w(it.pos[0], it.pos[1], it.pos[2]));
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
  // A corner the map asks for: laid by the next room (or the finish) once its width is known.
  turn(dir = 'left', opts = {}) {
    this.pendingTurn = { dir, opts };
    this.lastTurnDir = dir;
  }

  layTurn(corner, nextWidth) {
    const S = Math.max(corner.opts.S || 896, (this.lastWidth || 0) + 96, nextWidth + 96);
    this.cornerRoom(corner.dir, { ...corner.opts, S });
  }

  cornerRoom(dir = 'left', { S = 896, roof = false } = {}) {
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
    if (this.pendingTurn) { const c = this.pendingTurn; this.pendingTurn = null; this.layTurn(c, W); }
    if (this.lastExitSign) { this.lastExitSign.text = 'FINISH'; this.lastExitSign.gold = true; }
    this.walls(W, L, { exit: 'none', roof, H: 520 });
    const p = this.platform(-W / 2, 0, W / 2, L, 0, 'finish');
    this.pathPoint(p);
    this.zones.end = { min: [p.min[0], p.max[1], p.min[2]], max: [p.max[0], p.max[1] + 240, p.max[2]] };
    this.signs.push({ pos: this.w(0, 300, L - 2), normal: this.dirLocal(0, -1), text: 'FINISH', size: 420, gold: true });
    this.finishCenter = this.w(0, 0, L / 2);
  }

  build() {
    if (this.out) this.finishOutdoor();
    const bmin = [Infinity, Infinity, Infinity], bmax = [-Infinity, -Infinity, -Infinity];
    for (const s of [...this.blocks, ...this.solids]) {
      if (s.ground) continue;
      for (let i = 0; i < 3; i++) { bmin[i] = Math.min(bmin[i], s.min[i]); bmax[i] = Math.max(bmax[i], s.max[i]); }
    }
    let len = 0;
    for (let i = 1; i < this.path.length; i++) {
      const a = this.path[i - 1], b = this.path[i];
      len += Math.hypot(b[0] - a[0], b[2] - a[2]);
    }
    return {
      arch: true,
      blocks: this.blocks, solids: this.solids, decor: this.decor, liquids: this.liquids, lamps: this.lamps, props: this.props, outdoor: !!this.out,
      signs: this.signs, arrows: this.arrows, ladders: this.ladders, ramps: this.ramps,
      checkpoints: this.checkpoints, coins: this.coins, cores: this.cores, targets: this.targets, boosters: this.boosters, pads: this.pads,
      tips: this.tips, path: this.path, zones: this.zones, spawn: this.spawn, launchers: this.launchers,
      failY: bmin[1] - 200, killBelow: this.killBelow, bounds: { min: bmin, max: bmax }, length: len,
    };
  }
}

RoomCourse.prototype.finishOutdoor = function () {
  const o = this.out;
  const minFloor = Math.min(...this.floors, ...this.blocks.filter(b => b.cap).map(b => b.max[1] - 40));
  const groundY = minFloor - PIT;
  const seaY = minFloor - LIQ;
  const baseY = o.ground ? groundY : o.sea ? seaY - 40 : null;
  for (const s of this.solids) if (s.stem && baseY != null) s.min[1] = baseY;
  for (const b of this.blocks) {
    if (b.platform && o.stem === 'post') {
      // pier decks: thin planks on posts instead of solid slabs
      b.min[1] = b.max[1] - 36;
      const sx = b.max[0] - b.min[0], sz = b.max[2] - b.min[2];
      for (let ix = 0; ix <= 2; ix++) for (let iz = 0; iz <= 2; iz++) {
        if (ix === 1 && iz === 1) continue;
        const px = b.min[0] + 24 + (sx - 48) * ix / 2, pz = b.min[2] + 24 + (sz - 48) * iz / 2;
        this.solids.push({ min: [px - 10, seaY - 40, pz - 10], max: [px + 10, b.min[1], pz + 10], mat: 'stem', stem: true });
      }
    } else if (b.platform && baseY != null) b.min[1] = baseY;
    if (b.stemTo != null) b.stemTo = baseY != null ? baseY : b.stemTo;
  }
  // surf ramps: run the faces down to the ground / sea when it is close enough
  if (baseY != null) {
    for (const r of this.ramps) {
      // both ends or neither, so the faces stay planar; only when the ground is close
      const ks = ['0', '1'].map(e => (r.pts['T' + e][1] - baseY) / (r.pts['T' + e][1] - r.pts['L' + e][1]));
      if (Math.min(...ks) > 1 && Math.max(...ks) < 2.4) extendRamp(r.pts, baseY);
    }
  }
  // keep scenery off the route (and out of later stages)
  const P = this.path;
  const near = (x, z, r) => {
    for (let i = 1; i < P.length; i++) {
      const a = P[i - 1], b = P[i];
      const dx = b[0] - a[0], dz = b[2] - a[2];
      const L2 = dx * dx + dz * dz || 1;
      const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[2]) * dz) / L2));
      if (Math.hypot(x - (a[0] + dx * t), z - (a[2] + dz * t)) < r) return true;
    }
    return false;
  };
  this.props = this.props.filter((p) => {
    if (p.gate) return true;
    const r = p.type === 'cloud' ? 0 : p.far ? 520 : p.type === 'column' || p.type === 'columnBroken' || p.type === 'torch' ? 170 : 300;
    return !r || !near(p.pos[0], p.pos[2], r);
  });
  for (const p of this.props) {
    if (p.ground) p.pos[1] = groundY;
    else if (p.sea) p.pos[1] = seaY + (p.seaLift || 0);
    if (p.reach != null) p.s = Math.max(0.7, (p.reach - p.pos[1]) / 420);
  }
  const b0 = [Infinity, Infinity], b1 = [-Infinity, -Infinity];
  for (const s of [...this.blocks, ...this.solids]) { b0[0] = Math.min(b0[0], s.min[0]); b0[1] = Math.min(b0[1], s.min[2]); b1[0] = Math.max(b1[0], s.max[0]); b1[1] = Math.max(b1[1], s.max[2]); }
  const M = 2400;
  if (o.ground) this.solids.push({ min: [b0[0] - M, groundY - 40, b0[1] - M], max: [b1[0] + M, groundY, b1[1] + M], mat: 'pitfloor', ground: true });
  if (o.sea) this.liquids.push({ min: [b0[0] - M * 2, seaY, b0[1] - M * 2], max: [b1[0] + M * 2, seaY, b1[1] + M * 2], type: this.st.liquid || 'water' });
};

// Scenery sets per world: rows along the course, scattered props, far shapes.
const PROP_SETS = {
  ruins: { row: (r) => (r.chance(0.2) ? 'columnBroken' : 'column'), rowEvery: 300, scatter: [['palm', 3, [0.85, 1.25]], ['cypress', 3, [0.85, 1.25]], ['bush', 2, [0.8, 1.4], ['#5fa94a', '#6fb85a']], ['columnBroken', 1, [0.9, 1.1]]], far: [['cypress', [1.3, 1.7]], ['rock', [140, 260], ['#d8d0c0']]] },
  sakura: { islands: true, islandTint: '#86cf6e', scatter: [['cherry', 5, [0.8, 1.25], ['#ffa6cf', '#ffc2dd', '#ff8fbf', '#ffb8d8']], ['bush', 1, [0.8, 1.2], ['#86cf6e']]] },
  tropic: { islands: true, sea: true, islandTint: '#f2d9a0', scatter: [['palm', 5, [0.85, 1.3]], ['bush', 1, [0.7, 1.1], ['#4caf50']], ['rock', 1, [40, 90], ['#9a8f86']]] },
  canyon: { scatter: [['cactus', 4, [0.8, 1.3]], ['rock', 4, [50, 150], ['#c4643a', '#b0552e', '#d9874f']], ['bush', 1, [0.6, 1], ['#b9a060']]], far: [['rock', [280, 560], ['#b85a32', '#c96a3a']]] },
  frost: { scatter: [['pineSnow', 6, [0.85, 1.35]], ['rock', 2, [50, 120], ['#a8b8c8']], ['crystal', 1, [40, 80], ['#9fe0ff']]], far: [['pineSnow', [1.5, 2.1]], ['rock', [260, 460], ['#c8d6e4']]] },
  toys: { scatter: [['lolly', 5, [0.8, 1.3], ['#ff5b3d', '#ffcc33', '#3dbbff', '#7ad84a', '#c86bff', '#ff7ab8']], ['bush', 2, [0.8, 1.3], ['#5fd34a', '#7ae05a']]], clouds: true },
  volcano: { scatter: [['rock', 4, [60, 160], ['#3a302e', '#2e2624', '#4a3a36']], ['crystal', 2, [40, 90], ['#ff8a3a', '#ffb02e']], ['torch', 2, [0.9, 1.1]]], far: [['rock', [300, 600], ['#2a2220', '#352a28']]] },
  jungle: { row: (r) => (r.chance(0.45) ? 'torch' : null), rowEvery: 380, scatter: [['palm', 3, [0.85, 1.25]], ['fern', 3, [0.9, 1.5]], ['bush', 2, [0.9, 1.6], ['#3f8f3a', '#2f7a33', '#4fa043']], ['cypress', 1, [0.9, 1.2]]], far: [['palm', [1.3, 1.6]]] },
};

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
    this.top = 0;       // highest point authored (room height)
    this.lastSz = 120;  // depth of the last block (surf entry distance)
  }

  // place a block whose centre is D away from the previous one
  place(x, D, size, opts = {}) {
    D *= DIST; // faster movement, longer hops
    this.wasAfterRail = !!this.afterRail;
    if (this.afterRail) { size = Math.max(size, 150); this.afterRail = false; } // fair landing coming off a beam at speed
    // keep direction changes humane: at most ~37° off the room axis per hop
    const maxLat = D * 0.6;
    if (!this.first && Math.abs(x - this.x) > maxLat) x = this.x + Math.sign(x - this.x) * maxLat;
    const lat = x - this.x;
    const prevX = this.x, prevZ = this.z, prevY = this.y - (opts.rise || 0);
    let dz;
    if (this.first) { dz = Math.max(size / 2 + 100, D - 100); this.first = false; }
    else dz = Math.sqrt(Math.max(D * D - lat * lat, (D * 0.45) ** 2));
    this.z += dz;
    const plank = this.c.out && this.c.out.shape === 'plank' && !opts.sx && !opts.booster && !opts.pad && !this.wasAfterRail;
    let sx = opts.sx || (plank ? size * 1.7 : size), sz = opts.sz || (plank ? Math.max(size * 0.7, 76) : size);
    // variety: some platforms are long runways, some odd shapes (seeded per course)
    if (!opts.sx && !opts.sz && !opts.booster && !opts.pad && !opts.kind && !opts.shape && !plank && this.c.def.variety !== false) {
      const v = this.c.rng.float(0, 1);
      const room = 2 * (dz - 46) - size; // keep a real gap to the next block
      if (v < 0.24 && room > size * 1.15) sz = Math.round(Math.min(size * 2.1, room));
      else if (v < 0.34) opts = { ...opts, shape: 'diamond' };
      else if (v < 0.42) opts = { ...opts, shape: 'round' };
      else if (v < 0.48) opts = { ...opts, shape: 'hex' };
    }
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
    this.lastSz = sz;
    this.top = Math.max(this.top, this.y);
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
    this.z += len / 2 - 100;
    it.z = this.z - (len / 2 - 100);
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
    power = Math.round(gapD * DIST / airTime(MOVE.jumpImpulse * MOVE.boostLift, g) * 1.02);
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
    this.items.push({ type: 'wallblock', x0: x - size / 2, y0: -PIT, z0: z - size / 2, x1: x + size / 2, y1: height, z1: z + size / 2, mat: 'pillar' });
    this.maxX = Math.max(this.maxX, Math.abs(x) + size / 2);
    return this;
  }

  // ledge + tower face with a ladder: climb `height` to the exit level
  ladderUp(height = 256, { D = 170, ledge = 176 } = {}) {
    this.place(0, D, ledge, { sx: 224, sz: ledge, coin: null });
    const faceZ = this.z + ledge / 2;
    // the tower top is a proper ledge: room to land after climbing and hop on
    const deck = 220;
    this.items.push({ type: 'wallblock', x0: -224, y0: -PIT, z0: faceZ, x1: 224, y1: this.y + height, z1: faceZ + deck, mat: 'pillar' });
    this.items.push({ type: 'ladder', x: 0, w: 88, y0: this.y, y1: this.y + height, z: faceZ - 8 });
    this.y += height;
    this.z = faceZ + deck - 70;
    this.lastSz = 140;
    this.tail = 0;
    return this;
  }

  // SURF: wedge ramps over the pit. Land on a side face, lean INTO the ramp
  // (strafe toward it; phones lean in automatically) and ride it down,
  // gaining speed; fly off the end onto the next ramp or the landing slab,
  // which brakes you back to bhop speed.
  //   faces    side of each ramp you ride (+1: ridge on your right)
  //   mega     giant ramps
  //   curve    ramps bend (radians, alternating S-bends)
  //   transfer ramps alternate sides and bend away from their ridge, so you
  //            fly across from one ramp to the next, bhop style
  // Every ramp after the first is placed where a simulated rider really comes
  // down, so the section is always rideable.
  surf(n = 1, opts = {}) {
    const mega = !!opts.mega, transfer = !!opts.transfer;
    const { D = 210, L = mega ? [2300, 2900] : transfer ? [1300, 1600] : [1500, 1850], hb = mega ? (transfer ? 480 : 420) : transfer ? 370 : 300, h = mega ? (transfer ? 740 : 660) : transfer ? 560 : 470,
      slope = mega ? 0.13 : 0.12, curve = 0, bend = 0.4, faces = null, land = mega ? 420 : 340, landDrop = mega ? 220 : 180 } = opts;
    const grav = this.c.def.gravity || 1;
    const from = { lat: this.x, y: this.y, z: this.z + this.lastSz / 2 - 24 };
    const face0 = faces ? faces[0] : (this.c.stageNo % 2 ? 1 : -1);
    const startT = (K, faceDy) => [this.x + face0 * K, this.y - 70 + faceDy, this.z + this.lastSz / 2 + Math.max(50, D * DIST - 170)];
    const lens = Array.from({ length: n }, (_, i) => this.ramp(L, i, n));
    // lay the section out; try a few bend / rider-line variants and keep the
    // first one every simulated entry speed gets through
    const layout = (bendV, kf, flip) => {
      const K = Math.round(hb * kf), faceDy = K * h / hb;
      let face = face0, psi = 0, T = startT(K, faceDy);
      const segs = [], extra = [];
      for (let i = 0; i < n; i++) {
        const half = i === 0 ? 0.5 : 1; // alternate bends, the first half as much: the section weaves around its axis
        const turn = (flip ? -face * bendV : bendV ? (i % 2 ? -1 : 1) * bendV : 0) * half;
        const ramp = rampSegments(T, psi, turn, lens[i], slope, hb, h, K, face);
        ramp[0].entry = riderPoint(ramp[0].pts, face, K, faceDy, 170);
        segs.push(...ramp);
        for (let c = 1; c <= 3; c++) {
          const sg = ramp[Math.min(ramp.length - 1, Math.floor((c / 4) * ramp.length))];
          const pt = riderPoint(sg.pts, face, K, faceDy, 0);
          extra.push({ type: 'coin', pos: [pt[0], pt[1] + 50, pt[2]] });
        }
        if (i < n - 1) {
          // fly the section so far and start the next ramp where the riders are
          const fl = flyOffAll(segs, from, grav);
          if (!fl) return null;
          face = faces ? faces[i + 1] : flip ? -face : face;
          psi = Math.atan2(fl.vel[0], fl.vel[2]);
          const r = [Math.cos(psi), 0, -Math.sin(psi)];
          T = [fl.pos[0] + face * r[0] * K, fl.pos[1] - 100 + faceDy, fl.pos[2] + face * r[2] * K]; // clear of the hull corner
        }
      }
      return { segs, extra, sim: simulateSurf(segs, from, landDrop, grav) };
    };
    const tries = transfer ? [[bend, 0.42], [bend * 1.15, 0.5], [bend * 0.8, 0.5], [bend * 1.3, 0.42], [bend * 0.6, 0.42]]
      : curve ? [[curve, 0.42], [curve * 0.75, 0.5], [curve * 0.5, 0.42]] : [[0, 0.42], [0, 0.5]];
    let best = null;
    const consider = (res) => { if (res && (!best || res.sim.touch.length > best.sim.touch.length)) best = res; };
    for (const [b, kf] of tries) {
      consider(layout(b, kf, transfer));
      if (best && best.sim.touch.length === ENTRIES.length) break;
    }
    // last resort: straight ramps on one side (always rideable)
    if (!best || best.sim.touch.length < ENTRIES.length - 1) consider(layout(0, 0.42, false));
    const { segs, extra, sim } = best;
    for (const sg of segs) { this.items.push(sg); this.top = Math.max(this.top, sg.pts.T0[1]); }
    this.items.push(...extra);
    // END GATE: the last ramp ends in a glowing gate that throws you high into
    // the sky in an aimed arc onto the landing deck (hold JUMP: even higher)
    const lastSeg = segs[segs.length - 1].pts;
    const faceK = segs[segs.length - 1].K, faceSide = segs[segs.length - 1].face;
    const fDy = faceK * h / hb;
    const ex = lastSeg.T1[0] - lastSeg.T0[0], ez = lastSeg.T1[2] - lastSeg.T0[2], el = Math.hypot(ex, ez) || 1;
    const E = riderPoint(lastSeg, faceSide, faceK, fDy, el);
    const ux = ex / el, uz = ez / el;
    // the deck sits where riders who just ride off the end come down; press
    // JUMP in the gold gate at the end and you are fired high into the sky
    // instead, in an aimed arc onto the same deck
    const touch = sim.touch;
    this.y = Math.round(sim.landY);
    let zA, zB, xc;
    if (touch.length) {
      zA = Math.max(Math.min(...touch.map(t => t[1])) - 300, Math.max(...segs.slice(-3).map(sg => Math.max(sg.pts.T1[2], sg.pts.L1[2], sg.pts.R1[2]))) + 60);
      zB = Math.max(...touch.map(t => t[1])) + 150;
      xc = touch.reduce((a, t) => a + t[0], 0) / touch.length;
    } else {
      this.y = Math.round(E[1] - 320); zA = E[2] + uz * 700; zB = zA + 600; xc = E[0] + ux * 900;
    }
    const half = Math.max(land / 2, Math.max(...touch.map(t => Math.abs(t[0] - xc)), 0) + 100);
    zB = Math.max(zB, zA + (mega ? 3400 : 2400)); // a long runway: gate jumpers keep their speed and land far down it
    const dc = [xc, (zA + zB) / 2];
    this.items.push({ type: 'launch', kind: 'gate', needJump: true, c: [E[0] + ux * 260, E[1] + 30, E[2] + uz * 260], hx: 430, hz: 430, hy0: 700, hy1: 260, r: 210,
      target: [dc[0], this.y + 2, dc[1]], apex: E[1] + (mega ? 560 : 440), psi: Math.atan2(ux, uz),
      runA: [xc, this.y + 2, zA], runB: [xc, this.y + 2, zB] });
    this.top = Math.max(this.top, E[1] + (mega ? 560 : 440) + 120);
    (this.c.surfStats = this.c.surfStats || []).push(`${n}${transfer ? 't' : curve ? 'c' : ''}:${touch.length}/${ENTRIES.length}`);
    // the deck reaches back to the room's centre line, so it joins the exit floor
    const x0 = Math.min(xc - half, -160), x1 = Math.max(xc + half, 160);
    this.items.push({ type: 'block', x: (x0 + x1) / 2, y: this.y, z: dc[1], sx: Math.round(x1 - x0), sz: Math.round(zB - zA), mat: 'special', landing: true });
    this.maxX = Math.max(this.maxX, Math.abs(x0), Math.abs(x1));
    this.x = 0;
    this.z = zB - 90;                 // braked to bhop speed: next hops measure from the far end
    this.tail = 160;                  // a surf room ends on the slab: the exit floor starts right at its far edge
    this.surfEnd = true;
    this.lastSz = 180;
    this.afterRail = false;
    return this;
  }

  // FLIGHT RING: hop off a block through a glowing ring and get thrown in a
  // big arc onto a platform far ahead (higher, lower or off to the side)
  ring({ far = null, dy = null, side = null, size = 170 } = {}) {
    const r = this.c.rng;
    far = far ?? Math.round(r.float(620, 900));
    dy = dy ?? Math.round(r.float(-140, 220));
    side = side ?? Math.round(r.float(-200, 200));
    if (Math.abs(this.x + side) > 330) side = -side;
    const takeY = this.y;
    // the ring sits where a normal hop off this block passes
    const c = [this.x, takeY + 80, this.z + this.lastSz / 2 + 110];
    this.y += dy;
    const it = this.place(this.x + side, far / DIST, size, { rise: dy, coin: null });
    this.items.push({ type: 'launch', kind: 'ring', c, hx: 120, hz: 90, hy0: 90, hy1: 150, r: 92,
      target: [it.x, this.y + 2, it.z], apex: Math.max(takeY, this.y) + 300 + Math.abs(dy) * 0.3, psi: Math.atan2(side, far) });
    this.items.push({ type: 'coin', pos: [(c[0] + it.x) / 2, Math.max(takeY, this.y) + 280, (c[2] + it.z) / 2] });
    this.top = Math.max(this.top, Math.max(takeY, this.y) + 300 + Math.abs(dy) * 0.3 + 120); // roofed rooms rise above the arc
    this.tail = 240;
    return this;
  }

  rings(n = 2) { for (let i = 0; i < n; i++) this.ring(); return this; }

  // SKETCHY PILLARS: tiny round / diamond tops at uneven heights
  pillars(n = 5, { D = 205, size = 84, amp = 80 } = {}) {
    for (let i = 0; i < n; i++) {
      const up = i % 3 === 1 ? 36 : i % 3 === 2 ? -30 : 0;
      this.y += up;
      this.place((i % 2 ? 1 : -1) * amp * (i % 4 < 2 ? 1 : 0.4), D, size, { rise: up, shape: i % 2 ? 'diamond' : 'round' });
    }
    return this;
  }

  tip(text, touch = null, back = 200) {
    this.items.push({ type: 'tip', text, touch, z0: this.z - back, z1: this.z + 400 });
    return this;
  }
}

// ---- surf helpers (local frame: x lateral, y up, z forward) ------------------

// A ramp from ridge start T heading psi (0 = +z), bending by `turn` over its
// length: a run of prism segments with mitred joints. Each segment sits a hair
// lower than the one before, so riders drop onto it instead of catching its edge.
function rampSegments(T, psi, turn, len, slope, hb, h, K, face) {
  const nseg = turn ? Math.max(8, Math.ceil(len / 110)) : 1;
  const sl = len / nseg;
  // straight first half (land and settle), then the bend
  const s0 = turn ? Math.floor(nseg * 0.45) : 0;
  const head = (j) => (j <= s0 ? 0 : turn * (j - s0) / (nseg - s0));
  const joints = [{ T: T.slice(), psi }];
  for (let j = 0; j < nseg; j++) {
    const a = psi + (head(j) + head(j + 1)) / 2, p0 = joints[j].T;
    joints.push({ T: [p0[0] + Math.sin(a) * sl, p0[1] - slope * sl, p0[2] + Math.cos(a) * sl], psi: psi + head(j + 1) });
  }
  const cross = (J, dy) => {
    const r = [Math.cos(J.psi), -Math.sin(J.psi)];
    return { T: [J.T[0], J.T[1] - dy, J.T[2]], L: [J.T[0] - r[0] * hb, J.T[1] - h - dy, J.T[2] - r[1] * hb], R: [J.T[0] + r[0] * hb, J.T[1] - h - dy, J.T[2] + r[1] * hb] };
  };
  const out = [];
  const startJ = s0 > 1 ? s0 : 0;
  if (startJ) {
    const a = cross(joints[0], 0), b = cross(joints[startJ], 0);
    out.push({ type: 'ramp', K, face, pts: { T0: a.T, L0: a.L, R0: a.R, T1: b.T, L1: b.L, R1: b.R } });
  }
  for (let j = startJ; j < nseg; j++) {
    // each bend segment starts a little back under the previous one and a bit lower
    const back = j > 0 ? 14 : 0, J0 = joints[j], ang = J0.psi + (joints[j + 1].psi - J0.psi) / 2;
    const J0b = { T: [J0.T[0] - Math.sin(ang) * back, J0.T[1] + slope * back, J0.T[2] - Math.cos(ang) * back], psi: J0.psi };
    const a = cross(J0b, (j - startJ + 1) * 6), b = cross(joints[j + 1], (j - startJ + 1) * 6);
    out.push({ type: 'ramp', K, face, pts: { T0: a.T, L0: a.L, R0: a.R, T1: b.T, L1: b.L, R1: b.R } });
  }
  return out;
}

// the rider line on a segment, `along` units from its start
function riderPoint(pts, face, K, faceDy, along) {
  const dx = pts.T1[0] - pts.T0[0], dz = pts.T1[2] - pts.T0[2], l = Math.hypot(dx, dz) || 1;
  const u = [dx / l, dz / l], r = [u[1], -u[0]];
  const t = Math.min(1, along / l);
  return [pts.T0[0] + dx * t - face * r[0] * K, pts.T0[1] + (pts.T1[1] - pts.T0[1]) * t - faceDy, pts.T0[2] + dz * t - face * r[1] * K];
}

// Run a 1:1 bevelled copy of local-space ramps in a physics world
function surfWorld(segs) {
  const w = new CollisionWorld();
  const P = (q) => [q[0], q[1], -q[2]];
  for (const sg of segs) {
    const q = sg.pts;
    w.add(rampBrushFromPoints({ L0: P(q.L0), R0: P(q.R0), T0: P(q.T0), L1: P(q.L1), R1: P(q.R1), T1: P(q.T1) }, { rideDist: sg.K }));
  }
  return w;
}

function rider(w, from, v0, grav) {
  const mv = new Movement(w), p = new Player();
  p.gravityScale = grav;
  p.reset([from.lat, from.y + 1, -from.z], 0);
  p.velocity = [0, MOVE.jumpImpulse, -v0];
  const step = () => {
    if (!p.onGround) p.yaw = Math.atan2(-p.velocity[0], -p.velocity[2]);
    const a = surfAssist(p);
    mv.tick(p, { forward: a ? a.forward : 0, side: a ? a.side : 0, jump: false, autoHop: false }, 0.01);
  };
  return { p, step };
}

// Where a nominal rider is shortly after leaving the last segment (local frame).
function flyOff(segs, from, grav, v0 = 360) {
  const w = surfWorld(segs);
  const end = segs[segs.length - 1].pts;
  const ux = end.T1[0] - end.T0[0], uz = end.T1[2] - end.T0[2], ul = Math.hypot(ux, uz) || 1;
  const { p, step } = rider(w, from, v0, grav);
  let left = -1;
  for (let t = 0; t < 6000; t++) {
    step();
    if (p.onGround) return null;
    const x = p.origin[0], z = -p.origin[2];
    const past = ((x - end.T1[0]) * ux + (z - end.T1[2]) * uz) / ul;
    if (past > 0 && !p.surfing && left < 0) left = t;
    if (left >= 0) {
      const hs = Math.hypot(p.velocity[0], p.velocity[2]);
      if (past > Math.max(110, hs * 0.12)) return { pos: [x, p.origin[1], z], vel: [p.velocity[0], p.velocity[1], -p.velocity[2]] };
    }
    if (p.origin[1] < end.T1[1] - 3000) return null;
  }
  return null;
}

// Same, for every test entry speed: mean position / heading, lowest height.
const ENTRIES = [[285, -50], [340, 50], [400, -25], [470, 25], [340, -50], [400, 50], [540, 0]]; // speed, lateral offset
function flyOffAll(segs, from, grav) {
  const res = ENTRIES.map(([v, dx]) => flyOff(segs, { ...from, lat: from.lat + dx }, grav, v)).filter(Boolean);
  if (res.length < ENTRIES.length - 1) return null;
  const m = (f) => res.reduce((a, r) => a + f(r), 0) / res.length;
  const vx = m(r => r.vel[0] / Math.hypot(r.vel[0], r.vel[2])), vz = m(r => r.vel[2] / Math.hypot(r.vel[0], r.vel[2]));
  return { pos: [m(r => r.pos[0]), Math.min(...res.map(r => r.pos[1])), m(r => r.pos[2])], vel: [vx, 0, vz] };
}

// Fly the section at several entry speeds; return [x, z] touchdown points on
// a slab landDrop below the lowest real exit.
function simulateSurf(segs, from, landDrop, grav) {
  const w = surfWorld(segs);
  const end = segs[segs.length - 1].pts;
  const ux = end.T1[0] - end.T0[0], uz = end.T1[2] - end.T0[2], ul = Math.hypot(ux, uz) || 1;
  const flights = [];
  for (const [v0, dx] of ENTRIES) {
    const { p, step } = rider(w, { ...from, lat: from.lat + dx }, v0, grav);
    const path = [];
    for (let t = 0; t < 8000; t++) {
      step();
      if (p.onGround) break;
      const x = p.origin[0], z = -p.origin[2];
      if (((x - end.T1[0]) * ux + (z - end.T1[2]) * uz) / ul > 0 && !p.surfing) path.push([x, p.origin[1], z]);
      if (path.length > 300 || p.origin[1] < end.T1[1] - 4000) break;
    }
    if (path.length > 20) { path.v0 = v0; flights.push(path); }
  }
  const out = [];
  if (!flights.length) return { touch: out, landY: end.T1[1] - 600 };
  const y = Math.min(...flights.map(f => f[0][1])) - landDrop;
  for (const f of flights) {
    for (let i = 1; i < f.length; i++) if (f[i - 1][1] >= y && f[i][1] < y) { out.push([f[i][0], f[i][2], f.v0]); break; }
  }
  return { touch: out, landY: y };
}

// push a ramp's base edges down to `yb` along its faces (keeps them planar)
function extendRamp(pts, yb) {
  for (const e of ['0', '1']) {
    const T = pts['T' + e];
    for (const sd of ['L', 'R']) {
      const P = pts[sd + e];
      if (P[1] <= yb) continue;
      const k = (T[1] - yb) / (T[1] - P[1]);
      pts[sd + e] = [T[0] + (P[0] - T[0]) * k, yb, T[2] + (P[2] - T[2]) * k];
    }
  }
}

