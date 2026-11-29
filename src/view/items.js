// Item catalog: knives, gloves, skins, rarities and crates (all original designs).

export const RARITIES = [
  { id: 'common', name: 'Common', color: '#b0bec5', weight: 45, scrap: 15 },
  { id: 'uncommon', name: 'Uncommon', color: '#5ee37a', weight: 27, scrap: 40 },
  { id: 'rare', name: 'Rare', color: '#3fa9ff', weight: 15, scrap: 100 },
  { id: 'epic', name: 'Epic', color: '#b46bff', weight: 8, scrap: 260 },
  { id: 'legendary', name: 'Legendary', color: '#ffb43a', weight: 3.6, scrap: 700 },
  { id: 'mythic', name: 'Mythic', color: '#ff3b5c', weight: 1.2, scrap: 1800 },
  { id: 'exotic', name: 'Exotic', color: '#fff36b', weight: 0.2, scrap: 5000, rainbow: true },
];

export const RARITY_INDEX = Object.fromEntries(RARITIES.map((r, i) => [r.id, i]));

export const WEAPONS = {
  tactical: { name: 'Tactical Knife', slot: 'knife', desc: 'Reliable clip-point blade. Smooth twirls.' },
  talon: { name: 'Talon', slot: 'knife', desc: 'Curved claw blade with a finger ring. Ring spins.' },
  balisong: { name: 'Balisong', slot: 'knife', desc: 'Twin-handle flipper. Insane aerial flips.' },
  bayonet: { name: 'Trench Bayonet', slot: 'knife', desc: 'Long military blade with crossguard.' },
  kukri: { name: 'Kukri', slot: 'knife', desc: 'Forward-curved chopper. Heavy rolls.' },
  cleaver: { name: 'Cleaver', slot: 'knife', desc: 'Brutal square blade. Big flips.' },
  kunai: { name: 'Kunai', slot: 'knife', desc: 'Throwing blade with ring pommel. Toss tricks.' },
  gloves: { name: 'Gloves', slot: 'gloves', desc: 'Tactical gloves.' },
};

export const KNIFE_TYPES = ['tactical', 'talon', 'balisong', 'bayonet', 'kukri', 'cleaver', 'kunai'];

