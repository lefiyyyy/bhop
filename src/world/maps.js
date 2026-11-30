// Campaign, surf, tutorial, daily and endless course definitions.
import { CourseBuilder } from './mapgen.js';
import { RoomCourse } from './rooms.js';
import { ARCH_MAPS, ARCH_TUTORIAL } from './archmaps.js';
import { STYLES } from './themes.js';
import { RNG, hashString, todayKey } from '../core/rng.js';
import { THEME_ORDER } from './themes.js';

// medal reference speeds (u/s) per tier, used to derive target times
const REF_SPEED = { 0: 240, 1: 300, 2: 360, 3: 340, 4: 330, surf: 900 };

export const TIERS = [
  { id: 1, name: 'ROOKIE', color: '#4ade80', unlockStars: 0 },
  { id: 2, name: 'SKILLED', color: '#38bdf8', unlockStars: 0 },
  { id: 3, name: 'VETERAN', color: '#c084fc', unlockStars: 0 },
  { id: 4, name: 'ELITE', color: '#fb923c', unlockStars: 0 },
];

export const LEGACY_MAPS = [
  // ---------------- Tier 1 ----------------
  {
    id: 'b01', name: 'First Flight', theme: 'proto', tier: 1, seed: 101,
    build: (b) => {
      b.start();
      b.hops({ n: 6, gap: [50, 80], size: [140, 170], jitter: 0.04 });
      b.secret();
      b.hops({ n: 5, gap: [60, 90], size: [128, 150] });
      b.checkpoint();
      b.curve({ n: 6, total: Math.PI / 3, gap: [60, 90], size: [128, 150] });
      b.hops({ n: 5, gap: [70, 100], size: [120, 140] });
      b.secret();
      b.checkpoint();
      b.stairs({ n: 4, rise: [20, 32], gap: [50, 70] });
      b.hops({ n: 5, gap: [70, 110], size: [120, 140] });
      b.secret();
      b.finish();
    },
  },
  {
    id: 'b02', name: 'Sandstep', theme: 'dunes', tier: 1, seed: 202, blockStyle: 'pillars',
    build: (b) => {
      b.start();
      b.hops({ n: 6, gap: [60, 90], size: [130, 160] });
      b.curve({ n: 6, total: Math.PI / 2.5, gap: [60, 100], size: [120, 150] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 6, angle: 0.4, gap: [60, 100], size: [120, 150] });
      b.drop({ n: 4, fall: [-48, -30], gap: [80, 120] });
      b.secret();
      b.checkpoint();
      b.curve({ n: 7, total: -Math.PI / 2, gap: [70, 110], size: [116, 140] });
      b.secret();
      b.hops({ n: 4, gap: [80, 120], size: [120, 140] });
      b.finish();
    },
  },
  {
    id: 'b03', name: 'Neon Alley', theme: 'neon', tier: 1, seed: 303,
    build: (b) => {
      b.start();
      b.zigzag({ n: 8, angle: 0.45, gap: [60, 100], size: [120, 150] });
      b.secret();
      b.checkpoint();
      b.hops({ n: 6, gap: [80, 120], size: [112, 136] });
      b.booster({ power: 520, gap: [220, 280] });
      b.secret();
      b.checkpoint();
      b.curve({ n: 8, total: Math.PI / 2, gap: [70, 110], size: [112, 136] });
      b.zigzag({ n: 6, angle: 0.5, gap: [70, 110], size: [112, 136] });
      b.secret();
      b.finish();
    },
  },
  {
    id: 'b04', name: 'Frost Steps', theme: 'glacier', tier: 1, seed: 404,
    build: (b) => {
      b.start();
      b.stairs({ n: 5, rise: [24, 36], gap: [50, 80], size: [130, 150] });
      b.hops({ n: 4, gap: [70, 100], size: [120, 140] });
      b.secret();
      b.checkpoint();
      b.ice({ n: 5, gap: [70, 110], size: [140, 170] });
      b.drop({ n: 5, fall: [-50, -30], gap: [80, 120] });
      b.secret();
      b.checkpoint();
      b.curve({ n: 7, total: Math.PI / 2, gap: [70, 110], size: [116, 140] });
      b.stairs({ n: 4, rise: [24, 36], gap: [50, 80] });
      b.secret();
      b.finish();
    },
  },
  // ---------------- Tier 2 ----------------
  {
    id: 'b05', name: 'Grid Lock', theme: 'proto', tier: 2, seed: 505,
    build: (b) => {
      b.start();
      b.hops({ n: 8, gap: [90, 150], size: [104, 128] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 8, angle: 0.6, gap: [90, 140], size: [100, 120] });
      b.long({ n: 3, gap: [180, 240], size: [130, 160] });
      b.secret();
      b.checkpoint();
      b.curve({ n: 8, total: Math.PI * 0.75, gap: [90, 140], size: [100, 120] });
      b.pillars({ n: 6, gap: [80, 130], size: [64, 80] });
      b.secret();
      b.finish();
    },
  },
  {
    id: 'b06', name: 'Cloudwalk', theme: 'temple', tier: 2, seed: 606,
    build: (b) => {
      b.start();
      b.curve({ n: 8, total: Math.PI / 2, gap: [80, 130], size: [110, 136] });
      b.pad({ power: 700, rise: [170, 220] });
      b.secret();
      b.checkpoint();
      b.hops({ n: 8, gap: [100, 160], size: [100, 124], dy: [-20, 20] });
      b.pad({ power: 720, rise: [180, 230] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 8, angle: 0.55, gap: [90, 140], size: [100, 120] });
      b.curve({ n: 6, total: -Math.PI / 2, gap: [100, 150], size: [100, 120] });
      b.secret();
      b.finish();
    },
  },
  {
    id: 'b07', name: 'Reactor Seven', theme: 'toxic', tier: 2, seed: 707,
    build: (b) => {
      b.start();
      b.hops({ n: 6, gap: [90, 140], size: [110, 130] });
      b.fragile({ n: 6, gap: [80, 120], size: [110, 130] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 8, angle: 0.5, gap: [90, 140], size: [100, 120] });
      b.booster({ power: 620, gap: [300, 360] });
      b.secret();
      b.checkpoint();
      b.fragile({ n: 8, gap: [90, 140], size: [100, 124] });
      b.curve({ n: 6, total: Math.PI / 2, gap: [100, 140] });
      b.secret();
      b.finish();
    },
  },
  {
    id: 'b08', name: 'Mirage', theme: 'dunes', tier: 2, seed: 808, blockStyle: 'pillars',
    build: (b) => {
      b.start();
      b.hops({ n: 8, gap: [100, 160], size: [100, 124] });
      b.booster({ power: 650, gap: [320, 380] });
      b.secret();
      b.checkpoint();
      b.long({ n: 4, gap: [200, 260], size: [140, 170] });
      b.curve({ n: 8, total: Math.PI * 0.6, gap: [100, 150], size: [100, 120] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 8, angle: 0.6, gap: [100, 150], size: [96, 116] });
      b.booster({ power: 700, gap: [340, 400] });
      b.secret();
      b.finish();
    },
  },
  // ---------------- Tier 3 ----------------
  {
    id: 'b09', name: 'Synthline', theme: 'neon', tier: 3, seed: 909,
    build: (b) => {
      b.start();
      b.hops({ n: 10, gap: [130, 200], size: [96, 116] });
      b.secret();
      b.checkpoint();
      b.curve({ n: 10, total: Math.PI, gap: [130, 190], size: [90, 110] });
      b.booster({ power: 760, gap: [380, 450] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 10, angle: 0.7, gap: [120, 180], size: [88, 104] });
      b.pillars({ n: 8, gap: [120, 170], size: [60, 72] });
      b.secret();
      b.checkpoint();
      b.curve({ n: 8, total: -Math.PI * 0.75, gap: [140, 200], size: [90, 110] });
      b.finish();
    },
  },
  {
    id: 'b10', name: 'Magma Run', theme: 'inferno', tier: 3, seed: 1010,
    build: (b) => {
      b.start();
      b.hops({ n: 8, gap: [120, 180], size: [100, 120], dy: [-24, 24] });
      b.fragile({ n: 6, gap: [110, 160], size: [96, 116] });
      b.secret();
      b.checkpoint();
      b.pad({ power: 760, rise: [200, 260] });
      b.drop({ n: 6, fall: [-70, -40], gap: [140, 200], size: [96, 116] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 10, angle: 0.65, gap: [120, 180], size: [90, 108] });
      b.booster({ power: 760, gap: [380, 440] });
      b.secret();
      b.checkpoint();
      b.curve({ n: 10, total: Math.PI, gap: [130, 190], size: [90, 110] });
      b.finish();
    },
  },
  {
    id: 'b11', name: 'Aurora', theme: 'glacier', tier: 3, seed: 1111,
    build: (b) => {
      b.start();
      b.ice({ n: 6, gap: [120, 170], size: [120, 150] });
      b.curve({ n: 8, total: Math.PI * 0.7, gap: [130, 180], size: [96, 116] });
      b.secret();
      b.checkpoint();
      b.stairs({ n: 6, rise: [30, 44], gap: [90, 130], size: [100, 120] });
      b.long({ n: 4, gap: [240, 300], size: [130, 150] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 10, angle: 0.7, gap: [120, 170], size: [88, 104] });
      b.pillars({ n: 6, gap: [130, 170], size: [60, 72] });
      b.secret();
      b.checkpoint();
      b.drop({ n: 6, fall: [-60, -40], gap: [160, 210] });
      b.finish();
    },
  },
  {
    id: 'b12', name: 'Low Orbit', theme: 'orbit', tier: 3, seed: 1212, gravity: 0.6,
    build: (b) => {
      b.start();
      b.hops({ n: 8, gap: [200, 280], size: [110, 130], dy: [-30, 40] });
      b.secret();
      b.checkpoint();
      b.pad({ power: 620, rise: [260, 340], gap: [260, 340] });
      b.curve({ n: 8, total: Math.PI, gap: [220, 300], size: [100, 120] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 8, angle: 0.7, gap: [220, 300], size: [96, 112] });
      b.booster({ power: 820, gap: [500, 600] });
      b.secret();
      b.checkpoint();
      b.pillars({ n: 8, gap: [200, 280], size: [64, 76] });
      b.finish();
    },
  },
  // ---------------- Tier 4 ----------------
  {
    id: 'b13', name: 'Hellgate', theme: 'inferno', tier: 4, seed: 1313,
    build: (b) => {
      b.start();
      b.hops({ n: 10, gap: [160, 240], size: [88, 104], dy: [-20, 30] });
      b.secret();
      b.checkpoint();
      b.fragile({ n: 8, gap: [150, 220], size: [88, 104] });
      b.booster({ power: 900, gap: [460, 540] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 12, angle: 0.8, gap: [140, 200], size: [80, 96] });
      b.pad({ power: 800, rise: [240, 300] });
      b.secret();
      b.checkpoint();
      b.curve({ n: 12, total: Math.PI * 1.25, gap: [160, 230], size: [80, 96] });
      b.pillars({ n: 8, gap: [160, 220], size: [68, 80] });
      b.finish();
    },
  },
  {
    id: 'b14', name: 'Contamination', theme: 'toxic', tier: 4, seed: 1414,
    build: (b) => {
      b.start();
      b.zigzag({ n: 12, angle: 0.75, gap: [150, 220], size: [84, 100] });
      b.secret();
      b.checkpoint();
      b.fragile({ n: 10, gap: [160, 220], size: [84, 100] });
      b.secret();
      b.checkpoint();
      b.long({ n: 5, gap: [300, 380], size: [110, 130] });
      b.curve({ n: 10, total: -Math.PI, gap: [160, 230], size: [80, 96] });
      b.secret();
      b.checkpoint();
      b.pillars({ n: 10, gap: [170, 230], size: [68, 80] });
      b.booster({ power: 950, gap: [480, 560] });
      b.finish();
    },
  },
  {
    id: 'b15', name: 'Olympus', theme: 'temple', tier: 4, seed: 1515,
    build: (b) => {
      b.start();
      b.stairs({ n: 8, rise: [32, 44], gap: [120, 170], size: [92, 108] });
      b.pad({ power: 820, rise: [260, 320] });
      b.secret();
      b.checkpoint();
      b.curve({ n: 12, total: Math.PI * 1.5, gap: [170, 240], size: [80, 96] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 12, angle: 0.85, gap: [150, 220], size: [80, 92] });
      b.long({ n: 4, gap: [320, 400], size: [110, 130] });
      b.secret();
      b.checkpoint();
      b.drop({ n: 8, fall: [-70, -40], gap: [200, 260], size: [80, 96] });
      b.finish();
    },
  },
  {
    id: 'b16', name: 'Event Horizon', theme: 'orbit', tier: 4, seed: 1616, gravity: 0.6,
    build: (b) => {
      b.start();
      b.hops({ n: 10, gap: [260, 360], size: [92, 108], dy: [-40, 50] });
      b.secret();
      b.checkpoint();
      b.zigzag({ n: 12, angle: 0.85, gap: [260, 340], size: [84, 100] });
      b.booster({ power: 1000, gap: [620, 720] });
      b.secret();
      b.checkpoint();
      b.pad({ power: 680, rise: [320, 400], gap: [300, 400] });
      b.curve({ n: 12, total: Math.PI * 1.5, gap: [260, 340], size: [84, 100] });
      b.secret();
      b.checkpoint();
      b.pillars({ n: 10, gap: [260, 330], size: [72, 84] });
      b.finish();
    },
  },
];

