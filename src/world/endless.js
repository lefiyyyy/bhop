// Endless mode: procedurally streams course chunks ahead of the player and
// removes them behind. Difficulty ramps with distance.
import { CourseBuilder, TIER } from './mapgen.js';
import { THEME_ORDER } from './themes.js';

const CHUNK_AHEAD = 3;

export function endlessData(seed) {
  const theme = THEME_ORDER[seed % THEME_ORDER.length];
  const b = new CourseBuilder({ id: 'endless', seed, tier: 1, theme, blockStyle: 'floating', coinEvery: 1 });
  b.start();
  const data = {
    id: 'endless', name: 'Endless', theme, endless: true,
    blocks: b.blocks.slice(), ramps: [], checkpoints: b.checkpoints, coins: [], cores: [], boosters: [], pads: [], tips: [],
    path: b.path.slice(), zones: { start: b.zones.start, end: null }, spawn: b.spawn,
    failY: -420, killBelow: [-9999], bounds: { min: [-6000, -400, -6000], max: [6000, 400, 6000] }, length: 0, gravity: 1,
    medals: null, def: { seed },
  };
  return { data, builder: b };
}

export class EndlessRun {
  constructor(level, builder) {
    this.level = level;
    this.b = builder;
    this.chunks = [];
    this.chunkIndex = 0;
    this.pathLen = [0];
    this.bestIndex = 0;
    this.distance = 0; // in units
    this.boosters = [];
    this.pads = [];
    this._blockStart = builder.blocks.length;
    for (const blk of builder.blocks) blk.data = { pathIndex: 0 };
    for (let i = 0; i < CHUNK_AHEAD; i++) this.generateChunk();
  }

  generateChunk() {
    const b = this.b;
    const tierN = Math.min(4, 1 + Math.floor(this.chunkIndex / 3));
    b.tier = TIER[tierN];
    const blockFrom = b.blocks.length, coinFrom = b.coins.length, pathFrom = b.path.length;
    const boosterFrom = b.boosters.length, padFrom = b.pads.length;
    const r = b.rng;
    const top = b.last.top;
    const segs = [
      () => b.hops({ n: 6, gap: [80 + tierN * 25, 130 + tierN * 30], size: [130 - tierN * 10, 160 - tierN * 12], dy: top > 200 ? [-40, 0] : top < -200 ? [0, 30] : [-24, 24] }),
      () => b.curve({ n: 6, total: Math.PI * r.float(0.3, 0.6), gap: [80 + tierN * 20, 120 + tierN * 30], size: [120 - tierN * 8, 150 - tierN * 10] }),
      () => b.zigzag({ n: 6, angle: r.float(0.35, 0.65), gap: [80 + tierN * 20, 120 + tierN * 25], size: [116 - tierN * 8, 140 - tierN * 10] }),
      () => tierN >= 2 ? b.fragile({ n: 5, gap: [80 + tierN * 20, 120 + tierN * 25] }) : b.hops({ n: 5 }),
      () => b.booster({ power: 600 + tierN * 60, gap: [280 + tierN * 30, 340 + tierN * 40] }),
      () => top < 150 ? b.pad({ power: 720, rise: [150, 200] }) : b.drop({ n: 5, gap: [100 + tierN * 20, 150 + tierN * 25] }),
      () => tierN >= 3 ? b.pillars({ n: 6, gap: [100 + tierN * 20, 150 + tierN * 20] }) : b.stairs({ n: 4 }),
    ];
    // keep the course from drifting away from the centre heading too much
    if (Math.abs(b.heading) > Math.PI * 0.6) b.heading *= 0.5;
    r.pick(segs)();
    r.pick(segs)();
    const blocks = b.blocks.slice(blockFrom);
    blocks.forEach((blk, i) => { blk.data = { pathIndex: pathFrom + i }; });
    // record cumulative path length
    for (let i = Math.max(1, this.pathLen.length); i < b.path.length; i++) {
      const p0 = b.path[i - 1], p1 = b.path[i];
      this.pathLen[i] = this.pathLen[i - 1] + Math.hypot(p1[0] - p0[0], p1[2] - p0[2]);
    }
    const coins = b.coins.slice(coinFrom);
    const handle = this.level.appendChunk(blocks, coins);
    this.boosters.push(...b.boosters.slice(boosterFrom));
    this.pads.push(...b.pads.slice(padFrom));
    this.chunks.push({ handle, lastPath: b.path.length - 1 });
    this.chunkIndex++;
  }

  // called when the player stands on a block
  onGround(brush) {
    const idx = brush && brush.data && brush.data.pathIndex;
    if (idx == null) return;
    if (idx > this.bestIndex) {
      this.bestIndex = idx;
      this.distance = this.pathLen[idx] || this.distance;
    }
    // stream ahead
    const lastChunk = this.chunks[this.chunks.length - 1];
    if (lastChunk && idx > lastChunk.lastPath - 14) this.generateChunk();
    // drop old chunks
    while (this.chunks.length > 5 && this.chunks[0].lastPath < idx - 10) {
      const c = this.chunks.shift();
      this.level.removeChunk(c.handle);
    }
  }

  get meters() { return Math.floor(this.distance / 52.5); }
  get tier() { return Math.min(4, 1 + Math.floor(Math.max(0, this.chunkIndex - CHUNK_AHEAD) / 3)); }
}
