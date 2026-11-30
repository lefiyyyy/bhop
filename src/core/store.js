// Store economy: keys, daily deals, direct skin purchases, bundles, timed
// chest slots and the Hop Pass reward track. In-game currency only.
import { Save } from './save.js';
import { Economy } from './economy.js';
import { todayKey, RNG, hashString } from './rng.js';

export const ROTATION_MS = 4 * 3600 * 1000;
import { SKINS, SHOP_PRICE, RARITIES, RARITY_INDEX, allItems, itemInfo, CRATES, rollCrate, KNIFE_TYPES } from '../view/items.js';

const MIN = 60 * 1000;

export const CHEST_TYPES = {
  bronze: { name: 'Bronze Chest', color: '#d08a4e', time: 5 * MIN, credits: [90, 170], keys: [0, 1], crate: 0, skin: 0.03 },
  silver: { name: 'Silver Chest', color: '#cfd8e4', time: 20 * MIN, credits: [220, 380], keys: [1, 2], crate: 0.15, skin: 0.08 },
  gold: { name: 'Gold Chest', color: '#ffcc33', time: 60 * MIN, credits: [450, 750], keys: [2, 3], crate: 0.6, skin: 0.18 },
  diamond: { name: 'Diamond Chest', color: '#7df9ff', time: 3 * 60 * MIN, credits: [900, 1500], keys: [4, 6], crate: 1, skin: 0.5 },
};

export const BUNDLES = [
  { id: 'starter', name: 'Starter Pack', once: true, price: 1200, value: 3600, color: '#3dff8b', tag: 'ONE TIME', contents: { keys: 5, tokens: { velocity: 2 }, skinMin: 'epic' }, desc: 'Epic knife skin, 2 Velocity crates and 5 keys.' },
  { id: 'keys5', name: 'Key Ring', price: 1100, value: 1250, color: '#ffcc33', contents: { keys: 5 }, desc: '5 keys for crates, chests and skips.' },
  { id: 'keys15', name: 'Key Vault', price: 2900, value: 3750, color: '#ffcc33', tag: 'BEST VALUE', contents: { keys: 15 }, desc: '15 keys at a big discount.' },
  { id: 'velocity3', name: 'Velocity Triple', price: 2300, value: 2700, color: '#38bdf8', contents: { tokens: { velocity: 3 } }, desc: '3 Velocity crates.' },
  { id: 'apex3', name: 'Apex Stack', price: 7000, value: 8400, color: '#fb923c', tag: 'HOT', contents: { tokens: { apex: 3 } }, desc: '3 Apex crates: no commons, boosted Exotic odds.' },
  { id: 'glove2', name: 'Grip Duo', price: 2000, value: 2400, color: '#f472b6', contents: { tokens: { glove: 2 } }, desc: '2 Grip crates for new gloves.' },
];

export const CRATE_KEY_COST = { velocity: 2, glove: 2, apex: 5 };

export const SIGNATURE = ['solar_flare', 'neon_ronin', 'celestial', 'sakura_storm', 'abyssal', 'hellfire', 'cryo_shard', 'thunderhead', 'pixel_riot', 'liquid_chrome', 'gilded_ghost', 'toxic_rush'];

function d() { return Save.data; }

function ensure() {
  const s = d();
  if (s.keys == null) s.keys = 3;
  if (!s.shop) s.shop = { day: '', deals: [], featured: null, bought: {}, refreshes: 0 };
  if (!s.tokens) s.tokens = {};
  if (!s.chests) s.chests = [null, null, null, null];
  if (!s.pass) s.pass = { xp: 0, claimed: {} };
  return s;
}