export const SURF_MAPS = [
  {
    id: 's01', name: 'Glide', theme: 'w_toys', tier: 'surf', seed: 2101, surf: true, goldTime: 33,
    build: (b) => {
      b.start();
      b.surf({ ramps: 3, length: [1300, 1700], drop: [120, 180], flipChance: 0 });
      b.surfCheckpoint();
      b.surf({ ramps: 3, length: [1400, 1800], drop: [140, 200], flipChance: 0.3 });
      b.surfCheckpoint();
      b.surf({ ramps: 4, length: [1400, 1900], drop: [150, 210], flipChance: 0.4 });
      b.surfFinish();
    },
  },
  {
    id: 's02', name: 'Petal Wave', theme: 'w_sakura', tier: 'surf', seed: 2202, surf: true, goldTime: 37.5,
    build: (b) => {
      b.start();
      b.surf({ ramps: 4, length: [1500, 2100], drop: [150, 230], flipChance: 0.4, slope: 0.14 });
      b.surfCheckpoint();
      b.surf({ ramps: 4, length: [1600, 2200], drop: [160, 240], flipChance: 0.5, slope: 0.14 });
      b.surfCheckpoint();
      b.surf({ ramps: 5, length: [1500, 2200], drop: [170, 250], flipChance: 0.5, slope: 0.15 });
      b.surfFinish();
    },
  },
  {
    id: 's03', name: 'Icefall', theme: 'w_frost', tier: 'surf', seed: 2303, surf: true, goldTime: 38,
    build: (b) => {
      b.start();
      b.surf({ ramps: 4, length: [1600, 2300], drop: [170, 250], flipChance: 0.5, halfBase: 256, height: 380 });
      b.surfCheckpoint();
      b.surf({ ramps: 5, length: [1600, 2300], drop: [180, 260], flipChance: 0.55, halfBase: 256, height: 380 });
      b.surfCheckpoint();
      b.surf({ ramps: 5, length: [1700, 2400], drop: [180, 270], flipChance: 0.6, halfBase: 240, height: 360, slope: 0.15 });
      b.surfFinish();
    },
  },
  {
    id: 's04', name: 'Molten Slide', theme: 'w_volcano', tier: 'surf', seed: 2404, surf: true, goldTime: 29,
    build: (b) => {
      b.start();
      b.surf({ ramps: 5, length: [1700, 2500], drop: [180, 280], flipChance: 0.6, halfBase: 240, height: 360, slope: 0.15 });
      b.surfCheckpoint();
      b.surf({ ramps: 5, length: [1800, 2600], drop: [200, 300], flipChance: 0.6, halfBase: 224, height: 340, slope: 0.16 });
      b.surfCheckpoint();
      b.surf({ ramps: 6, length: [1800, 2600], drop: [200, 300], flipChance: 0.65, halfBase: 224, height: 340, slope: 0.17 });
      b.surfFinish();
    },
  },
];

