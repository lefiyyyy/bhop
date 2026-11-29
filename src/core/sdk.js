// CrazyGames HTML5 SDK v3 wrapper.
// - Every call is guarded: outside CrazyGames (environment 'disabled') or when the
//   script failed to load, the game keeps working with local fallbacks.
// - gameplayStart/gameplayStop are de-duplicated so they always alternate.

import { CONFIG } from '../config.js';

const listeners = new Set();

export const SDK = {
  env: 'disabled',
  inited: false,
  adsDisabled: false,       // set after an 'adsDisabled' error (e.g. Basic Launch)
  adPlaying: false,
  _gameplay: false,
  _loading: false,
  settings: { muteAudio: false, disableChat: false },
  systemInfo: null,
  hasAdblock: false,

  get api() { return window.CrazyGames && window.CrazyGames.SDK; },
  get ok() { return this.inited && (this.env === 'crazygames' || this.env === 'local'); },

  async init() {
    const api = this.api;
    if (!api) { console.info('[SDK] CrazyGames SDK not present, running standalone'); return; }
    try {
      await Promise.race([
        api.init(),
        new Promise((_, rej) => setTimeout(() => rej(new Error('SDK init timeout')), 6000)),
      ]);
      this.env = api.environment;
      this.inited = true;
    } catch (e) {
      console.warn('[SDK] init failed', e);
      return;
    }
    if (!this.ok) return;
    try {
      this.settings = { ...this.settings, ...(api.game.settings || {}) };
      api.game.addSettingsChangeListener((s) => {
        this.settings = { ...this.settings, ...s };
        listeners.forEach(fn => fn(this.settings));
      });
    } catch (e) { /* ignore */ }
    try { this.systemInfo = api.user.systemInfo || null; } catch (e) { /* ignore */ }
    try {
      api.ad.hasAdblock().then(v => { this.hasAdblock = !!v; }).catch(() => {});
    } catch (e) { /* ignore */ }
  },

  onSettings(fn) { listeners.add(fn); },

  deviceType() {
    const t = this.systemInfo && this.systemInfo.device && this.systemInfo.device.type;
    if (t) return t; // 'desktop' | 'tablet' | 'mobile'
    const ua = navigator.userAgent || '';
    if (/iPad|Tablet/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1 && !matchMedia('(pointer:fine)').matches)) return 'tablet';
    if (/Android|iPhone|iPod|Mobile|IEMobile|Opera Mini/i.test(ua)) return 'mobile';
    return 'desktop';
  },

  locale() {
    return (this.systemInfo && this.systemInfo.locale) || navigator.language || 'en-US';
  },

  loadingStart() {
    if (!this.ok || this._loading) return;
    this._loading = true;
    try { this.api.game.loadingStart(); } catch (e) { /* ignore */ }
  },
  loadingStop() {
    if (!this.ok || !this._loading) return;
    this._loading = false;
    try { this.api.game.loadingStop(); } catch (e) { /* ignore */ }
  },
  gameplayStart() {
    if (this._gameplay) return;
    this._gameplay = true;
    if (!this.ok) return;
    try { this.api.game.gameplayStart(); } catch (e) { /* ignore */ }
  },
  gameplayStop() {
    if (!this._gameplay) return;
    this._gameplay = false;
    if (!this.ok) return;
    try { this.api.game.gameplayStop(); } catch (e) { /* ignore */ }
  },
  happytime() {
    if (!this.ok) return;
    try { this.api.game.happytime(); } catch (e) { /* ignore */ }
  },

  // Rewarded ads are only offered when they can actually work.
  rewardedAvailable() {
    return CONFIG.rewardedAds && this.ok && !this.adsDisabled && !this.hasAdblock;
  },

  // hooks: { onStart, onEnd } -> used to mute/pause and resume.
  // Resolves to true when the ad finished (reward), false otherwise.
  requestAd(type, hooks = {}) {
    return new Promise((resolve) => {
      if (!this.ok || this.adPlaying || (type === 'rewarded' && !this.rewardedAvailable())) {
        resolve(false);
        return;
      }
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        if (this.adPlaying) { this.adPlaying = false; hooks.onEnd && hooks.onEnd(); }
        resolve(ok);
      };
      try {
        this.api.ad.requestAd(type, {
          adStarted: () => { this.adPlaying = true; hooks.onStart && hooks.onStart(); },
          adFinished: () => finish(true),
          adError: (err) => {
            if (err && err.code === 'adsDisabled') this.adsDisabled = true;
            finish(false);
          },
        });
      } catch (e) {
        finish(false);
      }
    });
  },

  // ---- data module (falls back to localStorage) ----
  getItem(key) {
    if (this.ok && CONFIG.useDataModule) {
      try { return this.api.data.getItem(key); } catch (e) { /* fall through */ }
    }
    try { return localStorage.getItem(key); } catch (e) { return null; }
  },
  setItem(key, value) {
    let saved = false;
    if (this.ok && CONFIG.useDataModule) {
      try { this.api.data.setItem(key, value); saved = true; } catch (e) { /* fall through */ }
    }
    try { localStorage.setItem(key, value); saved = true; } catch (e) { /* ignore */ }
    return saved;
  },

  async getUser() {
    if (!this.ok) return null;
    try {
      if (!this.api.user.isUserAccountAvailable) return null;
      return await this.api.user.getUser();
    } catch (e) { return null; }
  },
};
