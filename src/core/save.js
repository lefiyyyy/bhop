// Persistent player profile.
import { SDK } from './sdk.js';
import { CONFIG } from '../config.js';
import { todayKey } from './rng.js';

export const DEFAULT_SETTINGS = {
  sensitivity: 2.8,        // CS-like sensitivity (0.022 deg per count * sens)
  fov: 100,                // horizontal FOV at 4:3 (CS style)
  viewmodelFov: 68,
  invertY: false,
  autoHop: true,
  quality: 'auto',         // auto | low | medium | high | ultra
  master: 0.8,
  music: 0.45,
  sfx: 0.85,
  showKeys: true,
  showSpeedLines: true,
  speedFov: true,
  viewRoll: true,
  viewBob: true,
  crosshair: 'cross',      // cross | dot | circle | none
  crosshairColor: '#7CFFB2',
  touchControls: 'auto',   // auto | on | off
  autoStrafeTouch: true,
  airControl: true,       // keyboard air steering: W follows the view, A/D carve, S brakes
  touchSensitivity: 1.0,
  showGhost: true,
  hudScale: 1,
  fpsCounter: false,
};

export function defaultProfile() {
  return {
    v: 1,
    created: Date.now(),
    coins: 250,
    xp: 0,
    level: 1,
    tutorialDone: false,
    settings: { ...DEFAULT_SETTINGS },
    maps: {},
    inventory: [
      { uid: 'starter_knife', item: 'tactical:factory', jumps: 0, isNew: false, t: Date.now() },
      { uid: 'starter_gloves', item: 'gloves:factory', jumps: 0, isNew: false, t: Date.now() },
    ],
    equipped: { knife: 'starter_knife', gloves: 'starter_gloves' },
    stats: { jumps: 0, distance: 0, playtime: 0, maxSpeed: 0, finishes: 0, cratesOpened: 0, perfectJumps: 0, fails: 0, coresFound: 0, surfDistance: 0 },
    missions: { day: '', list: [], rerolled: false },
    achievements: {},
    streak: { last: '', count: 0, claimedDay: '' },
    endless: { best: 0, runs: 0 },
    daily: { day: '', best: null, rewarded: false },
    freeCrateAt: 0,
    lastSession: todayKey(),
    uidCounter: 1,
  };
}

function merge(def, val) {
  if (val === undefined || val === null) return def;
  if (typeof def !== 'object' || Array.isArray(def) || def === null) return val;
  const out = { ...def };
  for (const k of Object.keys(val)) {
    out[k] = (k in def) ? merge(def[k], val[k]) : val[k];
  }
  return out;
}

class SaveManager {
  constructor() {
    this.data = defaultProfile();
    this._timer = null;
    this.listeners = new Set();
  }

  load() {
    let raw = null;
    try { raw = SDK.getItem(CONFIG.saveKey); } catch (e) { raw = null; }
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        this.data = merge(defaultProfile(), parsed);
        // the old default turned out too slow on most mice / trackpads
        const st = this.data.settings;
        if (st && !st.sensV2) { if (st.sensitivity === 1.6) st.sensitivity = 2.8; st.sensV2 = true; }
      } catch (e) {
        console.warn('save parse failed, starting fresh', e);
        this.data = defaultProfile();
      }
    }
    return this.data;
  }

  save(immediate = false) {
    clearTimeout(this._timer);
    const write = () => {
      try { SDK.setItem(CONFIG.saveKey, JSON.stringify(this.data)); } catch (e) { console.warn('save failed', e); }
    };
    if (immediate) write();
    else this._timer = setTimeout(write, 400);
    this.listeners.forEach(fn => fn(this.data));
  }

  onChange(fn) { this.listeners.add(fn); }

  get s() { return this.data.settings; }

  mapRecord(id) {
    if (!this.data.maps[id]) this.data.maps[id] = { best: null, medal: 0, completions: 0, cores: [], ghost: null, splits: null };
    return this.data.maps[id];
  }

  newUid() {
    return 'i' + Date.now().toString(36) + (this.data.uidCounter++).toString(36);
  }

  reset() {
    this.data = defaultProfile();
    this.save(true);
  }
}

export const Save = new SaveManager();