// Skin definitions. `p` = pattern generator id, colors etc. `anim` = animated skin.
export const SKINS = {
  factory:      { name: 'Factory', rarity: 'common', p: 'steel', c: ['#aab1b8', '#5d656d'], metal: 1, rough: 0.32 },
  forest_camo:  { name: 'Woodland', rarity: 'common', p: 'camo', c: ['#3e4a2c', '#5f6b3a', '#2a2f1e', '#8a8a5a'], metal: 0.2, rough: 0.7 },
  urban_camo:   { name: 'Concrete Jungle', rarity: 'common', p: 'camo', c: ['#6a6e73', '#9aa0a6', '#3d4044', '#c4c8cc'], metal: 0.2, rough: 0.65 },
  desert_camo:  { name: 'Dune Patrol', rarity: 'common', p: 'camo', c: ['#c2a36b', '#a07c48', '#e0c895', '#7a5a34'], metal: 0.2, rough: 0.7 },
  blackout:     { name: 'Blackout', rarity: 'common', p: 'solid', c: ['#1b1d20', '#2b2e33'], metal: 0.6, rough: 0.45 },

  carbon:       { name: 'Carbon Weave', rarity: 'uncommon', p: 'carbon', c: ['#16181b', '#3a3f46'], metal: 0.5, rough: 0.3, clearcoat: 1 },
  digital:      { name: 'Night Pixel', rarity: 'uncommon', p: 'digital', c: ['#1c2a44', '#2e4a7a', '#0f1626', '#5d7fb8'], metal: 0.3, rough: 0.5 },
  oxidized:     { name: 'Oxidized', rarity: 'uncommon', p: 'rust', c: ['#7a3d1c', '#b86a2c', '#4a2a18', '#c9ced4'], metal: 0.6, rough: 0.8 },
  tiger:        { name: 'Tiger Stripe', rarity: 'uncommon', p: 'stripes', c: ['#ff9b1a', '#1a1208'], metal: 0.4, rough: 0.45 },
  safety:       { name: 'Hazard', rarity: 'uncommon', p: 'hazard', c: ['#ffcc00', '#151515'], metal: 0.3, rough: 0.5 },
  arctic:       { name: 'Whiteout', rarity: 'uncommon', p: 'camo', c: ['#e8eef4', '#b9c6d2', '#ffffff', '#8fa2b4'], metal: 0.2, rough: 0.6 },

  damascus:     { name: 'Damascus', rarity: 'rare', p: 'damascus', c: ['#9aa2ab', '#454b52'], metal: 1, rough: 0.22 },
  deep_tide:    { name: 'Deep Tide', rarity: 'rare', p: 'waves', c: ['#06355c', '#0f7fb8', '#7fe3ff'], metal: 0.7, rough: 0.25, clearcoat: 1 },
  glacier:      { name: 'Glacier Marble', rarity: 'rare', p: 'marble', c: ['#e9f6ff', '#4aa3d8'], metal: 0.2, rough: 0.15, clearcoat: 1 },
  bubblegum:    { name: 'Bubblegum', rarity: 'rare', p: 'blobs', c: ['#ff8fd1', '#7fe0ff', '#fff07f'], metal: 0.2, rough: 0.3, clearcoat: 1 },
  monochrome:   { name: 'Monochrome', rarity: 'rare', p: 'stripes', c: ['#f2f2f2', '#111111'], metal: 0.4, rough: 0.35 },
  jade:         { name: 'Jade Dynasty', rarity: 'rare', p: 'marble', c: ['#1f8a5a', '#a8ffd4'], metal: 0.3, rough: 0.2, clearcoat: 1 },

  sundown:      { name: 'Sundown Fade', rarity: 'epic', p: 'fade', c: ['#ffd23f', '#ff4f8b', '#7b3fff'], metal: 1, rough: 0.12, clearcoat: 1 },
  circuitry:    { name: 'Circuitry', rarity: 'epic', p: 'circuit', c: ['#0a0f1a', '#00e5ff'], metal: 0.8, rough: 0.3, glow: 2.2 },
  biohazard:    { name: 'Biohazard', rarity: 'epic', p: 'slime', c: ['#1a2a10', '#7dff3a'], metal: 0.4, rough: 0.3, glow: 1.6 },
  bloodline:    { name: 'Bloodline', rarity: 'epic', p: 'veins', c: ['#2a0508', '#ff1f3d'], metal: 0.7, rough: 0.25, glow: 1.2 },
  frostbite:    { name: 'Frostbite', rarity: 'epic', p: 'crystal', c: ['#bfefff', '#3a8cff', '#ffffff'], metal: 0.6, rough: 0.1, clearcoat: 1 },
  ocean_fade:   { name: 'Lagoon Fade', rarity: 'epic', p: 'fade', c: ['#7fffd4', '#00a3ff', '#2a2aff'], metal: 1, rough: 0.12, clearcoat: 1 },

  midas:        { name: 'Midas', rarity: 'legendary', p: 'chrome', c: ['#ffd56a', '#b8860b'], metal: 1, rough: 0.08 },
  nebula:       { name: 'Nebula', rarity: 'legendary', p: 'galaxy', c: ['#090418', '#ff4fd8', '#4f8bff'], metal: 0.6, rough: 0.2, glow: 1.4, clearcoat: 1 },
  dragon_scale: { name: 'Dragon Scale', rarity: 'legendary', p: 'scales', c: ['#2a0a04', '#ff7a1a'], metal: 0.8, rough: 0.3, glow: 1.8 },
  magma:        { name: 'Magma Flow', rarity: 'legendary', p: 'lava', c: ['#1a0604', '#ff5a00', '#ffd000'], metal: 0.3, rough: 0.6, glow: 2.4, anim: 'scroll' },
  sakura:       { name: 'Sakura', rarity: 'legendary', p: 'petals', c: ['#fff0f6', '#ff8fbf', '#7a2a4a'], metal: 0.3, rough: 0.25, clearcoat: 1 },
  emerald:      { name: 'Emerald Chrome', rarity: 'legendary', p: 'chrome', c: ['#3dff9b', '#0a6b3a'], metal: 1, rough: 0.06 },

  hologram:     { name: 'Hologram', rarity: 'mythic', p: 'holo', c: ['#d8e6ff', '#ffffff'], metal: 1, rough: 0.08, irid: 1, anim: 'hue' },
  event_horizon:{ name: 'Singularity', rarity: 'mythic', p: 'void', c: ['#030008', '#a040ff', '#ff40d0'], metal: 0.9, rough: 0.15, glow: 2.6, anim: 'pulse' },
  overcharge:   { name: 'Overcharge', rarity: 'mythic', p: 'lightning', c: ['#05081a', '#6ee7ff', '#ffffff'], metal: 0.8, rough: 0.2, glow: 3.0, anim: 'flicker' },
  glitch:       { name: 'Glitch', rarity: 'mythic', p: 'glitch', c: ['#0a0a0a', '#ff004c', '#00f0ff'], metal: 0.6, rough: 0.3, glow: 2.0, anim: 'glitch' },
  ruby_chrome:  { name: 'Ruby Chrome', rarity: 'mythic', p: 'chrome', c: ['#ff2a4a', '#6b0012'], metal: 1, rough: 0.05, clearcoat: 1 },

  prismatic:    { name: 'Prismatic', rarity: 'exotic', p: 'prism', c: ['#ffffff', '#ffffff'], metal: 1, rough: 0.05, irid: 1, anim: 'rainbow', glow: 0.6 },
  aurora:       { name: 'Aurora', rarity: 'exotic', p: 'aurora', c: ['#020812', '#3dffb0', '#a54bff'], metal: 0.7, rough: 0.12, glow: 2.2, anim: 'scroll', clearcoat: 1 },
  quantum:      { name: 'Quantum', rarity: 'exotic', p: 'galaxy', c: ['#000000', '#ffffff', '#00ffe1'], metal: 0.9, rough: 0.1, glow: 2.0, irid: 1, anim: 'rainbow' },
};

