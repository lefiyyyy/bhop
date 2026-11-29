// Progression: credits, XP/levels/ranks, daily missions, achievements, login
// streak, crates and inventory.
import { Save } from './save.js';
import { todayKey, daysBetween, RNG, hashString } from './rng.js';
import { CRATES, rollCrate, itemInfo, RARITIES } from '../view/items.js';

export const RANKS = [
  { min: 1, name: 'Rookie', color: '#9aa7b4' },
  { min: 5, name: 'Hopper', color: '#5ee37a' },
  { min: 10, name: 'Strafer', color: '#3fa9ff' },
  { min: 15, name: 'Glider', color: '#7c8cff' },
  { min: 20, name: 'Aerialist', color: '#b46bff' },
  { min: 30, name: 'Velocity', color: '#ff7ad9' },
  { min: 40, name: 'Skyrunner', color: '#ffb43a' },
  { min: 50, name: 'Stratos', color: '#ff3b5c' },
  { min: 75, name: 'Ascendant', color: '#fff36b' },
];

export function rankFor(level) {
  let r = RANKS[0];
  for (const k of RANKS) if (level >= k.min) r = k;
  return r;
}

export function xpForLevel(level) { return 350 + level * 140; }

const MISSION_POOL = [
  { id: 'jumps', text: 'Perform {n} jumps', n: [150, 300], reward: 120, ev: 'jump' },
  { id: 'finish', text: 'Finish {n} maps', n: [2, 4], reward: 180, ev: 'finish' },
  { id: 'speed', text: 'Reach {n} u/s', n: [450, 900], reward: 150, ev: 'speed', max: true },
  { id: 'coins', text: 'Collect {n} credits chips on maps', n: [25, 60], reward: 120, ev: 'coin' },
  { id: 'gold', text: 'Earn {n} gold medal(s)', n: [1, 2], reward: 220, ev: 'gold' },
  { id: 'endless', text: 'Travel {n} m in Endless', n: [300, 900], reward: 200, ev: 'endless_dist', max: true },
  { id: 'streak', text: 'Chain a {n} hop streak', n: [10, 25], reward: 160, ev: 'streak', max: true },
  { id: 'tricks', text: 'Land {n} knife tricks', n: [20, 50], reward: 120, ev: 'trick' },
  { id: 'core', text: 'Find {n} hidden core(s)', n: [1, 3], reward: 200, ev: 'core' },
  { id: 'surf', text: 'Finish {n} surf map(s)', n: [1, 2], reward: 220, ev: 'surf_finish' },
  { id: 'crate', text: 'Open {n} crate(s)', n: [1, 2], reward: 100, ev: 'crate' },
  { id: 'daily', text: 'Complete the Daily Run', n: [1, 1], reward: 200, ev: 'daily' },
];