export const LEGACY_TUTORIAL = {
  id: 'tutorial', name: 'Training Ground', theme: 'proto', tier: 0, seed: 7, tutorial: true,
  build: (b) => {
    b.start();
    b.tip('MOVE with {W}{A}{S}{D} and look with the MOUSE', { keys: ['KeyW', 'KeyA', 'KeyS', 'KeyD'] });
    b.hops({ n: 3, gap: [40, 50], size: [180, 200], jitter: 0 });
    b.tip('Press {SPACE} to JUMP across the gaps', { keys: ['Space'] });
    b.hops({ n: 4, gap: [60, 70], size: [170, 190], jitter: 0 });
    b.checkpoint({ gap: 60 });
    b.tip('HOLD {SPACE} to BUNNY HOP. Never touch the ground and keep your speed!', { keys: ['Space'] });
    b.hops({ n: 8, gap: [60, 80], size: [150, 170], jitter: 0.02 });
    b.checkpoint({ gap: 70 });
    b.tip('AIR STRAFE: hold {A} and move the mouse LEFT in the air to turn', { keys: ['KeyA'] });
    b.curve({ n: 6, total: Math.PI / 2, dir: 1, gap: [60, 80], size: [150, 170] });
    b.tip('Now hold {D} and move the mouse RIGHT', { keys: ['KeyD'] });
    b.curve({ n: 6, total: -Math.PI / 2, dir: -1, gap: [60, 80], size: [150, 170] });
    b.checkpoint({ gap: 70 });
    b.tip('GAIN SPEED: release {W} in the air. Alternate {A}+mouse left and {D}+mouse right each jump', { keys: ['KeyA', 'KeyD'] });
    b.zigzag({ n: 8, angle: 0.35, gap: [70, 100], size: [150, 170] });
    b.tip('Grab the glowing CORES hidden off the path for bonus credits', {});
    b.secret();
    b.hops({ n: 4, gap: [80, 110], size: [140, 160] });
    b.finish();
  },
};