// Glove skins (subset of patterns, applied to glove leather)
export const GLOVE_SKINS = ['factory', 'forest_camo', 'urban_camo', 'desert_camo', 'blackout', 'carbon', 'digital', 'tiger', 'arctic', 'deep_tide', 'bubblegum', 'jade', 'circuitry', 'sundown', 'biohazard', 'nebula', 'dragon_scale', 'sakura', 'hologram', 'overcharge', 'prismatic', 'aurora'];

export function itemInfo(itemId) {
  const [w, s] = itemId.split(':');
  const weapon = WEAPONS[w];
  const skin = SKINS[s];
  if (!weapon || !skin) return null;
  const rarity = RARITIES[RARITY_INDEX[skin.rarity]];
  return { id: itemId, weapon: w, skin: s, weaponName: weapon.name, skinName: skin.name, slot: weapon.slot, rarity, rarityIndex: RARITY_INDEX[skin.rarity], def: skin };
}

export function allItems(filterSlot = null) {
  const out = [];
  for (const k of KNIFE_TYPES) for (const s of Object.keys(SKINS)) out.push(`${k}:${s}`);
  for (const s of GLOVE_SKINS) out.push(`gloves:${s}`);
  return filterSlot ? out.filter(i => itemInfo(i).slot === filterSlot) : out;
}

export const CRATES = [
  {
    id: 'supply', name: 'Supply Drop', price: 0, free: true, cooldownH: 4,
    desc: 'Free every 4 hours. Mostly common gear with a small shot at something rare.',
    color: '#4ade80', weights: { common: 60, uncommon: 28, rare: 9, epic: 2.5, legendary: 0.45, mythic: 0.05, exotic: 0 }, slots: ['knife', 'gloves'],
  },
  {
    id: 'velocity', name: 'Velocity Crate', price: 900,
    desc: 'The standard crate. Any knife, any skin.',
    color: '#38bdf8', weights: { common: 42, uncommon: 28, rare: 16, epic: 9, legendary: 3.8, mythic: 1.0, exotic: 0.2 }, slots: ['knife'],
  },
  {
    id: 'glove', name: 'Grip Crate', price: 1200,
    desc: 'Gloves only. Style your hands.',
    color: '#f472b6', weights: { common: 35, uncommon: 30, rare: 18, epic: 11, legendary: 4.5, mythic: 1.3, exotic: 0.2 }, slots: ['gloves'],
  },
  {
    id: 'apex', name: 'Apex Crate', price: 2800,
    desc: 'No commons. Boosted Legendary, Mythic and Exotic odds.',
    color: '#fb923c', weights: { common: 0, uncommon: 0, rare: 46, epic: 32, legendary: 15, mythic: 5.5, exotic: 1.5 }, slots: ['knife', 'gloves'],
  },
];

export function rollCrate(crate, rnd = Math.random) {
  const pool = allItems().filter(i => crate.slots.includes(itemInfo(i).slot));
  const byRarity = {};
  for (const i of pool) {
    const r = itemInfo(i).def.rarity;
    (byRarity[r] = byRarity[r] || []).push(i);
  }
  const entries = Object.entries(crate.weights).filter(([r, w]) => w > 0 && byRarity[r]);
  const total = entries.reduce((a, [, w]) => a + w, 0);
  let x = rnd() * total;
  let rarity = entries[0][0];
  for (const [r, w] of entries) { if (x < w) { rarity = r; break; } x -= w; }
  const list = byRarity[rarity];
  return list[Math.floor(rnd() * list.length)];
}

export function cratePreviewItems(crate, n, rnd = Math.random) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(rollCrate(crate, rnd));
  return out;
}