export const ACHIEVEMENTS = [
  { id: 'first_finish', name: 'Lift Off', desc: 'Finish your first map', reward: 150, check: (s) => s.stats.finishes >= 1 },
  { id: 'finish_10', name: 'Frequent Flyer', desc: 'Finish 10 maps', reward: 400, check: (s) => s.stats.finishes >= 10 },
  { id: 'finish_50', name: 'Course Crusher', desc: 'Finish 50 maps', reward: 1200, check: (s) => s.stats.finishes >= 50 },
  { id: 'speed_500', name: 'Sonic Hop', desc: 'Reach 500 u/s', reward: 150, check: (s) => s.stats.maxSpeed >= 500 },
  { id: 'speed_800', name: 'Afterburner', desc: 'Reach 800 u/s', reward: 300, check: (s) => s.stats.maxSpeed >= 800 },
  { id: 'speed_1200', name: 'Escape Velocity', desc: 'Reach 1200 u/s', reward: 600, check: (s) => s.stats.maxSpeed >= 1200 },
  { id: 'speed_2000', name: 'Lightspeed', desc: 'Reach 2000 u/s', reward: 1500, check: (s) => s.stats.maxSpeed >= 2000 },
  { id: 'jumps_1k', name: 'Bouncy', desc: '1,000 jumps', reward: 200, check: (s) => s.stats.jumps >= 1000 },
  { id: 'jumps_10k', name: 'Spring Loaded', desc: '10,000 jumps', reward: 800, check: (s) => s.stats.jumps >= 10000 },
  { id: 'jumps_50k', name: 'Anti-Gravity', desc: '50,000 jumps', reward: 2500, check: (s) => s.stats.jumps >= 50000 },
  { id: 'cores_5', name: 'Scavenger', desc: 'Find 5 hidden cores', reward: 300, check: (s) => s.stats.coresFound >= 5 },
  { id: 'cores_25', name: 'Core Hunter', desc: 'Find 25 hidden cores', reward: 900, check: (s) => s.stats.coresFound >= 25 },
  { id: 'cores_all', name: 'Completionist', desc: 'Find all 48 campaign cores', reward: 4000, check: (s) => s.stats.coresFound >= 48 },
  { id: 'crate_1', name: 'Unboxed', desc: 'Open a crate', reward: 100, check: (s) => s.stats.cratesOpened >= 1 },
  { id: 'crate_25', name: 'Collector', desc: 'Open 25 crates', reward: 1000, check: (s) => s.stats.cratesOpened >= 25 },
  { id: 'legendary', name: 'Golden Touch', desc: 'Own a Legendary or better item', reward: 500, check: (s) => s.inventory.some(i => (itemInfo(i.item) || {}).rarityIndex >= 4) },
  { id: 'exotic', name: 'One in a Thousand', desc: 'Own an Exotic item', reward: 3000, check: (s) => s.inventory.some(i => (itemInfo(i.item) || {}).rarityIndex >= 6) },
  { id: 'level_10', name: 'Getting Serious', desc: 'Reach level 10', reward: 500, check: (s) => s.level >= 10 },
  { id: 'level_25', name: 'Veteran Hopper', desc: 'Reach level 25', reward: 1500, check: (s) => s.level >= 25 },
  { id: 'endless_1k', name: 'Marathon', desc: 'Travel 1,000 m in a single Endless run', reward: 600, check: (s) => s.endless.best >= 1000 },
  { id: 'endless_3k', name: 'Ultramarathon', desc: 'Travel 3,000 m in a single Endless run', reward: 1500, check: (s) => s.endless.best >= 3000 },
  { id: 'author_1', name: 'Dev Time', desc: 'Beat an Author medal time', reward: 800, check: (s) => Object.values(s.maps).some(m => m.medal >= 4) },
  { id: 'gold_all_t1', name: 'Rookie Master', desc: 'Gold on every Rookie map', reward: 800, check: (s) => ['b01', 'b02', 'b03', 'b04'].every(id => (s.maps[id] || {}).medal >= 3) },
  { id: 'streak_7', name: 'Dedicated', desc: 'Log in 7 days in a row', reward: 700, check: (s) => s.streak.count >= 7 },
  { id: 'surf_all', name: 'Wave Rider', desc: 'Finish every surf map', reward: 1200, check: (s) => ['s01', 's02', 's03', 's04'].every(id => (s.maps[id] || {}).completions > 0) },
];

export const STREAK_REWARDS = [100, 150, 200, 300, 400, 500, 1200];

class EconomyManager {
  constructor() { this.listeners = new Set(); this.notify = () => {}; }

  get d() { return Save.data; }

  on(fn) { this.listeners.add(fn); }
  emit(type, payload) { this.listeners.forEach(fn => fn(type, payload)); }

  addCoins(n, reason = '') {
    if (!n) return;
    this.d.coins = Math.max(0, Math.round(this.d.coins + n));
    this.emit('coins', { n, reason, total: this.d.coins });
    Save.save();
  }

  spend(n) {
    if (this.d.coins < n) return false;
    this.d.coins -= n;
    this.emit('coins', { n: -n, total: this.d.coins });
    Save.save();
    return true;
  }

  addXP(n) {
    const d = this.d;
    d.xp += Math.round(n);
    if (!d.pass) d.pass = { xp: 0, claimed: {} };
    d.pass.xp += Math.round(n);
    let leveled = [];
    while (d.xp >= xpForLevel(d.level)) {
      d.xp -= xpForLevel(d.level);
      d.level++;
      const reward = 150 + d.level * 15;
      d.coins += reward;
      leveled.push({ level: d.level, reward });
    }
    this.emit('xp', { n, leveled });
    if (leveled.length) this.emit('levelup', leveled[leveled.length - 1]);
    Save.save();
    this.checkAchievements();
    return leveled;
  }

  // ---------------- missions ----------------
  ensureMissions() {
    const day = todayKey();
    const m = this.d.missions;
    if (m.day === day && m.list.length) return m;
    const rng = new RNG(hashString(day + ':' + (this.d.created || 0)));
    const pool = MISSION_POOL.slice();
    const list = [];
    while (list.length < 3 && pool.length) {
      const i = rng.int(0, pool.length - 1);
      const def = pool.splice(i, 1)[0];
      let n = rng.int(def.n[0], def.n[1]);
      if (n > 50) n = Math.round(n / 10) * 10;
      list.push({ id: def.id, text: def.text.replace('{n}', n.toLocaleString('en-US')), target: n, progress: 0, reward: def.reward, ev: def.ev, max: !!def.max, claimed: false });
    }
    this.d.missions = { day, list, rerolled: false };
    Save.save();
    return this.d.missions;
  }

