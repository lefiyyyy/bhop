// Screen manager: main menu, map select, loadout, crates, missions, settings,
// pause, finish, endless results, daily reward, click-to-play overlay, toasts.
import { Save, DEFAULT_SETTINGS } from '../core/save.js';
import { Economy, rankFor, xpForLevel, ACHIEVEMENTS, STREAK_REWARDS } from '../core/economy.js';
import { SDK } from '../core/sdk.js';
import { Audio } from '../audio/audio.js';
import { MAPS, SURF_MAPS, TIERS, buildCourse, dailyDef } from '../world/maps.js';
import { THEMES, STYLES } from '../world/themes.js';
import { RARITIES, CRATES, itemInfo, WEAPONS, KNIFE_TYPES, cratePreviewItems } from '../view/items.js';
import { skinSwatchURL } from '../view/skins.js';
import { formatTime, formatNumber, todayKey } from '../core/rng.js';
import { ICON, itemSVG, crateSVG } from './icons.js';
import { Thumbs } from '../view/thumbs.js';
import { mapThumb } from './thumbs.js';
import { HUD } from './hud.js';
import { TouchControls } from './touch.js';
import { CONFIG } from '../config.js';
import { installStoreUI, chestSVG } from './store-ui.js';
import { CHEST_TYPES } from '../core/store.js';
import { Store } from '../core/store.js';

const MEDAL_NAMES = ['NO MEDAL', 'BRONZE', 'SILVER', 'GOLD', 'APEX'];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let svgId = 0;