export const Store = {
  ensure,

  get keys() { return ensure().keys; },
  addKeys(n) { ensure().keys += n; Economy.emit('coins', {}); Save.save(); },
  spendKeys(n) { const s = ensure(); if (s.keys < n) return false; s.keys -= n; Economy.emit('coins', {}); Save.save(); return true; },

  priceOf(item) { const i = itemInfo(item); return i ? SHOP_PRICE[i.rarity.id] : 0; },
  owns(item) { return d().inventory.some(e => e.item === item); },

  // ---- daily deals -------------------------------------------------------
  // the shop rotates every 4 hours
  rotationKey() { return 'r' + Math.floor(Date.now() / ROTATION_MS); },
  msToRotation() { return ROTATION_MS - (Date.now() % ROTATION_MS); },

  deals() {
    const s = ensure();
    const key = this.rotationKey();
    if (s.shop.day !== key || !s.shop.deals.length || !s.shop.stock) { s.shop.refreshes = 0; this.rollDeals(key, 0); }
    return s.shop;
  },

  rollDeals(day = this.rotationKey(), salt = 0) {
    const s = ensure();
    const rng = new RNG(hashString(`deals:${day}:${s.created}:${salt}`));
    const pool = allItems();
    const pick = (minR, maxR) => {
      for (let t = 0; t < 200; t++) {
        const it = rng.pick(pool);
        const ri = itemInfo(it).rarityIndex;
        if (ri >= minR && ri <= maxR && !this.owns(it)) return it;
      }
      return rng.pick(pool);
    };
    const mk = (item, off) => {
      const base = this.priceOf(item);
      return { item, base, price: Math.round(base * (1 - off) / 10) * 10, off: Math.round(off * 100), bought: false };
    };
    // deal of the day: a signature finish at a big discount
    const sigSkin = SIGNATURE[rng.int(0, SIGNATURE.length - 1)];
    const sigItem = `${rng.pick(KNIFE_TYPES)}:${sigSkin}`;
    s.shop.featured = mk(sigItem, rng.float(0.35, 0.5));
    s.shop.deals = [mk(pick(2, 3), rng.float(0.2, 0.35)), mk(pick(3, 4), rng.float(0.25, 0.4)), mk(pick(4, 5), rng.float(0.3, 0.45)), mk(pick(1, 3), rng.float(0.2, 0.3))];
    // the item shop: a small hand of items at full price, rotating with the deals
    const skinOf = (it) => it.split(':')[1];
    const taken = new Set([sigItem, ...s.shop.deals.map(x => x.item)].map(skinOf));
    s.shop.stock = [];
    for (const [a, b] of [[2, 2], [2, 3], [3, 3], [3, 4], [4, 4], [4, 5], [5, 5], [5, 6]]) {
      let it = pick(a, b), guard = 0;
      while (taken.has(skinOf(it)) && guard++ < 40) it = pick(a, b);
      taken.add(skinOf(it));
      s.shop.stock.push(it);
    }
    s.shop.stock.sort((x, y) => itemInfo(y).rarityIndex - itemInfo(x).rarityIndex);
    s.shop.day = day;
    Save.save();
  },

  refreshDeals() {
    const s = ensure();
    const cost = 250 + s.shop.refreshes * 150;
    if (!Economy.spend(cost)) return false;
    s.shop.refreshes++;
    this.rollDeals(this.rotationKey(), s.shop.refreshes);
    return true;
  },
  refreshCost() { return 250 + ensure().shop.refreshes * 150; },

  buyDeal(which) {
    const s = ensure();
    const deal = which === 'featured' ? s.shop.featured : s.shop.deals[which];
    if (!deal || deal.bought) return null;
    if (!Economy.spend(deal.price)) return null;
    deal.bought = true;
    const entry = Economy.addItem(deal.item);
    Save.save(true);
    Economy.checkAchievements();
    return entry;
  },

  buySkin(item) {
    const price = this.priceOf(item);
    if (!Economy.spend(price)) return null;
    const entry = Economy.addItem(item);
    Save.save(true);
    Economy.checkAchievements();
    return entry;
  },

  // ---- bundles -----------------------------------------------------------
  bundleAvailable(b) { return !(b.once && ensure().shop.bought[b.id]); },

  buyBundle(id) {
    const b = BUNDLES.find(x => x.id === id);
    const s = ensure();
    if (!b || !this.bundleAvailable(b)) return null;
    if (!Economy.spend(b.price)) return null;
    s.shop.bought[b.id] = (s.shop.bought[b.id] || 0) + 1;
    const out = { keys: 0, tokens: {}, items: [] };
    if (b.contents.keys) { s.keys += b.contents.keys; out.keys = b.contents.keys; }
    for (const [k, n] of Object.entries(b.contents.tokens || {})) { s.tokens[k] = (s.tokens[k] || 0) + n; out.tokens[k] = n; }
    if (b.contents.skinMin) {
      const min = RARITY_INDEX[b.contents.skinMin];
      const pool = allItems('knife').filter(i => itemInfo(i).rarityIndex >= min && itemInfo(i).rarityIndex <= min + 1);
      const item = pool[Math.floor(Math.random() * pool.length)];
      out.items.push(Economy.addItem(item));
    }
    Save.save(true);
    Economy.emit('coins', {});
    return out;
  },

  // ---- crates with keys / tokens ----------------------------------------
  openCrateWith(crateId, method) {
    const s = ensure();
    const crate = CRATES.find(c => c.id === crateId);
    if (!crate) return null;
    if (method === 'token') {
      if (!s.tokens[crateId]) return null;
      s.tokens[crateId]--;
    } else if (method === 'keys') {
      if (!this.spendKeys(CRATE_KEY_COST[crateId] || 99)) return null;
    } else return Economy.openCrate(crateId);
    const item = rollCrate(crate);
    const entry = Economy.addItem(item);
    s.stats.cratesOpened++;
    Economy.track('crate');
    Save.save(true);
    Economy.checkAchievements();
    return { crate, item, entry };
  },

  // ---- chests ------------------------------------------------------------
  chests() {
    const s = ensure();
    const now = Date.now();
    for (const c of s.chests) if (c && c.state === 'unlocking' && now >= c.unlockAt) c.state = 'ready';
    return s.chests;
  },

  earnChest(type) {
    const s = ensure();
    const i = s.chests.findIndex(c => !c);
    if (i < 0) return -1;
    s.chests[i] = { type, state: 'locked', unlockAt: 0, t: Date.now() };
    // auto-start if nothing is unlocking
    if (!s.chests.some(c => c && c.state === 'unlocking')) this.startUnlock(i);
    Save.save();
    return i;
  },

  startUnlock(i) {
    const s = ensure();
    const c = s.chests[i];
    if (!c || c.state !== 'locked') return false;
    if (s.chests.some(x => x && x.state === 'unlocking')) return false;
    c.state = 'unlocking';
    c.unlockAt = Date.now() + CHEST_TYPES[c.type].time;
    Save.save();
    return true;
  },

  skipCost(i) {
    const c = ensure().chests[i];
    if (!c) return 0;
    const rem = c.state === 'unlocking' ? c.unlockAt - Date.now() : CHEST_TYPES[c.type].time;
    return Math.max(1, Math.ceil(rem / (15 * MIN)));
  },

  openChest(i, skip = false) {
    const s = ensure();
    this.chests();
    const c = s.chests[i];
    if (!c) return null;
    if (c.state !== 'ready') {
      if (!skip || !this.spendKeys(this.skipCost(i))) return null;
    }
    const T = CHEST_TYPES[c.type];
    const rng = Math.random;
    const out = { type: c.type, credits: Math.round(T.credits[0] + rng() * (T.credits[1] - T.credits[0])), keys: T.keys[0] + Math.floor(rng() * (T.keys[1] - T.keys[0] + 1)), tokens: {}, items: [] };
    if (rng() < T.crate) { const k = c.type === 'diamond' ? 'apex' : 'velocity'; s.tokens[k] = (s.tokens[k] || 0) + 1; out.tokens[k] = 1; }
    if (rng() < T.skin) {
      const crate = CRATES.find(x => x.id === (c.type === 'diamond' ? 'apex' : 'velocity'));
      out.items.push(Economy.addItem(rollCrate(crate)));
    }
    s.keys += out.keys;
    s.chests[i] = null;
    // start the next locked chest automatically
    const next = s.chests.findIndex(x => x && x.state === 'locked');
    if (next >= 0) this.startUnlock(next);
    Economy.addCoins(out.credits, 'chest');
    Save.save(true);
    return out;
  },

  // ---- hop pass ------------------------------------------------------------
  PASS_TIERS: 40,
  PASS_XP: 450,

  passReward(tier) {
    if (tier % 10 === 0) {
      const sig = SIGNATURE[(tier / 10 - 1) % SIGNATURE.length];
      const knife = KNIFE_TYPES[(tier / 10 + 1) % KNIFE_TYPES.length];
      return { kind: 'item', item: `${knife}:${sig}`, label: SKINS[sig].name };
    }
    if (tier % 5 === 0) return { kind: 'token', crate: tier % 15 === 0 ? 'apex' : 'velocity', n: 1, label: tier % 15 === 0 ? 'Apex Crate' : 'Velocity Crate' };
    if (tier % 3 === 0) return { kind: 'keys', n: 2 + Math.floor(tier / 12), label: `${2 + Math.floor(tier / 12)} Keys` };
    const c = 150 + tier * 20;
    return { kind: 'credits', n: c, label: `${c} Credits` };
  },

  passTier() { return Math.min(this.PASS_TIERS, Math.floor(ensure().pass.xp / this.PASS_XP)); },
  passProgress() { return (ensure().pass.xp % this.PASS_XP) / this.PASS_XP; },
  passClaimable() { const s = ensure(); let n = 0; for (let t = 1; t <= this.passTier(); t++) if (!s.pass.claimed[t]) n++; return n; },

  claimPass(tier) {
    const s = ensure();
    if (tier > this.passTier() || s.pass.claimed[tier]) return null;
    const r = this.passReward(tier);
    s.pass.claimed[tier] = true;
    if (r.kind === 'credits') Economy.addCoins(r.n, 'pass');
    else if (r.kind === 'keys') s.keys += r.n;
    else if (r.kind === 'token') s.tokens[r.crate] = (s.tokens[r.crate] || 0) + r.n;
    else if (r.kind === 'item') r.entry = Economy.addItem(r.item);
    Save.save(true);
    Economy.emit('coins', {});
    return r;
  },

  addPassXP(n) { ensure().pass.xp += Math.round(n); },

  // how many things the player can grab right now (menu badges)
  pending() {
    const s = ensure();
    const ready = this.chests().filter(c => c && c.state === 'ready').length;
    const tokens = Object.values(s.tokens).reduce((a, b) => a + b, 0);
    return { chests: ready, pass: this.passClaimable(), tokens, freeCrate: Economy.freeCrateReady() };
  },
};

void RARITIES;
