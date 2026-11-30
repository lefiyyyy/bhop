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

export const SHOP_PRICE = { common: 180, uncommon: 450, rare: 1000, epic: 2200, legendary: 4800, mythic: 9500, exotic: 19000 };

export const RARITY_INDEX = Object.fromEntries(RARITIES.map((r, i) => [r.id, i]));

export const WEAPONS = {
  tactical: { name: 'Tactical Knife', slot: 'knife', desc: 'Reliable clip-point blade. Smooth twirls.' },
  talon: { name: 'Karambit', slot: 'knife', desc: 'Crescent claw blade with a finger ring. Ring spins and cartwheels.' },
  balisong: { name: 'Butterfly Knife', slot: 'knife', desc: 'Twin-handle flipper. Insane aerial flips.' },
  bayonet: { name: 'Trench Bayonet', slot: 'knife', desc: 'Long military blade with crossguard.' },
  kukri: { name: 'Kukri', slot: 'knife', desc: 'Forward-curved chopper. Heavy rolls.' },
  cleaver: { name: 'Cleaver', slot: 'knife', desc: 'Brutal square blade. Big flips.' },
  kunai: { name: 'Kunai', slot: 'knife', desc: 'Throwing blade with ring pommel. Toss tricks.' },
  flip: { name: 'Flip Knife', slot: 'knife', desc: 'Folding blade that snaps open on a flick.' },
  gut: { name: 'Gut Knife', slot: 'knife', desc: 'Hooked spine, quick hook flicks.' },
  huntsman: { name: 'Huntsman', slot: 'knife', desc: 'Heavy sawback survival blade. Hammer flips.' },
  gloves: { name: 'Gloves', slot: 'gloves', desc: 'Tactical gloves.' },
};