export class UI {
  constructor(input) {
    this.input = input;
    this.root = document.getElementById('ui-root');
    this.toasts = document.getElementById('toasts');
    this.hudRoot = document.getElementById('hud');
    this.hud = new HUD(this.hudRoot, input);
    this.touch = new TouchControls(document.getElementById('touch'), input, this);
    this.touch.show(false);
    this.hudRoot.classList.add('hidden');
    this.screen = null;
    this.mapTab = { campaign: 1 };
    this.invTab = 'knife';
    this.setTab = 'gameplay';
    this.selectedUid = null;

    // sounds on hover / click for all buttons
    this.root.addEventListener('mouseover', (e) => {
      const b = e.target.closest('button');
      if (b && b !== this._hovered) { this._hovered = b; Audio.uiHover(); }
    });
    this.root.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) Audio.uiClick();
    }, true);

    input.onLockChange((locked, error) => this.onLockChange(locked, error));
    Economy.on((type, p) => this.onEconomy(type, p));
  }

  setGame(game) { this.game = game; }

  get touchMode() {
    const s = Save.s.touchControls;
    if (s === 'on') return true;
    if (s === 'off') return false;
    return SDK.deviceType() !== 'desktop';
  }

  // ------------------------------------------------------------ helpers
  html(markup) { this.root.innerHTML = markup; Thumbs.hydrate(this.root); return this.root; }
  q(sel) { return this.root.querySelector(sel); }
  qa(sel) { return [...this.root.querySelectorAll(sel)]; }
  on(sel, ev, fn) { this.qa(sel).forEach(el => el.addEventListener(ev, fn)); }

  toast(msg, type = 'info', icon = null) {
    const t = document.createElement('div');
    t.className = 'toast ' + type;
    t.innerHTML = (icon ? icon : '') + `<span>${msg}</span>`;
    this.toasts.appendChild(t);
    setTimeout(() => t.classList.add('out'), 2800);
    setTimeout(() => t.remove(), 3300);
  }

  onEconomy(type, p) {
    if (type === 'levelup') {
      Audio.levelUp();
      const r = rankFor(p.level);
      this.toast(`LEVEL UP! Level ${p.level} · ${r.name} <b style="color:var(--gold)">+${p.reward}</b>`, 'gold', ICON.star);
    } else if (type === 'achievement') {
      Audio.purchase();
      this.toast(`Achievement: <b>${esc(p.name)}</b> <span style="color:var(--gold)">+${p.reward}</span>`, 'gold', ICON.trophy);
    } else if (type === 'mission_complete') {
      this.toast(`Mission complete: ${esc(p.text)} — claim it in Missions`, 'good', ICON.check);
    }
    if (['menu', 'loadout', 'crates', 'missions', 'maps', 'shop', 'pass'].includes(this.screen)) this.refreshTopbar();
  }

  topbar(back = null, title = '', hideLogo = false) {
    const d = Save.data;
    const r = rankFor(d.level);
    const pct = Math.min(100, d.xp / xpForLevel(d.level) * 100);
    return `
      <div class="topbar">
        ${back ? `<button class="btn ghost small back-btn" data-back="${back}">${ICON.back} BACK</button><div class="page-title title-sm" style="font-size:20px">${title}</div>` : (hideLogo ? '' : `<div class="logo"><span class="l1">BUNNY HOP</span></div>`)}
        <div class="spacer"></div>
        <div class="profile" title="${r.name}">
          <div class="rank-emblem" style="--rc:${r.color}"><span>${d.level}</span></div>
          <div class="info"><div class="rank-name" style="color:${r.color}">${r.name}</div><div class="xpbar"><i style="width:${pct}%"></i></div></div>
        </div>
        <div class="chip coins-chip"><span class="coin-ico"></span><b class="coin-val">${formatNumber(d.coins)}</b></div>
        <button class="icon-btn b-settings" title="Settings">${ICON.gear}</button>
      </div>`;
  }

  refreshTopbar() {
    const tb = this.q('.topbar');
    if (!tb) return;
    const d = Save.data;
    const cv = tb.querySelector('.coin-val');
    if (cv) cv.textContent = formatNumber(d.coins);
    const r = rankFor(d.level);
    const em = tb.querySelector('.rank-emblem');
    if (em) { em.style.setProperty('--rc', r.color); em.querySelector('span').textContent = d.level; }
    const rn = tb.querySelector('.rank-name');
    if (rn) { rn.textContent = r.name; rn.style.color = r.color; }
    const xb = tb.querySelector('.xpbar i');
    if (xb) xb.style.width = Math.min(100, d.xp / xpForLevel(d.level) * 100) + '%';
  }

  bindTopbar() {
    this.on('.b-settings', 'click', () => this.showSettings(this.screen));
    this.on('[data-back]', 'click', (e) => {
      Audio.uiBack();
      const to = e.currentTarget.dataset.back;
      if (to === 'menu') this.showMenu();
      else if (to === 'pause') this.showPause();
      else this.showMenu();
    });
  }

  totalStars() {
    let s = 0;
    for (const m of MAPS) s += Math.min(3, (Save.data.maps[m.id] || {}).medal || 0);
    return s;
  }

  // ------------------------------------------------------------ main menu
  showMenu() {
    this.screen = 'menu';
    this.hudRoot.classList.add('hidden');
    this.touch.show(false);
    const g = this.game;
    if (g.state !== 'menu') { g.toMenu(); g.setupMenuScene(this.menuMapId()); }
    g.showViewmodelInMenu = true;
    this.restoreEquip();
    const d = Save.data;
    const missions = Economy.ensureMissions();
    const claimable = missions.list.filter(m => !m.claimed && m.progress >= m.target).length + (Economy.canClaimStreak() ? 1 : 0);
    const freeReady = Economy.freeCrateReady();
    const dd = d.daily.day === todayKey() ? d.daily : { best: null, rewarded: false };
    const eq = Economy.equippedItem('knife');
    const ei = eq ? itemInfo(eq.item) : null;
    const nextMap = this.nextCampaignMap();
    this.html(`
      <div class="screen">
        <div class="backdrop"></div>
        ${this.topbar(null, '', true)}
        <div class="menu-main">
          <div class="menu-hero">
            <div class="logo"><span class="l1">BUNNY HOP</span><span class="l2">BHOP · SURF · SPEED</span></div>
            <div class="tag">Chain perfect hops, carve through the air, never touch the ground.</div>
          </div>
          <button class="play-btn b-play">${ICON.play}<div>${d.tutorialDone ? 'PLAY' : 'START TRAINING'}<small>${d.tutorialDone ? (nextMap ? 'NEXT: ' + esc(nextMap.name.toUpperCase()) : 'CAMPAIGN') : 'LEARN TO BHOP IN 2 MINUTES'}</small></div></button>
          <div class="mode-grid">
            <button class="mode-card b-campaign" style="--mc:#36e2ff">${ICON.target.replace('<svg', '<svg class="ico"')}<h3>CAMPAIGN</h3><p>${MAPS.length} bhop courses across 8 worlds.</p><div class="meta">${this.totalStars()} / ${MAPS.length * 3} ★</div></button>
            <button class="mode-card b-surf" style="--mc:#ff3df0">${ICON.wave.replace('<svg', '<svg class="ico"')}<h3>SURF</h3><p>Slide along ramps at insane speed.</p><div class="meta">${SURF_MAPS.filter(m => (d.maps[m.id] || {}).completions).length} / ${SURF_MAPS.length} cleared</div></button>
            <button class="mode-card b-endless" style="--mc:#3dff8b">${ICON.infinity.replace('<svg', '<svg class="ico"')}<h3>ENDLESS</h3><p>Infinite procedural course. How far can you go?</p><div class="meta">BEST ${formatNumber(d.endless.best)} m</div></button>
            <button class="mode-card b-daily" style="--mc:#ffcc33">${ICON.calendar.replace('<svg', '<svg class="ico"')}<h3>DAILY RUN</h3><p>New course every day. Bonus reward.</p><div class="meta">${dd.rewarded ? 'BEST ' + formatTime(dd.best) : '+500 BONUS AVAILABLE'}</div></button>
          </div>
          <div class="sub-row">
            <button class="btn b-loadout">${ICON.knife} LOADOUT</button>
            <button class="btn b-crates" style="position:relative">${ICON.crate} CRATES ${freeReady ? '<span class="badge">!</span>' : ''}</button>
            <button class="btn b-missions" style="position:relative">${ICON.list} MISSIONS ${claimable ? `<span class="badge">${claimable}</span>` : ''}</button>
          </div>
          <div class="menu-foot">
            <span><kbd>${this.input.label('KeyW')}</kbd><kbd>${this.input.label('KeyA')}</kbd><kbd>${this.input.label('KeyS')}</kbd><kbd>${this.input.label('KeyD')}</kbd> move</span>
            <span><kbd>SPACE</kbd> hold to hop</span>
            <span><kbd>F</kbd> inspect</span>
            <span><kbd>R</kbd> restart</span>
            <span>v${CONFIG.version}</span>
          </div>
        </div>
        ${ei ? `<div class="showcase-label"><div class="rar" style="color:${ei.rarity.color}">${ei.rarity.name}</div><div class="nm">${esc(ei.skinName)}</div><div class="wp">${esc(ei.weaponName)}</div></div>` : ''}
      </div>`);
    this.bindTopbar();
    this.on('.b-play', 'click', () => {
      if (!Save.data.tutorialDone) this.startMode({ type: 'tutorial', id: 'tutorial' });
      else if (nextMap) this.startMode({ type: 'campaign', id: nextMap.id });
      else this.showMaps('campaign');
    });
    this.on('.b-campaign', 'click', () => this.showMaps('campaign'));
    this.on('.b-surf', 'click', () => this.showMaps('surf'));
    this.on('.b-endless', 'click', () => this.startMode({ type: 'endless', id: 'endless' }));
    this.on('.b-daily', 'click', () => this.startMode({ type: 'daily', id: 'daily' }));
    this.on('.b-loadout', 'click', () => this.showLoadout());
    this.on('.b-crates', 'click', () => this.showCrates());
    this.on('.b-missions', 'click', () => this.showMissions());
  }

  pickMenuMap() {
    const ids = ['b03', 'b06', 'b09', 'b11', 'b12', 'b10'];
    return ids[Math.floor(Math.random() * ids.length)];
  }

  nextCampaignMap() {
    const stars = this.totalStars();
    for (const m of MAPS) {
      const t = TIERS[m.tier - 1];
      if (stars < t.unlockStars) return null;
      if (!(Save.data.maps[m.id] || {}).completions) return m;
    }
    return null;
  }

  restoreEquip() {
    const g = this.game;
    const k = Economy.equippedItem('knife');
    const gl = Economy.equippedItem('gloves');
    const key = (k && k.item) + '|' + (gl && gl.item);
    if (this._equipKey !== key) { this._equipKey = key; g.equipFromSave(); }
  }

  previewItem(item, inspect = true) {
    const info = itemInfo(item);
    if (!info) return;
    const k = Economy.equippedItem('knife');
    const gl = Economy.equippedItem('gloves');
    const ki = itemInfo(k.item), gi = itemInfo(gl.item);
    const knife = info.slot === 'knife' ? info : ki;
    const glove = info.slot === 'gloves' ? info : gi;
    this.game.viewmodel.equip(knife.weapon, knife.skin, glove.skin);
    this._equipKey = 'preview';
    if (inspect) setTimeout(() => this.game.viewmodel.inspect(), 250);
  }

  // ------------------------------------------------------------ map select
  showMaps(type) {
    this.screen = 'maps';
    const d = Save.data;
    const stars = this.totalStars();
    const isSurf = type === 'surf';
    const tier = this.mapTab[type] || 1;
    const list = isSurf ? SURF_MAPS : MAPS.filter(m => m.tier === tier);
    const surfUnlocked = true;
    const tabs = isSurf ? '' : `<div class="tabs">${TIERS.map(t => `<button class="tab ${t.id === tier ? 'active' : ''} ${stars < t.unlockStars ? 'locked' : ''}" data-tier="${t.id}" style="${t.id === tier ? `border-color:${t.color}` : ''}">${stars < t.unlockStars ? ICON.lock.replace('<svg', '<svg width="14" height="14"') : ''}<span style="color:${t.color}">TIER ${t.id}</span> ${t.name}</button>`).join('')}</div>`;
    const cards = list.map((m, i) => {
      const rec = d.maps[m.id] || {};
      const course = buildCourse(m);
      const th = THEMES[m.theme];
      let locked = false, lockText = '';
      if (isSurf) {
        if (!surfUnlocked) { locked = true; lockText = `Earn 4 ★ in Campaign`; }
        else if (i > 0 && !(d.maps[SURF_MAPS[i - 1].id] || {}).completions) { locked = true; lockText = `Finish ${SURF_MAPS[i - 1].name}`; }
      } else if (stars < TIERS[m.tier - 1].unlockStars) { locked = true; lockText = `${TIERS[m.tier - 1].unlockStars} ★ required`; }
      const cores = course.cores.length ? `<span class="cores">${course.cores.map((_, k) => `<i class="${rec.cores && rec.cores[k] ? 'on' : ''}"></i>`).join('')}</span>` : '';
      const md = course.medals;
      return `
        <button class="map-card" data-map="${m.id}" style="--tc:${th.accent};animation-delay:${i * 40}ms" ${locked ? 'data-locked="1"' : ''}>
          <div class="art"><img src="${mapThumb(m.id, m.theme, isSurf, m.style)}" alt=""><div class="num">${isSurf ? 'S' : ''}${String(isSurf ? i + 1 : MAPS.indexOf(m) + 1).padStart(2, '0')}</div><div class="theme">${m.style ? (STYLES[m.style].name || m.style).toUpperCase() : th.name}</div></div>
          <div class="body">
            <div class="row"><span class="name">${esc(m.name)}</span><span class="medal m${rec.medal || 0}"></span></div>
            <div class="row"><span>BEST <b class="best">${rec.best != null ? formatTime(rec.best) : '--:--.---'}</b></span>${cores}</div>
            <div class="row medal-row">
              <span class="medal-target"><span class="medal m1"></span>${formatTime(md.bronze, false)}</span>
              <span class="medal-target"><span class="medal m3"></span>${formatTime(md.gold)}</span>
              <span class="medal-target"><span class="medal m4"></span>${formatTime(md.author)}</span>
            </div>
          </div>
          ${locked ? `<div class="lock">${ICON.lock}<span>${lockText}</span></div>` : ''}
        </button>`;
    }).join('');
    this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar('menu', isSurf ? 'SURF' : 'CAMPAIGN')}
        <div class="page">
          <div class="page-head">
            ${tabs}
            <div style="flex:1"></div>
            <span class="stars-total">${ICON.star} ${stars} / ${MAPS.length * 3}</span>
          </div>
          <div class="scroll" style="flex:1"><div class="map-grid">${cards}</div></div>
        </div>
      </div>`);
    this.bindTopbar();
    this.on('[data-tier]', 'click', (e) => {
      const t = +e.currentTarget.dataset.tier;
      this.mapTab[type] = t;
      this.showMaps(type);
    });
    this.on('.map-card', 'click', (e) => {
      const el = e.currentTarget;
      if (el.dataset.locked) { Audio.error(); this.toast('Locked — earn more stars to unlock', 'info', ICON.lock); return; }
      this.startMode({ type: isSurf ? 'surf' : 'campaign', id: el.dataset.map });
    });
  }

  // ------------------------------------------------------------ start / play
  startMode(mode) {
    // request pointer lock inside the click gesture so play starts instantly
    if (!this.touchMode) this.input.requestLock();
    this.root.innerHTML = '';
    this.screen = 'loading';
    this.game.showViewmodelInMenu = false;
    this.game.viewmodel.showcaseHand = false;
    this.game.viewmodel.setShowcase(false);
    document.body.classList.add('in-game');
    this.restoreEquip();
    this.game.startMode(mode);
  }

  onModeStarted(mode, data) {
    this.screen = 'play';
    this.currentMode = mode;
    this.hudRoot.classList.remove('hidden');
    const label = { campaign: 'CAMPAIGN', surf: 'SURF', tutorial: 'TRAINING', daily: 'DAILY RUN', endless: 'ENDLESS' }[mode.type];
    const cps = mode.type === 'endless' ? 0 : data.checkpoints.length - 1;
    this.hud.setMap(data.name.toUpperCase(), label, cps, data.cores.length, mode.type === 'endless');
    this.hud.applySettings();
    this.hud.resetRun();
    this.hud.tip(null);
    if (data.medals && mode.type !== 'tutorial') {
      const rec = Save.data.maps[data.id];
      const pb = rec && rec.best != null ? `PB ${formatTime(rec.best)}` : '';
      this.hud.setTarget(`<span class="medal m3"></span>${formatTime(data.medals.gold)} <span class="medal m4"></span>${formatTime(data.medals.author)} <span style="opacity:.8">${pb}</span>`);
    } else if (mode.type === 'endless') {
      this.hud.setTarget(`BEST ${formatNumber(Save.data.endless.best)} m`);
    } else this.hud.setTarget('');
    const rec = Save.data.maps[data.id];
    const coresHave = rec ? rec.cores.filter(Boolean).length : 0;
    this.hud.el.cores.textContent = `${coresHave}/${data.cores.length}`;
    if (this.touchMode) {
      this.touch.show(true);
      this.game.resumeGame && (this.game.state = 'play');
      SDK.gameplayStart();
    } else if (!this.input.locked) {
      this.game.state = 'pause';
      this.showClickToPlay();
    } else {
      SDK.gameplayStart();
    }
  }

  showClickToPlay() {
    this.screen = 'click';
    const d = this.game.data;
    const L = (c) => this.input.label(c);
    this.html(`
      <div class="click-overlay">
        <div class="map-title">${esc(d.name)}</div>
        <div class="big">CLICK TO PLAY</div>
        ${this.input.fallback ? '<div class="muted">Free-look mode: move the mouse to look, press P or ESC to pause</div>' : ''}
        <div class="keys-hint">
          <span><span class="kbd">${L('KeyW')}</span><span class="kbd">${L('KeyA')}</span><span class="kbd">${L('KeyS')}</span><span class="kbd">${L('KeyD')}</span> Move</span>
          <span><span class="kbd">SPACE</span> Hold to bunny hop</span>
          <span><span class="kbd">${L('KeyA')}</span>/<span class="kbd">${L('KeyD')}</span> + mouse: Air strafe</span>
          <span><span class="kbd">R</span> Restart</span>
          <span><span class="kbd">C</span> Last checkpoint</span>
          <span><span class="kbd">F</span> Inspect</span>
          <span><span class="kbd">ESC</span> Pause</span>
        </div>
      </div>`);
    this.q('.click-overlay').addEventListener('click', () => this.input.requestLock());
  }

  onLockChange(locked, error) {
    const g = this.game;
    if (!g) return;
    if (locked) {
      if (this.screen === 'click' || this.screen === 'pause') {
        this.root.innerHTML = '';
        this.screen = 'play';
        g.resumeGame();
        g.state = 'play';
        if (g.run.timer === 'running' || g.endless) SDK.gameplayStart();
        else SDK.gameplayStart();
      }
    } else if (!error) {
      if (g.state === 'play' && this.screen === 'play') this.pause();
    }
  }

  pause() {
    const g = this.game;
    if (g.state !== 'play') return;
    g.pauseGame();
    this.input.exitLock();
    this.showPause();
  }

  showPause() {
    this.screen = 'pause';
    const g = this.game;
    const run = g.run;
    const t = run.timer === 'running' ? formatTime((g.tick - run.startTick) * 10) : '--:--.---';
    this.html(`
      <div class="modal-wrap">
        <div class="modal panel pause-menu">
          <h2>PAUSED</h2>
          <div style="text-align:center" class="muted">${esc(g.data.name)} · ${g.endless ? g.endless.meters + ' m' : t}</div>
          <button class="btn primary big b-resume">${ICON.play} RESUME</button>
          <button class="btn b-restart">${ICON.refresh} RESTART <span class="kbd" style="margin-left:6px">R</span></button>
          ${run.cp > 0 && !g.endless ? `<button class="btn b-cp">${ICON.flag} LAST CHECKPOINT <span class="kbd" style="margin-left:6px">C</span></button>` : ''}
          <button class="btn b-set">${ICON.gear} SETTINGS</button>
          <button class="btn ghost b-quit">${ICON.home} EXIT TO MENU</button>
        </div>
      </div>`);
    this.on('.b-resume', 'click', () => this.resume());
    this.on('.b-restart', 'click', () => { g.restartRun(); this.resume(); });
    this.on('.b-cp', 'click', () => { g.respawn('manual'); this.resume(); });
    this.on('.b-set', 'click', () => this.showSettings('pause'));
    this.on('.b-quit', 'click', () => this.showMenu());
  }

  resume() {
    const g = this.game;
    if (this.touchMode) {
      this.root.innerHTML = '';
      this.screen = 'play';
      g.resumeGame();
      g.state = 'play';
      SDK.gameplayStart();
      return;
    }
    this.input.requestLock().then((ok) => {
      if (!ok && !this.input.locked) this.showClickToPlay();
    });
    // if the lock is granted, onLockChange resumes the game
    if (!this.input.locked) {
      setTimeout(() => { if (!this.input.locked && this.screen === 'pause') this.showClickToPlay(); }, 400);
    }
  }

  // midgame ad at natural breaks, then continue
  async betweenRuns(fn) {
    if (CONFIG.midgameAds && SDK.ok) {
      this.html('<div class="modal-wrap"><div class="title-sm muted">LOADING…</div></div>');
      await SDK.requestAd('midgame', {
        onStart: () => { Audio.setAdMuted(true); },
        onEnd: () => { Audio.setAdMuted(false); },
      });
      Audio.setAdMuted(false);
    }
    fn();
  }

  // ------------------------------------------------------------ finish
  showFinish(r) {
    this.screen = 'finish';
    this.touch.show(false);
    const g = this.game;
    const isTut = r.mode.type === 'tutorial';
    const next = g.nextMapDef();
    let delta = '';
    if (r.pb != null) {
      const d = r.ms - r.pb;
      delta = `<div class="delta ${d <= 0 ? 'good' : 'bad'}">${d <= 0 ? '−' : '+'}${formatTime(Math.abs(d))} vs PB</div>`;
    }
    const md = r.data.medals;
    const nextLocked = next && (next.tier && TIERS[next.tier - 1] && this.totalStars() < TIERS[next.tier - 1].unlockStars);
    this.html(`
      <div class="modal-wrap">
        <div class="modal panel finish">
          <div class="fin-cols"><div class="fin-a">
          <h2>${isTut ? 'TRAINING COMPLETE' : 'COURSE COMPLETE'}</h2>
          <div class="medal-wrap">
            <div class="medal big m${r.medal}"></div>
            <div>
              <div class="medal-name" style="color:${['#8d9bb5', '#e0995c', '#dfe6ee', '#ffcc33', '#ff7ae0'][r.medal]}">${MEDAL_NAMES[r.medal]}</div>
              <div class="time">${formatTime(r.ms)}</div>
              ${delta}
              ${r.newPB ? '<div style="text-align:center"><span class="new-pb">NEW PERSONAL BEST</span></div>' : ''}
            </div>
          </div>
          ${md ? `<div class="medal-row" style="justify-content:center">${[1, 2, 3, 4].map(k => `<span class="medal-target"><span class="medal m${k}"></span>${formatTime(md[['', 'bronze', 'silver', 'gold', 'author'][k]])}</span>`).join('')}</div>` : ''}
          </div><div class="fin-b">
          <div class="stat-grid">
            <div class="stat"><div class="k">Max speed</div><div class="v">${Math.round(r.maxSpeed)}</div></div>
            <div class="stat"><div class="k">Avg speed</div><div class="v">${Math.round(r.avgSpeed)}</div></div>
            <div class="stat"><div class="k">Jumps</div><div class="v">${r.jumps}</div></div>
            <div class="stat"><div class="k">Strafe sync</div><div class="v">${Math.round(r.sync * 100)}%</div></div>
            <div class="stat"><div class="k">Best streak</div><div class="v">${r.bestStreak}</div></div>
            <div class="stat"><div class="k">Chips</div><div class="v">${r.coins}/${r.coinsTotal}</div></div>
            <div class="stat"><div class="k">Cores</div><div class="v">${r.cores}</div></div>
            <div class="stat"><div class="k">Falls</div><div class="v">${r.fails}</div></div>
          </div>
          <div class="rewards">
            <div class="reward"><span class="coin-ico"></span>+<b class="cnt" data-to="${r.rewards.coins}">0</b></div>
            <div class="reward xp">${ICON.star.replace('<svg', '<svg width="20" height="20" style="color:var(--accent)"')}+<b class="cnt" data-to="${r.rewards.xp}">0</b> XP</div>
            ${r.dailyBonus ? '<div class="reward">DAILY BONUS INCLUDED</div>' : ''}
            ${r.chest ? `<div class="reward chest-reward" style="--cc:${CHEST_TYPES[r.chest].color}"><span class="mini-chest">${chestSVG(r.chest)}</span>+1 ${CHEST_TYPES[r.chest].name.toUpperCase()}</div>` : ''}
            ${r.chestFull ? '<div class="reward" style="border-color:var(--bad)">CHEST SLOTS FULL · OPEN CHESTS IN THE MENU</div>' : ''}
          </div>
          <div class="actions">
            ${isTut ? `<button class="btn primary big b-cont">${ICON.next} CONTINUE</button>` : ''}
            ${!isTut && next && !nextLocked ? `<button class="btn primary b-next">${ICON.next} NEXT COURSE</button>` : ''}
            <button class="btn b-retry">${ICON.refresh} RETRY</button>
            <button class="btn ghost b-menu">${ICON.home} MENU</button>
          </div>
          </div></div>
        </div>
      </div>`);
    this.countUp();
    this.on('.b-cont', 'click', () => {
      this.showMenu();
      setTimeout(() => this.toast('Training complete! +300 credits. Try the Campaign next.', 'gold', ICON.trophy), 300);
    });
    this.on('.b-next', 'click', () => this.betweenRuns(() => this.startMode({ type: r.mode.type, id: next.id })));
    this.on('.b-retry', 'click', () => this.betweenRuns(() => this.startMode(r.mode)));
    this.on('.b-menu', 'click', () => this.showMenu());
    if (r.levelUps && r.levelUps.length) this.refreshTopbar();
  }

  countUp() {
    this.qa('.cnt').forEach(el => {
      const to = +el.dataset.to;
      const t0 = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - t0) / 1100);
        el.textContent = formatNumber(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  showEndlessOver(r) {
    this.screen = 'finish';
    this.touch.show(false);
    const canAfford = Save.data.coins >= 150;
    this.html(`
      <div class="modal-wrap">
        <div class="modal panel finish">
          <div class="fin-cols"><div class="fin-a">
          <h2>RUN OVER</h2>
          <div class="time">${formatNumber(r.meters)} m</div>
          ${r.newBest ? '<div style="text-align:center"><span class="new-pb">NEW BEST DISTANCE</span></div>' : `<div class="delta" style="color:var(--muted)">BEST ${formatNumber(r.best)} m</div>`}
          </div><div class="fin-b">
          <div class="stat-grid">
            <div class="stat"><div class="k">Max speed</div><div class="v">${Math.round(r.maxSpeed)}</div></div>
            <div class="stat"><div class="k">Jumps</div><div class="v">${r.jumps}</div></div>
            <div class="stat"><div class="k">Chips</div><div class="v">${r.coins}</div></div>
            <div class="stat"><div class="k">Tier</div><div class="v">${this.game.endless.tier}</div></div>
          </div>
          <div class="rewards">
            <div class="reward"><span class="coin-ico"></span>+<b class="cnt" data-to="${r.rewards.coins}">0</b></div>
            <div class="reward xp">+<b class="cnt" data-to="${r.rewards.xp}">0</b> XP</div>
            ${r.chest ? `<div class="reward chest-reward" style="--cc:${CHEST_TYPES[r.chest].color}"><span class="mini-chest">${chestSVG(r.chest)}</span>+1 ${CHEST_TYPES[r.chest].name.toUpperCase()}</div>` : ''}
          </div>
          <div class="actions">
            ${r.canContinue ? `<button class="btn gold b-continue" ${canAfford ? '' : 'disabled'}>${ICON.bolt} CONTINUE · 150 <span class="coin-ico"></span></button>` : ''}
            ${r.canContinue && SDK.rewardedAvailable() ? `<button class="btn gold b-continue-ad">${ICON.ad} CONTINUE (WATCH AD)</button>` : ''}
            <button class="btn primary b-again">${ICON.refresh} PLAY AGAIN</button>
            <button class="btn ghost b-menu">${ICON.home} MENU</button>
          </div>
          </div></div>
        </div>
      </div>`);
    this.countUp();
    const cont = () => {
      this.root.innerHTML = '';
      this.screen = 'play';
      this.game.continueEndless();
      if (this.touchMode) { this.touch.show(true); SDK.gameplayStart(); }
      else { this.game.state = 'pause'; this.showClickToPlay(); this.input.requestLock(); }
    };
    this.on('.b-continue', 'click', () => {
      if (!Economy.spend(150)) { Audio.error(); return; }
      cont();
    });
    this.on('.b-continue-ad', 'click', async () => {
      const ok = await SDK.requestAd('rewarded', { onStart: () => Audio.setAdMuted(true), onEnd: () => Audio.setAdMuted(false) });
      Audio.setAdMuted(false);
      if (ok) cont(); else this.toast('No ad available right now — try again later', 'info');
    });
    this.on('.b-again', 'click', () => this.betweenRuns(() => this.startMode({ type: 'endless', id: 'endless' })));
    this.on('.b-menu', 'click', () => this.showMenu());
  }

  // ------------------------------------------------------------ loadout
  itemCard(entry, opts = {}) {
    const info = itemInfo(entry.item);
    if (!info) return '';
    const eq = Save.data.equipped[info.slot] === entry.uid;
    const sw = skinSwatchURL(info.skin);
    return `<button class="item-card ${info.rarity.id} ${opts.selected ? 'selected' : ''}" data-uid="${entry.uid || ''}" style="--rc:${info.rarity.color}">
      <div class="thumb">${Thumbs.wrap(entry.item, itemSVG(info.weapon, sw, ++svgId))}</div>
      <div class="rbar"></div>
      <div class="nm">${esc(info.skinName)}</div>
      <div class="wp">${esc(info.weaponName)}</div>
      ${eq && !opts.noEq ? '<span class="eq">EQUIPPED</span>' : ''}
      ${entry.isNew && !opts.noEq ? '<span class="new">NEW</span>' : ''}
    </button>`;
  }

  showLoadout() {
    this.screen = 'loadout';
    this.navActive = 'loadout';
    this.game.showViewmodelInMenu = true;
    const d = Save.data;
    const slot = this.invTab;
    // knives go on the display stand; gloves are shown on the hand
    this.game.viewmodel.setShowcase(true);
    this.game.viewmodel.showcaseHand = slot === 'gloves';
    this.game.viewmodel.showNdc.set(0.5, 0.3);
    const items = d.inventory.filter(e => { const i = itemInfo(e.item); return i && i.slot === slot; })
      .sort((a, b) => itemInfo(b.item).rarityIndex - itemInfo(a.item).rarityIndex || b.t - a.t);
    if (!this.selectedUid || !items.find(i => i.uid === this.selectedUid)) this.selectedUid = d.equipped[slot];
    const sel = items.find(i => i.uid === this.selectedUid) || items[0];
    const si = sel ? itemInfo(sel.item) : null;
    const eq = sel && d.equipped[slot] === sel.uid;
    const owned = new Set(d.inventory.map(i => i.item));
    const collectionTotal = slot === 'knife' ? KNIFE_TYPES.length * Object.keys(RARITIES).length : 0;
    void collectionTotal;
    this.html(`
      <div class="screen">
        <div class="backdrop"></div>
        ${this.topbar()}
        <div class="page">
          <div class="loadout">
            <div class="panel inv-panel">
              <div class="page-head" style="margin:0 0 10px">
                <div class="tabs">
                  <button class="tab ${slot === 'knife' ? 'active' : ''}" data-slot="knife">${ICON.knife.replace('<svg', '<svg width="16" height="16"')} KNIVES</button>
                  <button class="tab ${slot === 'gloves' ? 'active' : ''}" data-slot="gloves">${ICON.glove.replace('<svg', '<svg width="16" height="16"')} GLOVES</button>
                </div>
                <div style="flex:1"></div>
                <span class="muted">${items.length} items · ${owned.size} unique</span>
              </div>
              <div class="scroll" style="flex:1"><div class="inv-grid">${items.map(e => this.itemCard(e, { selected: sel && e.uid === sel.uid })).join('')}</div></div>
            </div>
            ${si ? `<div class="panel detail-panel">
              <div class="rar" style="color:${si.rarity.color}">${si.rarity.name}</div>
              <h3>${esc(si.skinName)}</h3>
              <div class="wp">${esc(si.weaponName)}</div>
              <div class="muted" style="font-size:15px">${esc(WEAPONS[si.weapon].desc)}</div>
              <div class="stats"><span>HOP COUNTER <b>${formatNumber(sel.jumps || 0)}</b></span><span>SCRAP VALUE <b>${si.rarity.scrap}</b></span></div>
              <div class="actions">
                <button class="btn ${eq ? 'good' : 'primary'} b-equip" ${eq ? 'disabled' : ''}>${eq ? ICON.check + ' EQUIPPED' : 'EQUIP'}</button>
                <button class="btn b-inspect">${ICON.eye} INSPECT</button>
                <button class="btn ghost b-scrap" ${eq || d.inventory.length <= 2 ? 'disabled' : ''}>${ICON.trash} SCRAP +${si.rarity.scrap}</button>
              </div>
            </div>` : ''}
          </div>
        </div>
      </div>`);
    this.bindTopbar();
    if (sel) this.previewItem(sel.item);
    this.on('[data-slot]', 'click', (e) => { this.invTab = e.currentTarget.dataset.slot; this.selectedUid = null; this.showLoadout(); });
    this.on('.item-card', 'click', (e) => {
      const uid = e.currentTarget.dataset.uid;
      this.selectedUid = uid;
      const entry = Save.data.inventory.find(i => i.uid === uid);
      if (entry && entry.isNew) { entry.isNew = false; Save.save(); }
      this.showLoadout();
    });
    this.on('.b-equip', 'click', () => {
      Economy.equip(sel.uid);
      Audio.purchase();
      this._equipKey = null;
      this.restoreEquip();
      this.showLoadout();
    });
    this.on('.b-inspect', 'click', () => this.game.viewmodel.inspect());
    this.on('.b-scrap', 'click', (e) => {
      const btn = e.currentTarget;
      if (!btn.dataset.armed) {
        btn.dataset.armed = '1';
        btn.innerHTML = `CONFIRM SCRAP +${si.rarity.scrap}`;
        btn.classList.add('danger');
        setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.innerHTML = `${ICON.trash} SCRAP +${si.rarity.scrap}`; btn.classList.remove('danger'); } }, 3000);
        return;
      }
      const v = Economy.scrap(sel.uid);
      if (v) { this.toast(`Scrapped for +${v}`, 'gold'); this.selectedUid = null; this.showLoadout(); }
    });
  }

  // ------------------------------------------------------------ crates
  showCrates() {
    this.screen = 'crates';
    this.game.showViewmodelInMenu = false;
    const d = Save.data;
    const cards = CRATES.map((c, i) => {
      const free = c.free;
      const ready = free ? Economy.freeCrateReady() : d.coins >= c.price;
      const remaining = free ? Economy.freeCrateRemaining() : 0;
      const hh = Math.floor(remaining / 3600000), mm = Math.floor((remaining % 3600000) / 60000);
      const odds = RARITIES.filter(r => c.weights[r.id] > 0).map(r => `<div><span style="color:${r.color}">${r.name}</span><span>${c.weights[r.id]}%</span></div>`).join('');
      return `<div class="crate-card" style="--cc:${c.color};animation-delay:${i * 60}ms">
        <div class="crate-art"><div class="glow"></div>${crateSVG(c.color, 'c' + i)}</div>
        <h3>${c.name}</h3>
        <p>${c.desc}</p>
        <div class="odds">${odds}</div>
        <button class="btn ${free ? 'good' : 'gold'} b-open" data-crate="${c.id}" ${ready ? '' : 'disabled'}>
          ${free ? (ready ? 'OPEN FREE' : `READY IN ${hh}h ${mm}m`) : `OPEN · ${formatNumber(c.price)} <span class="coin-ico"></span>`}
        </button>
      </div>`;
    }).join('');
    this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar('menu', 'CRATES')}
        <div class="page">
          <div class="page-head"><span class="sub">Earn credits by finishing courses, missions, achievements and daily streaks. No real money — ever.</span></div>
          <div class="scroll" style="flex:1"><div class="crate-grid">${cards}</div></div>
        </div>
      </div>`);
    this.bindTopbar();
    this.on('.b-open', 'click', (e) => this.openCrate(e.currentTarget.dataset.crate));
  }

  openCrate(id, method = 'credits') {
    const res = (method === 'token' || method === 'keys') ? Store.openCrateWith(id, method) : Economy.openCrate(id);
    if (!res) { Audio.error(); this.toast('Not enough credits', 'info'); return; }
    this.screen = 'opening';
    const crate = res.crate;
    // build reel: random filler + winner at index 40
    const filler = cratePreviewItems(crate, 50);
    const WIN = 40;
    filler[WIN] = res.item;
    const cards = filler.map((it) => this.itemCard({ item: it }, { noEq: true })).join('');
    this.html(`
      <div class="modal-wrap" style="flex-direction:column;gap:26px">
        <div class="title-sm" style="font-size:22px;color:${crate.color}">${crate.name.toUpperCase()}</div>
        <div class="reel-wrap"><div class="reel-marker"></div><div class="reel">${cards}</div></div>
        <button class="btn ghost small b-skip">SKIP</button>
      </div>`);
    const reel = this.q('.reel');
    const wrap = this.q('.reel-wrap');
    const cardW = 160;
    const target = WIN * cardW + cardW / 2 - wrap.clientWidth / 2 + (Math.random() - 0.5) * (cardW * 0.7);
    const dur = 5200;
    const t0 = performance.now();
    let lastIdx = -1;
    let done = false;
    const ease = (t) => 1 - Math.pow(1 - t, 4);
    const finish = () => {
      if (done) return;
      done = true;
      reel.style.transform = `translateX(${-target}px)`;
      setTimeout(() => this.showReveal(res), 350);
    };
    const step = () => {
      if (done) return;
      const k = Math.min(1, (performance.now() - t0) / dur);
      const x = ease(k) * target;
      reel.style.transform = `translateX(${-x}px)`;
      const idx = Math.floor((x + wrap.clientWidth / 2) / cardW);
      if (idx !== lastIdx) { lastIdx = idx; Audio.reelTick(1 + (1 - k) * 0.3); }
      if (k < 1) requestAnimationFrame(step); else finish();
    };
    requestAnimationFrame(step);
    this.on('.b-skip', 'click', finish);
  }

  showReveal(res) {
    const info = itemInfo(res.item);
    Audio.reveal(info.rarityIndex);
    if (info.rarityIndex >= 4) SDK.happytime();
    this.game.showViewmodelInMenu = true;
    this.previewItem(res.item, false);
    // the prize floats centre stage (gloves stay on the hand)
    const vm = this.game.viewmodel;
    vm.setShowcase(true);
    vm.showcaseHand = info.slot === 'gloves';
    vm.showNdc.set(0, 0.0);
    this.html(`
      <div class="modal-wrap reveal-wrap" style="--rc:${info.rarity.color}">
        <div class="reveal" style="--rc:${info.rarity.color}">
          <div class="rays"></div>
          <div class="rar">${info.rarity.name}</div>
          <h2>${esc(info.skinName)}</h2>
          <div class="wp">${esc(info.weaponName)}</div>
          <div style="height:min(32vh,260px)"></div>
          <div class="actions" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn primary b-eq">EQUIP NOW</button>
            <button class="btn b-again">${ICON.crate} OPEN ANOTHER</button>
            <button class="btn ghost b-sc">${ICON.trash} SCRAP +${info.rarity.scrap}</button>
            <button class="btn ghost b-close">CLOSE</button>
          </div>
        </div>
      </div>`);
    this.on('.b-eq', 'click', () => { Economy.equip(res.entry.uid); this._equipKey = null; this.restoreEquip(); this.toast('Equipped!', 'good', ICON.check); this.showCrates(); });
    this.on('.b-again', 'click', () => this.showCrates());
    this.on('.b-sc', 'click', () => { const v = Economy.scrap(res.entry.uid); if (v) this.toast(`Scrapped for +${v}`, 'gold'); this.showCrates(); });
    this.on('.b-close', 'click', () => this.showCrates());
  }

  // ------------------------------------------------------------ missions
  showMissions() {
    this.screen = 'missions';
    this.navActive = 'missions';
    this.game.showViewmodelInMenu = false;
    const d = Save.data;
    const m = Economy.ensureMissions();
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const left = midnight - now;
    const hh = Math.floor(left / 3600000), mm = Math.floor((left % 3600000) / 60000);
    const dayIdx = ((d.streak.count - 1) % 7 + 7) % 7;
    const canClaim = Economy.canClaimStreak();
    const streakHTML = STREAK_REWARDS.map((r, i) => `<div class="streak-day ${i < dayIdx || (i === dayIdx && !canClaim) ? 'done' : ''} ${i === dayIdx && canClaim ? 'today' : ''}"><span class="muted">DAY ${i + 1}</span><b><span class="coin-ico"></span>${r}</b>${i < dayIdx || (i === dayIdx && !canClaim) ? ICON.check.replace('<svg', '<svg width="16" height="16" style="color:var(--good)"') : ''}</div>`).join('');
    const missions = m.list.map((mi, i) => {
      const pct = Math.min(100, mi.progress / mi.target * 100);
      const done = mi.progress >= mi.target;
      return `<div class="mission ${done ? 'done' : ''}">
        <div class="t">${esc(mi.text)}</div>
        <div>${mi.claimed ? `<span class="muted">${ICON.check.replace('<svg', '<svg width="18" height="18"')} CLAIMED</span>` : done ? `<button class="btn good small b-claim" data-i="${i}">CLAIM +${mi.reward}</button>` : `<span class="chip"><span class="coin-ico"></span>${mi.reward}</span>`}</div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="p">${formatNumber(mi.progress)} / ${formatNumber(mi.target)}</div>
      </div>`;
    }).join('');
    const achs = ACHIEVEMENTS.map(a => `<div class="ach ${d.achievements[a.id] ? 'on' : ''}"><div class="ic">${ICON.trophy}</div><div><div class="n">${esc(a.name)}</div><div class="d">${esc(a.desc)}</div></div><div class="rw"><span class="coin-ico"></span>${a.reward}</div></div>`).join('');
    const unlocked = Object.keys(d.achievements).length;
    const st = d.stats;
    this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="cols">
            <div class="panel col scroll">
              <h3>DAILY LOGIN <span class="muted" style="font-size:14px">STREAK ${d.streak.count} DAY${d.streak.count === 1 ? '' : 'S'}</span></h3>
              <div class="streak-row">${streakHTML}</div>
              ${canClaim ? `<button class="btn gold b-streak">${ICON.gift} CLAIM DAY ${dayIdx + 1} REWARD</button>` : '<div class="muted" style="text-align:center">Come back tomorrow to keep your streak!</div>'}
              <h3 style="margin-top:8px">DAILY MISSIONS <span class="muted" style="font-size:14px">RESETS IN ${hh}h ${mm}m</span></h3>
              ${missions}
              <h3 style="margin-top:8px">CAREER</h3>
              <div class="stat-grid">
                <div class="stat"><div class="k">Jumps</div><div class="v">${formatNumber(st.jumps)}</div></div>
                <div class="stat"><div class="k">Top speed</div><div class="v">${formatNumber(st.maxSpeed)}</div></div>
                <div class="stat"><div class="k">Finishes</div><div class="v">${formatNumber(st.finishes)}</div></div>
                <div class="stat"><div class="k">Distance</div><div class="v">${formatNumber(st.distance / 52500)} km</div></div>
                <div class="stat"><div class="k">Play time</div><div class="v">${Math.floor(st.playtime / 3600)}h ${Math.floor(st.playtime % 3600 / 60)}m</div></div>
                <div class="stat"><div class="k">Perfect hops</div><div class="v">${formatNumber(st.perfectJumps)}</div></div>
                <div class="stat"><div class="k">Cores</div><div class="v">${st.coresFound}/48</div></div>
                <div class="stat"><div class="k">Crates</div><div class="v">${st.cratesOpened}</div></div>
              </div>
            </div>
            <div class="panel col">
              <h3>ACHIEVEMENTS <span class="muted" style="font-size:14px">${unlocked} / ${ACHIEVEMENTS.length}</span></h3>
              <div class="scroll" style="flex:1;display:flex;flex-direction:column;gap:8px">${achs}</div>
            </div>
          </div>
        </div>
      </div>`);
    this.bindTopbar();
    this.on('.b-claim', 'click', (e) => {
      if (Economy.claimMission(+e.currentTarget.dataset.i)) { Audio.purchase(); this.showMissions(); }
    });
    this.on('.b-streak', 'click', () => {
      const r = Economy.claimStreak();
      if (r) { Audio.purchase(); this.toast(`Daily reward +${r}`, 'gold', ICON.gift); this.showMissions(); }
    });
  }

  showDailyReward() {
    if (!Economy.canClaimStreak()) return;
    const d = Save.data;
    const dayIdx = ((d.streak.count - 1) % 7 + 7) % 7;
    const prev = this.screen;
    this.screen = 'daily';
    const wrap = document.createElement('div');
    wrap.className = 'modal-wrap';
    wrap.innerHTML = `
      <div class="modal panel">
        <h2>DAILY REWARD</h2>
        <div class="muted" style="text-align:center">Log in every day to grow your streak — day 7 pays ${STREAK_REWARDS[6]} credits!</div>
        <div class="streak-row">${STREAK_REWARDS.map((r, i) => `<div class="streak-day ${i < dayIdx ? 'done' : ''} ${i === dayIdx ? 'today' : ''}"><span class="muted">DAY ${i + 1}</span><b><span class="coin-ico"></span>${r}</b></div>`).join('')}</div>
        <div class="actions"><button class="btn gold big b-claimday">${ICON.gift} CLAIM +${STREAK_REWARDS[dayIdx]}</button></div>
      </div>`;
    document.getElementById('overlay').appendChild(wrap);
    Thumbs.hydrate(wrap);
    wrap.querySelector('.b-claimday').addEventListener('click', () => {
      Audio.ensure();
      const r = Economy.claimStreak();
      Audio.purchase();
      wrap.remove();
      this.screen = prev;
      this.toast(`Daily reward +${r}`, 'gold', ICON.gift);
      this.refreshTopbar();
    });
  }

  // ------------------------------------------------------------ settings
  showSettings(from = 'menu') {
    const fromPause = from === 'pause';
    this.screen = 'settings';
    this.game.showViewmodelInMenu = false;
    const s = Save.s;
    const tab = this.setTab;
    const slider = (key, label, min, max, step, fmt = (v) => v, hint = '') => `
      <div class="set-row"><label>${label}${hint ? `<span class="hint">${hint}</span>` : ''}</label>
      <div class="set-ctl"><input type="range" data-key="${key}" min="${min}" max="${max}" step="${step}" value="${s[key]}"><span class="val" data-val="${key}">${fmt(s[key])}</span></div></div>`;
    const toggle = (key, label, hint = '') => `
      <div class="set-row"><label>${label}${hint ? `<span class="hint">${hint}</span>` : ''}</label><div class="set-ctl"><button class="toggle ${s[key] ? 'on' : ''}" data-toggle="${key}"></button></div></div>`;
    const seg = (key, label, opts, hint = '') => `
      <div class="set-row"><label>${label}${hint ? `<span class="hint">${hint}</span>` : ''}</label><div class="set-ctl"><div class="seg">${opts.map(([v, t]) => `<button class="${s[key] === v ? 'on' : ''}" data-seg="${key}" data-v="${v}">${t}</button>`).join('')}</div></div></div>`;
    const L = (c) => this.input.label(c);
    const bodies = {
      gameplay: `
        ${slider('sensitivity', 'Mouse sensitivity', 0.2, 10, 0.05, (v) => (+v).toFixed(2), 'Same scale as classic FPS games (0.022° per count)')}
        ${slider('fov', 'Field of view', 70, 120, 1, (v) => v + '°', 'Horizontal FOV at 4:3')}
        ${slider('viewmodelFov', 'Viewmodel FOV', 50, 90, 1, (v) => v + '°')}
        ${toggle('autoHop', 'Auto bunny hop', 'Hold jump to hop automatically on landing')}
        ${toggle('airControl', 'Air steering', 'In the air: W follows your view, A / D carve sideways, S brakes. Mouse strafing still gains speed')}
        ${toggle('invertY', 'Invert mouse Y')}
        ${toggle('showGhost', 'Show personal-best ghost')}
        ${toggle('speedFov', 'Speed FOV effect', 'Widen the view at high speed')}
        ${toggle('viewBob', 'Weapon bob')}`,
      hud: `
        ${seg('crosshair', 'Crosshair', [['cross', 'Cross'], ['dot', 'Dot'], ['circle', 'Circle'], ['none', 'None']])}
        <div class="set-row"><label>Crosshair color</label><div class="set-ctl"><div class="color-dots">${['#7CFFB2', '#36e2ff', '#ffffff', '#ff3df0', '#ffcc33', '#ff4d6d'].map(c => `<button style="background:${c}" class="${s.crosshairColor === c ? 'on' : ''}" data-color="${c}"></button>`).join('')}</div></div></div>
        ${slider('hudScale', 'HUD scale', 0.7, 1.3, 0.05, (v) => Math.round(v * 100) + '%')}
        ${toggle('showKeys', 'Show keys overlay')}
        ${toggle('showSpeedLines', 'Speed lines')}
        ${toggle('fpsCounter', 'FPS counter')}`,
      graphics: `
        ${seg('quality', 'Graphics quality', [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['ultra', 'Ultra']], 'Auto adapts to your device')}
        <div class="set-row"><label>Current preset<span class="hint">Bloom, shadows, anti-aliasing and resolution scale</span></label><div class="set-ctl"><span class="val">${(this.game.quality || '').toUpperCase()}</span></div></div>`,
      audio: `
        ${slider('master', 'Master volume', 0, 1, 0.01, (v) => Math.round(v * 100) + '%')}
        ${slider('music', 'Music', 0, 1, 0.01, (v) => Math.round(v * 100) + '%')}
        ${slider('sfx', 'Effects', 0, 1, 0.01, (v) => Math.round(v * 100) + '%')}`,
      controls: `
        <div class="keys-table">
          <span><span class="kbd">${L('KeyW')}</span> <span class="kbd">${L('KeyA')}</span> <span class="kbd">${L('KeyS')}</span> <span class="kbd">${L('KeyD')}</span></span><span>Move (follows your keyboard layout)</span>
          <span><span class="kbd">SPACE</span> / <span class="kbd">WHEEL</span></span><span>Jump (hold for auto hop)</span>
          <span><span class="kbd">MOUSE</span></span><span>Look / air strafe</span>
          <span><span class="kbd">LMB</span> <span class="kbd">RMB</span></span><span>Slash / heavy stab</span>
          <span><span class="kbd">F</span></span><span>Inspect knife</span>
          <span><span class="kbd">R</span></span><span>Restart run</span>
          <span><span class="kbd">C</span></span><span>Teleport to last checkpoint</span>
          <span><span class="kbd">ESC</span> / <span class="kbd">P</span> / <span class="kbd">TAB</span></span><span>Pause & release mouse</span>
        </div>
        <div class="muted" style="margin-top:16px;line-height:1.5">HOW TO GAIN SPEED: jump, release ${L('KeyW')}, then hold ${L('KeyA')} while smoothly turning the mouse left. On the next jump switch to ${L('KeyD')} while turning right. Smooth, synced turns give the most speed.</div>`,
      touch: `
        ${seg('touchControls', 'Touch controls', [['auto', 'Auto'], ['on', 'On'], ['off', 'Off']])}
        ${slider('touchSensitivity', 'Touch look sensitivity', 0.3, 3, 0.05, (v) => (+v).toFixed(2))}
        ${toggle('autoStrafeTouch', 'Strafe assist', 'Automatically strafes toward the direction you turn while airborne')}`,
      data: `
        <div class="set-row"><label>Reset all progress<span class="hint">Deletes medals, items, credits and settings. Cannot be undone.</span></label><div class="set-ctl"><button class="btn danger small b-reset">${ICON.trash} RESET</button></div></div>
        <div class="set-row"><label>Restore default settings</label><div class="set-ctl"><button class="btn small b-defaults">RESTORE</button></div></div>
        <div class="muted" style="margin-top:14px">Progress is saved automatically${SDK.ok ? ' to your CrazyGames profile' : ' on this device'}.</div>`,
    };
    const tabs = [['gameplay', 'Gameplay', ICON.target], ['hud', 'HUD', ICON.eye], ['graphics', 'Graphics', ICON.monitor], ['audio', 'Audio', ICON.sound], ['controls', 'Controls', ICON.keyboard], ['touch', 'Touch', ICON.phone], ['data', 'Data', ICON.user]];
    this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar(fromPause ? 'pause' : 'menu', 'SETTINGS')}
        <div class="page" style="align-items:center">
          <div class="settings">
            <div class="panel side">${tabs.map(([k, t, ic]) => `<button class="tab ${k === tab ? 'active' : ''}" data-stab="${k}">${ic.replace('<svg', '<svg width="16" height="16"')} ${t}</button>`).join('')}</div>
            <div class="panel body scroll">${bodies[tab]}</div>
          </div>
        </div>
      </div>`);
    this.bindTopbar();
    this.on('[data-stab]', 'click', (e) => { this.setTab = e.currentTarget.dataset.stab; this.showSettings(from); });
    this.on('input[type=range]', 'input', (e) => {
      const k = e.target.dataset.key;
      s[k] = +e.target.value;
      const v = this.q(`[data-val="${k}"]`);
      if (v) {
        const fmts = { sensitivity: (x) => x.toFixed(2), touchSensitivity: (x) => x.toFixed(2), fov: (x) => x + '°', viewmodelFov: (x) => x + '°', hudScale: (x) => Math.round(x * 100) + '%' };
        v.textContent = (fmts[k] || ((x) => Math.round(x * 100) + '%'))(s[k]);
      }
      this.applySettings();
    });
    this.on('[data-toggle]', 'click', (e) => { const k = e.currentTarget.dataset.toggle; s[k] = !s[k]; e.currentTarget.classList.toggle('on', s[k]); this.applySettings(); });
    this.on('[data-seg]', 'click', (e) => {
      const k = e.currentTarget.dataset.seg;
      s[k] = e.currentTarget.dataset.v;
      this.applySettings(k === 'quality');
      this.showSettings(from);
    });
    this.on('[data-color]', 'click', (e) => { s.crosshairColor = e.currentTarget.dataset.color; this.applySettings(); this.showSettings(from); });
    this.on('.b-reset', 'click', (e) => {
      const btn = e.currentTarget;
      if (!btn.dataset.armed) {
        btn.dataset.armed = '1';
        btn.textContent = 'CLICK AGAIN TO ERASE';
        setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.innerHTML = `${ICON.trash} RESET`; } }, 3000);
        return;
      }
      Save.reset();
      location.reload();
    });
    this.on('.b-defaults', 'click', () => { Save.data.settings = { ...DEFAULT_SETTINGS }; this.applySettings(true); this.showSettings(from); });
  }

  applySettings(quality = false) {
    const s = Save.s;
    Audio.setVolumes({ master: s.master, music: s.music, sfx: s.sfx });
    this.hud.applySettings();
    if (quality) { this.game._autoQuality = null; this.game.applyQuality(); }
    Save.save();
  }
}

installStoreUI(UI);