  track(ev, value = 1) {
    const m = this.ensureMissions();
    let changed = false;
    for (const mis of m.list) {
      if (mis.ev !== ev || mis.claimed) continue;
      const before = mis.progress;
      if (mis.max) mis.progress = Math.max(mis.progress, Math.floor(value));
      else mis.progress = Math.min(mis.target, mis.progress + value);
      if (mis.progress >= mis.target && before < mis.target) {
        mis.progress = mis.target;
        this.emit('mission_complete', mis);
      }
      if (mis.progress !== before) changed = true;
    }
    if (changed) Save.save();
  }

  claimMission(i) {
    const mis = this.d.missions.list[i];
    if (!mis || mis.claimed || mis.progress < mis.target) return false;
    mis.claimed = true;
    this.addCoins(mis.reward, 'mission');
    this.addXP(150);
    return true;
  }

  // ---------------- daily login ----------------
  checkLoginStreak() {
    const today = todayKey();
    const s = this.d.streak;
    if (s.last === today) return null;
    if (s.last && daysBetween(s.last, today) === 1) s.count = s.count + 1;
    else s.count = 1;
    s.last = today;
    Save.save();
    this.checkAchievements();
    return { day: ((s.count - 1) % 7) + 1, count: s.count };
  }

  canClaimStreak() { return this.d.streak.claimedDay !== todayKey(); }

  claimStreak() {
    if (!this.canClaimStreak()) return 0;
    const day = ((this.d.streak.count - 1) % 7);
    const reward = STREAK_REWARDS[day];
    this.d.streak.claimedDay = todayKey();
    this.addCoins(reward, 'streak');
    return reward;
  }

  // ---------------- achievements ----------------
  checkAchievements() {
    const d = this.d;
    for (const a of ACHIEVEMENTS) {
      if (d.achievements[a.id]) continue;
      if (a.check(d)) {
        d.achievements[a.id] = Date.now();
        d.coins += a.reward;
        this.emit('achievement', a);
      }
    }
    Save.save();
  }

  // ---------------- crates & inventory ----------------
  freeCrateReady() { return Date.now() >= (this.d.freeCrateAt || 0); }
  freeCrateRemaining() { return Math.max(0, (this.d.freeCrateAt || 0) - Date.now()); }

  openCrate(crateId) {
    const crate = CRATES.find(c => c.id === crateId);
    if (!crate) return null;
    if (crate.free) {
      if (!this.freeCrateReady()) return null;
      this.d.freeCrateAt = Date.now() + crate.cooldownH * 3600 * 1000;
    } else if (!this.spend(crate.price)) {
      return null;
    }
    const item = rollCrate(crate);
    const entry = this.addItem(item);
    this.d.stats.cratesOpened++;
    this.track('crate');
    Save.save(true);
    this.checkAchievements();
    return { crate, item, entry };
  }

  addItem(item) {
    const entry = { uid: Save.newUid(), item, jumps: 0, isNew: true, t: Date.now() };
    this.d.inventory.push(entry);
    Save.save();
    return entry;
  }

  equip(uid) {
    const e = this.d.inventory.find(i => i.uid === uid);
    if (!e) return false;
    const info = itemInfo(e.item);
    this.d.equipped[info.slot] = uid;
    e.isNew = false;
    Save.save();
    this.emit('equip', { slot: info.slot, entry: e });
    return true;
  }

  scrap(uid) {
    const d = this.d;
    if (d.equipped.knife === uid || d.equipped.gloves === uid) return 0;
    const idx = d.inventory.findIndex(i => i.uid === uid);
    if (idx < 0) return 0;
    const info = itemInfo(d.inventory[idx].item);
    if (d.inventory.length <= 2) return 0;
    d.inventory.splice(idx, 1);
    const value = info ? info.rarity.scrap : 10;
    this.addCoins(value, 'scrap');
    return value;
  }

  equippedItem(slot) {
    const uid = this.d.equipped[slot];
    let e = this.d.inventory.find(i => i.uid === uid);
    if (!e) e = this.d.inventory.find(i => (itemInfo(i.item) || {}).slot === slot);
    return e;
  }

  rarityOf(item) { const i = itemInfo(item); return i ? i.rarity : RARITIES[0]; }
}

export const Economy = new EconomyManager();