export const KNIFE_TYPES = ['tactical', 'talon', 'balisong', 'flip', 'gut', 'huntsman', 'bayonet', 'kukri', 'cleaver', 'kunai'];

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

  sundown:      { name: 'Sundown Gradient', rarity: 'epic', p: 'fade', c: ['#ffd23f', '#ff4f8b', '#7b3fff'], metal: 1, rough: 0.12, clearcoat: 1 },
  circuitry:    { name: 'Circuitry', rarity: 'epic', p: 'circuit', c: ['#0a0f1a', '#00e5ff'], metal: 0.8, rough: 0.3, glow: 2.2 },
  biohazard:    { name: 'Biohazard', rarity: 'epic', p: 'slime', c: ['#1a2a10', '#7dff3a'], metal: 0.4, rough: 0.3, glow: 1.6 },
  bloodline:    { name: 'Bloodline', rarity: 'epic', p: 'veins', c: ['#2a0508', '#ff1f3d'], metal: 0.7, rough: 0.25, glow: 1.2 },
  frostbite:    { name: 'Frostbite', rarity: 'epic', p: 'crystal', c: ['#bfefff', '#3a8cff', '#ffffff'], metal: 0.6, rough: 0.1, clearcoat: 1 },
  ocean_fade:   { name: 'Lagoon Gradient', rarity: 'epic', p: 'fade', c: ['#7fffd4', '#00a3ff', '#2a2aff'], metal: 1, rough: 0.12, clearcoat: 1 },

  midas:        { name: 'Midas', rarity: 'legendary', p: 'chrome', c: ['#ffd56a', '#b8860b'], metal: 1, rough: 0.08 },
  nebula:       { name: 'Nebula', rarity: 'legendary', p: 'galaxy', c: ['#090418', '#ff4fd8', '#4f8bff'], metal: 0.6, rough: 0.2, glow: 1.4, clearcoat: 1, fx: 'sparkle', fxA: '#7f6bff', fxB: '#ffffff', aura: 'stars' },
  dragon_scale: { name: 'Dragon Scale', rarity: 'legendary', p: 'scales', c: ['#2a0a04', '#ff7a1a'], metal: 0.8, rough: 0.3, glow: 1.8, fx: 'pulse', fxA: '#ff5a1a', fxB: '#ffb03a', aura: 'embers' },
  magma:        { name: 'Magma Flow', rarity: 'legendary', p: 'lava', c: ['#1a0604', '#ff5a00', '#ffd000'], metal: 0.3, rough: 0.6, glow: 2.4, anim: 'scroll', fx: 'fire', fxA: '#ff4a00', fxB: '#ffd23a', aura: 'embers' },
  sakura:       { name: 'Sakura', rarity: 'legendary', p: 'petals', c: ['#fff0f6', '#ff8fbf', '#7a2a4a'], metal: 0.3, rough: 0.25, clearcoat: 1 },
  emerald:      { name: 'Emerald Chrome', rarity: 'legendary', p: 'chrome', c: ['#3dff9b', '#0a6b3a'], metal: 1, rough: 0.06 },

  hologram:     { name: 'Hologram', rarity: 'mythic', p: 'holo', c: ['#d8e6ff', '#ffffff'], metal: 1, rough: 0.08, irid: 1, anim: 'hue', fx: 'scan', fxA: '#7df9ff', fxB: '#ff7ae0', aura: 'sparks' },
  event_horizon:{ name: 'Singularity', rarity: 'mythic', p: 'void', c: ['#030008', '#a040ff', '#ff40d0'], metal: 0.9, rough: 0.15, glow: 2.6, anim: 'pulse', fx: 'void', fxA: '#a040ff', fxB: '#ff40d0', aura: 'void', trailWidth: 1.4 },
  overcharge:   { name: 'Overcharge', rarity: 'mythic', p: 'lightning', c: ['#05081a', '#6ee7ff', '#ffffff'], metal: 0.8, rough: 0.2, glow: 3.0, anim: 'flicker', fx: 'electric', fxA: '#6ee7ff', fxB: '#2a6bff', aura: 'electric', trailWidth: 1.3 },
  glitch:       { name: 'Glitch', rarity: 'mythic', p: 'glitch', c: ['#0a0a0a', '#ff004c', '#00f0ff'], metal: 0.6, rough: 0.3, glow: 2.0, anim: 'glitch', fx: 'glitch', fxA: '#ff004c', fxB: '#00f0ff', aura: 'glitch' },
  ruby_chrome:  { name: 'Ruby Chrome', rarity: 'mythic', p: 'chrome', c: ['#ff2a4a', '#6b0012'], metal: 1, rough: 0.05, clearcoat: 1 },

  prismatic:    { name: 'Prismatic', rarity: 'exotic', p: 'prism', c: ['#ffffff', '#ffffff'], metal: 1, rough: 0.05, irid: 1, anim: 'rainbow', glow: 0.6, fx: 'rainbow', aura: 'rainbow', trailWidth: 1.6 },
  aurora:       { name: 'Aurora', rarity: 'exotic', p: 'aurora', c: ['#020812', '#3dffb0', '#a54bff'], metal: 0.7, rough: 0.12, glow: 2.2, anim: 'scroll', clearcoat: 1, fx: 'flow', fxA: '#3dffb0', fxB: '#a54bff', aura: 'stars', trailWidth: 1.5 },
  quantum:      { name: 'Quantum', rarity: 'exotic', p: 'galaxy', c: ['#000000', '#ffffff', '#00ffe1'], metal: 0.9, rough: 0.1, glow: 2.0, irid: 1, anim: 'rainbow', fx: 'sparkle', fxA: '#00ffe1', fxB: '#ffffff', aura: 'stars', trailWidth: 1.5 },

  // ---- signature collection: animated finishes with auras and custom trails
  liquid_chrome:{ name: 'Liquid Chrome', rarity: 'legendary', p: 'chrome', c: ['#f4f8ff', '#8f9fb8'], metal: 1, rough: 0.02, fx: 'flow', fxA: '#9fd8ff', fxB: '#ffffff', aura: 'sparks' },
  toxic_rush:   { name: 'Toxic Rush', rarity: 'legendary', p: 'slime', c: ['#0c1a08', '#8dff3a'], metal: 0.5, rough: 0.25, glow: 1.8, fx: 'pulse', fxA: '#8dff3a', fxB: '#e6ff6a', aura: 'toxic' },
  gilded_ghost: { name: 'Gilded Ghost', rarity: 'legendary', p: 'chrome', c: ['#fff1b8', '#b8860b'], metal: 1, rough: 0.06, fx: 'scan', fxA: '#ffe08a', fxB: '#ffffff', aura: 'stars' },
  cryo_shard:   { name: 'Cryo Shard', rarity: 'mythic', p: 'crystal', c: ['#d8f6ff', '#3a9cff', '#ffffff'], metal: 0.4, rough: 0.05, clearcoat: 1, fx: 'scan', fxA: '#6ee7ff', fxB: '#ffffff', aura: 'frost', trailWidth: 1.3 },
  hellfire:     { name: 'Hellfire', rarity: 'mythic', p: 'lava', c: ['#0a0202', '#ff2a00', '#ffb000'], metal: 0.4, rough: 0.5, glow: 2.6, anim: 'scroll', fx: 'fire', fxA: '#ff2a00', fxB: '#ffcc33', aura: 'embers', trailWidth: 1.5 },
  abyssal:      { name: 'Abyssal', rarity: 'mythic', p: 'void', c: ['#010004', '#5a2aff', '#00d0ff'], metal: 0.9, rough: 0.1, glow: 2.4, fx: 'void', fxA: '#5a2aff', fxB: '#00d0ff', aura: 'void', trailWidth: 1.5 },
  pixel_riot:   { name: 'Pixel Riot', rarity: 'mythic', p: 'glitch', c: ['#05010a', '#ffe600', '#ff2bd6'], metal: 0.5, rough: 0.3, glow: 2.2, anim: 'glitch', fx: 'glitch', fxA: '#ffe600', fxB: '#ff2bd6', aura: 'glitch' },
  thunderhead:  { name: 'Thunderhead', rarity: 'mythic', p: 'lightning', c: ['#0a0418', '#c08aff', '#ffffff'], metal: 0.8, rough: 0.15, glow: 3.0, anim: 'flicker', fx: 'electric', fxA: '#c08aff', fxB: '#6ee7ff', aura: 'electric', trailWidth: 1.4 },
  solar_flare:  { name: 'Solar Flare', rarity: 'exotic', p: 'fade', c: ['#fff3a0', '#ff8a00', '#ff2a00'], metal: 1, rough: 0.08, glow: 1.2, clearcoat: 1, fx: 'fire', fxA: '#ff6a00', fxB: '#fff0a0', aura: 'embers', trailWidth: 1.8 },
  neon_ronin:   { name: 'Neon Ronin', rarity: 'exotic', p: 'circuit', c: ['#05030c', '#ff2bd6'], metal: 0.8, rough: 0.2, glow: 2.6, fx: 'flow', fxA: '#ff2bd6', fxB: '#00e5ff', aura: 'sparks', trailWidth: 1.7 },
  celestial:    { name: 'Celestial', rarity: 'exotic', p: 'galaxy', c: ['#02010c', '#ffd88a', '#8ab4ff'], metal: 0.9, rough: 0.08, glow: 2.0, irid: 1, fx: 'sparkle', fxA: '#ffd88a', fxB: '#ffffff', aura: 'stars', trailWidth: 1.7 },
  sakura_storm: { name: 'Sakura Storm', rarity: 'exotic', p: 'petals', c: ['#fff0f6', '#ff6fae', '#5a1a3a'], metal: 0.4, rough: 0.2, clearcoat: 1, glow: 0.8, fx: 'flow', fxA: '#ff6fae', fxB: '#ffffff', aura: 'petals', trailWidth: 1.6 },
};

// Glove skins (subset of patterns, applied to glove leather)
export const GLOVE_SKINS = ['liquid_chrome', 'hellfire', 'neon_ronin', 'factory', 'forest_camo', 'urban_camo', 'desert_camo', 'blackout', 'carbon', 'digital', 'tiger', 'arctic', 'deep_tide', 'bubblegum', 'jade', 'circuitry', 'sundown', 'biohazard', 'nebula', 'dragon_scale', 'sakura', 'hologram', 'overcharge', 'prismatic', 'aurora'];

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