export const MAPS = ARCH_MAPS.map(m => ({ ...m, theme: STYLES[m.style].base }));
export const TUTORIAL = { ...ARCH_TUTORIAL, theme: STYLES[ARCH_TUTORIAL.style].base };

export function allCampaign() { return MAPS; }

function medalTimes(len, tier, extra = 0) {
  const ref = REF_SPEED[tier] || 400;
  const gold = len / ref + 1.2 + extra;
  return {
    author: gold * 0.84,
    gold,
    silver: gold * 1.3,
    bronze: gold * 1.75,
  };
}

const builtCache = new Map();

export function buildCourse(def) {
  if (builtCache.has(def.id) && !def.dynamic) return builtCache.get(def.id);
  let data;
  if (def.style) {
    const c = new RoomCourse({ ...def, liquid: def.liquid || STYLES[def.style].liquid });
    def.build(c);
    data = c.build();
    data.style = def.style;
  } else {
    const b = new CourseBuilder(def);
    def.build(b);
    data = b.build();
  }
  data.def = def;
  data.id = def.id;
  data.name = def.name;
  data.theme = def.style ? STYLES[def.style].base : def.theme;
  data.gravity = def.gravity || 1;
  data.surf = !!def.surf;
  const tier = def.surf ? 'surf' : def.tier;
  const m = medalTimes(data.length, tier, data.checkpoints.length * 0.3);
  if (def.goldTime) {
    m.gold = def.goldTime; m.author = def.goldTime * 0.84; m.silver = def.goldTime * 1.3; m.bronze = def.goldTime * 1.75;
  }
  data.medals = {
    author: Math.round(m.author * 1000),
    gold: Math.round(m.gold * 1000),
    silver: Math.round(m.silver * 1000),
    bronze: Math.round(m.bronze * 1000),
  };
  if (!def.dynamic) builtCache.set(def.id, data);
  return data;
}

