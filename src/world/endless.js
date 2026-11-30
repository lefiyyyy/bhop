// Endless mode: an infinite chain of enclosed bhop stages, streamed in ahead of
// the player and removed behind. Patterns get harder with every stage.
import { RoomCourse } from './rooms.js';
import { STYLES } from './themes.js';
import { RNG } from '../core/rng.js';

const KEYS = ['blocks', 'solids', 'decor', 'liquids', 'lamps', 'signs', 'arrows', 'ladders', 'coins', 'boosters', 'pads', 'path'];

export function endlessData(seed) {
  const styles = Object.keys(STYLES).filter(k => STYLES[k].outdoor);
  const style = styles[seed % styles.length];
  const def = { id: 'endless', name: 'Endless', style, seed, liquid: STYLES[style].liquid, coinEvery: 1, gravity: style === 'station' ? 0.7 : 1 };
  const c = new RoomCourse(def);
  c.start();
  const snap = c.build();
  const data = {};
  for (const [k, v] of Object.entries(snap)) data[k] = Array.isArray(v) ? v.slice() : v;
  Object.assign(data, {
    id: 'endless', name: 'Endless', style, theme: STYLES[style].base, endless: true, gravity: def.gravity,
    medals: null, def: { seed }, zones: { start: snap.zones.start, end: null },
  });
  return { data, course: c };
}

export class EndlessRun {
  constructor(level, course) {
    this.level = level;
    this.c = course;
    this.rng = new RNG((course.def.seed || 1) * 7 + 3);
    this.idx = {};
    for (const k of KEYS) this.idx[k] = course[k].length;
    this.chunks = [];
    this.stageCount = 0;
    this.pathLen = [0];
    this.bestIndex = 0;
    this.distance = 0;
    this.boosters = [];
    this.pads = [];
    this.killY = course.killBelow[0];
    for (const blk of course.blocks) blk.data = { pathIndex: 0, killY: this.killY };
    this.generateChunk();
    this.generateChunk();
  }

  get tier() { return Math.min(4, 1 + Math.floor(this.stageCount / 3)); }

  generateChunk() {
    const c = this.c, r = this.rng;
    const t = this.tier;
    const D0 = 185 + t * 18, D1 = 205 + t * 22, size = 132 - t * 10;
    const pool = [
      (s) => s.line(5, { D: [D0, D1], size }),
      (s) => s.zig(7, { D: D1, size: size - 8, amp: 60 + t * 12 }),
      (s) => s.wave(8, { D: D1, size: size - 8, amp: 120 + t * 25, period: r.int(5, 8) }),
      (s) => s.diag(6, { D: D1, size: size - 8, from: -160, to: 160 }),
      (s) => s.pairs(5, { D: D1, size: size - 12, gapX: 260 + t * 15 }),
      (s) => (t >= 2 ? s.sinkers(5, { D: [D0, D1], size }) : s.line(5, { D: D0, size })),
      (s) => s.stairs(4, { D: D0, size, rise: 26, amp: 50 }),
      (s) => s.boost({ gapD: 380 + t * 40 }),
    ];
    if (this.stageCount > 0 && this.stageCount % 3 === 0) c.turn(r.chance(0.5) ? 'left' : 'right');
    c.stage({ W: 700 }, (s) => {
      r.pick(pool)(s);
      r.pick(pool)(s);
      if (r.chance(0.6)) s.secret({ side: r.sign() });
    });
    this.stageCount++;
    const part = {};
    for (const k of KEYS) { part[k] = c[k].slice(this.idx[k]); this.idx[k] = c[k].length; }
    const killY = c.killBelow[c.killBelow.length - 1];
    // map each new block to its path index (for distance + kill height)
    const pathFrom = c.path.length - part.path.length;
    for (const blk of part.blocks) {
      const cx = (blk.min[0] + blk.max[0]) / 2, cz = (blk.min[2] + blk.max[2]) / 2;
      let pi = -1;
      for (let i = 0; i < part.path.length; i++) {
        const p = part.path[i];
        if (Math.abs(p[0] - cx) < 1 && Math.abs(p[2] - cz) < 1) { pi = pathFrom + i; break; }
      }
      blk.data = { pathIndex: pi >= 0 ? pi : null, killY };
    }
    for (let i = Math.max(1, this.pathLen.length); i < c.path.length; i++) {
      const a = c.path[i - 1], b = c.path[i];
      this.pathLen[i] = this.pathLen[i - 1] + Math.hypot(b[0] - a[0], b[2] - a[2]);
    }
    // cores in endless pay out as coins
    for (const core of c.cores.splice(0)) part.coins.push(core);
    const handle = this.level.appendArchChunk(part, part.coins);
    this.boosters.push(...part.boosters);
    this.pads.push(...part.pads);
    this.chunks.push({ handle, lastPath: c.path.length - 1 });
  }

  onGround(brush) {
    const data = brush && brush.data;
    if (!data) return;
    if (data.killY != null) this.killY = data.killY;
    const idx = data.pathIndex;
    if (idx == null) return;
    if (idx > this.bestIndex) {
      this.bestIndex = idx;
      this.distance = this.pathLen[idx] || this.distance;
    }
    const last = this.chunks[this.chunks.length - 1];
    if (last && idx > last.lastPath - 10) this.generateChunk();
    while (this.chunks.length > 4 && this.chunks[0].lastPath < idx - 14) {
      const ch = this.chunks.shift();
      this.level.removeArchChunk(ch.handle);
    }
  }

  get meters() { return Math.floor(this.distance / 52.5); }
}