export function findMap(id) {
  if (id === 'tutorial') return TUTORIAL;
  if (id && id.startsWith('daily')) return dailyDef();
  return MAPS.find(m => m.id === id) || SURF_MAPS.find(m => m.id === id) || null;
}

// Daily challenge: a fresh seeded course every day.
export function dailyDef(day = todayKey()) {
  const seed = hashString('daily:' + day);
  const styles = Object.keys(STYLES).filter(k => STYLES[k].outdoor);
  const style = styles[seed % styles.length];
  return {
    id: 'daily-' + day, name: 'Daily Run', style, theme: STYLES[style].base, tier: 3, seed, dynamic: true, daily: true,
    gravity: style === 'station' ? 0.7 : 1,
    build: (c) => {
      const rng = new RNG(seed + 1); // fresh every build so the course is deterministic
      const pool = [
        (s) => s.zig(8, { D: [205, 240], size: 100, amp: rng.int(70, 110) }),
        (s) => s.wave(9, { D: 235, size: 96, amp: rng.int(140, 210), period: rng.int(5, 8) }),
        (s) => s.diag(6, { D: 235, size: 96, from: -180, to: 180 }),
        (s) => s.sinkers(6, { D: [215, 240], size: 100 }),
        (s) => s.boost({ power: 700, gapD: 460 }),
        (s) => s.pairs(5, { D: 235, size: 96, gapX: 300 }),
        (s) => s.stairs(4, { D: 210, size: 108, rise: 28, amp: 60 }),
        (s) => s.line(5, { D: [215, 245], size: 100 }),
      ];
      c.start();
      for (let i = 0; i < 4; i++) {
        c.stage({ W: 700, roof: STYLES[style].roof }, s => { rng.pick(pool)(s); rng.pick(pool)(s); if (i % 2 === 0) s.secret({ side: rng.sign() }); });
        if (i === 1) c.turn(rng.chance(0.5) ? 'left' : 'right', { roof: STYLES[style].roof });
      }
      c.finish({ roof: STYLES[style].roof });
    },
  };
}
