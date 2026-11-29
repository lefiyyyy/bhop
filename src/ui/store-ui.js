// Menu shell (top navigation + wallet), home screen with offers, shop, Hop Pass,
// chest slots and reward reveals. Installed onto the UI class as a mixin.
import { Save } from '../core/save.js';
import { Economy, rankFor, xpForLevel } from '../core/economy.js';
import { Store, CHEST_TYPES, BUNDLES, CRATE_KEY_COST, SIGNATURE } from '../core/store.js';
import { Audio } from '../audio/audio.js';
import { SDK } from '../core/sdk.js';
import { MAPS, SURF_MAPS } from '../world/maps.js';
import { SKINS, RARITIES, CRATES, itemInfo, KNIFE_TYPES, WEAPONS, SHOP_PRICE } from '../view/items.js';
import { skinSwatchURL } from '../view/skins.js';
import { formatTime, formatNumber, todayKey } from '../core/rng.js';
import { ICON, itemSVG, crateSVG } from './icons.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let uid = 0;

const KEY_ICO = '<span class="key-ico"></span>';

export function chestSVG(type, id = ++uid) {
  const c = CHEST_TYPES[type] ? CHEST_TYPES[type].color : '#888';
  return `<svg viewBox="0 0 100 86" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="cb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#2a1a10"/></linearGradient>
    <linearGradient id="cl${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="${c}"/><stop offset="1" stop-color="#3a2410"/></linearGradient></defs>
    <path d="M10 40 L90 40 L86 80 Q50 86 14 80 Z" fill="url(#cb${id})" stroke="#1a0f08" stroke-width="2"/>
    <path d="M8 40 Q10 12 50 10 Q90 12 92 40 Z" fill="url(#cl${id})" stroke="#1a0f08" stroke-width="2"/>
    <rect x="44" y="34" width="12" height="18" rx="2" fill="#1a0f08"/><rect x="47" y="38" width="6" height="8" rx="1" fill="${c}"/>
    <path d="M22 14 L22 80 M78 14 L78 80" stroke="#1a0f08" stroke-width="4" opacity=".55"/>
  </svg>`;
}

function timeLeft(ms) {
  if (ms <= 0) return 'READY';
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), s = Math.floor((ms % 60000) / 1000);
  return h ? `${h}h ${m}m` : m ? `${m}m ${s}s` : `${s}s`;
}

function untilMidnight() {
  const now = new Date();
  const mid = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return mid - now;
}

function priceTag(n, cls = '') { return `<span class="price ${cls}"><span class="coin-ico"></span>${formatNumber(n)}</span>`; }

export function installStoreUI(UI) {
  const P = UI.prototype;

  // ------------------------------------------------------------ shell
  P.topbar = function (back = null, title = '') {
    const d = Save.data;
    Store.ensure();
    const r = rankFor(d.level);
    const pct = Math.min(100, d.xp / xpForLevel(d.level) * 100);
    const pend = Store.pending();
    const missions = Economy.ensureMissions().list.filter(m => !m.claimed && m.progress >= m.target).length + (Economy.canClaimStreak() ? 1 : 0);
    const badge = (n) => (n ? `<span class="badge">${n > 9 ? '9+' : n}</span>` : '');
    const cur = this.navActive || 'home';
    const nav = [
      ['home', 'PLAY', ICON.play], ['shop', 'SHOP', ICON.gift], ['crates', 'CRATES', ICON.crate], ['loadout', 'LOADOUT', ICON.knife],
      ['pass', 'HOP PASS', ICON.star], ['missions', 'MISSIONS', ICON.list],
    ];
    const navBadge = { shop: Store.deals().featured && !Store.deals().featured.bought ? '!' : 0, crates: (pend.freeCrate ? 1 : 0) + pend.tokens, pass: pend.pass, missions };
    return `
      <div class="topbar">
        ${back ? `<button class="btn ghost small back-btn" data-back="${back}">${ICON.back} BACK</button>${title ? `<div class="page-title title-sm">${title}</div>` : ''}` : `<div class="logo brand"><span class="l1">AIRSTRAFE</span></div>`}
        <nav class="mainnav">${nav.map(([k, label, ic]) => `<button class="navbtn ${cur === k ? 'on' : ''}" data-nav="${k}">${ic}<span>${label}</span>${navBadge[k] ? badge(navBadge[k]) : ''}</button>`).join('')}</nav>
        <div class="spacer"></div>
        <div class="wallet">
          <button class="chip coins-chip" data-nav="shop" title="Credits"><span class="coin-ico"></span><b class="coin-val">${formatNumber(d.coins)}</b><i class="plus">+</i></button>
          <button class="chip keys-chip" data-nav="packs" title="Keys">${KEY_ICO}<b class="key-val">${Store.keys}</b><i class="plus">+</i></button>
        </div>
        <div class="profile" title="${r.name}">
          <div class="rank-emblem" style="--rc:${r.color}"><span>${d.level}</span></div>
          <div class="info"><div class="rank-name" style="color:${r.color}">${r.name}</div><div class="xpbar"><i style="width:${pct}%"></i></div></div>
        </div>
        <button class="icon-btn b-settings" title="Settings">${ICON.gear}</button>
      </div>`;
  };

  P.refreshTopbar = function () {
    const tb = this.q('.topbar');
    if (!tb) return;
    const d = Save.data;
    const cv = tb.querySelector('.coin-val'); if (cv) cv.textContent = formatNumber(d.coins);
    const kv = tb.querySelector('.key-val'); if (kv) kv.textContent = Store.keys;
    const r = rankFor(d.level);
    const em = tb.querySelector('.rank-emblem');
    if (em) { em.style.setProperty('--rc', r.color); em.querySelector('span').textContent = d.level; }
    const xb = tb.querySelector('.xpbar i');
    if (xb) xb.style.width = Math.min(100, d.xp / xpForLevel(d.level) * 100) + '%';
  };

  P.bindTopbar = function () {
    this.on('.b-settings', 'click', () => this.showSettings(this.screen));
    this.on('[data-back]', 'click', (e) => {
      Audio.uiBack();
      const to = e.currentTarget.dataset.back;
      if (to === 'pause') this.showPause(); else this.showMenu();
    });
    this.on('[data-nav]', 'click', (e) => this.go(e.currentTarget.dataset.nav));
  };

  P.go = function (k) {
    if (k === 'home') this.showMenu();
    else if (k === 'shop') this.showShop('featured');
    else if (k === 'packs') this.showShop('packs');
    else if (k === 'crates') this.showCrates();
    else if (k === 'loadout') this.showLoadout();
    else if (k === 'pass') this.showPass();
    else if (k === 'missions') this.showMissions();
  };

  // ------------------------------------------------------------ home
  P.showMenu = function () {
    document.body.classList.remove('in-game');
    this.screen = 'menu';
    this.navActive = 'home';
    this.hudRoot.classList.add('hidden');
    this.touch.show(false);
    const g = this.game;
    if (g.state !== 'menu') { g.toMenu(); g.setupMenuScene(this.pickMenuMap()); }
    g.showViewmodelInMenu = !this.compact();
    g.viewmodel.setShowcase(!this.compact());
    this.restoreEquip();
    const d = Save.data;
    const dd = d.daily.day === todayKey() ? d.daily : { best: null, rewarded: false };
    const eq = Economy.equippedItem('knife');
    const ei = eq ? itemInfo(eq.item) : null;
    const nextMap = this.nextCampaignMap();
    const shop = Store.deals();
    const f = shop.featured;
    const fi = itemInfo(f.item);
    const chests = Store.chests();
    const passTier = Store.passTier();
    const nextReward = Store.passReward(Math.min(Store.PASS_TIERS, passTier + 1));
    const freeReady = Economy.freeCrateReady();
    const missions = Economy.ensureMissions();
    const misDone = missions.list.filter(m => m.progress >= m.target).length;
    const claimable = missions.list.filter(m => !m.claimed && m.progress >= m.target).length;
    this.html(`
      <div class="screen home">
        <div class="backdrop home-shade"></div>
        ${this.topbar()}
        <div class="home-grid">
          <section class="home-left">
            <button class="play-btn b-play">${ICON.play}<div>${d.tutorialDone ? 'PLAY' : 'START TRAINING'}<small>${d.tutorialDone ? (nextMap ? 'NEXT: ' + esc(nextMap.name.toUpperCase()) : 'CAMPAIGN') : 'LEARN TO BHOP IN 2 MINUTES'}</small></div></button>
            <div class="mode-grid">
              <button class="mode-card b-campaign" style="--mc:#36e2ff">${ICON.target.replace('<svg', '<svg class="ico"')}<h3>CAMPAIGN</h3><div class="meta">${this.totalStars()} / 48 ★</div></button>
              <button class="mode-card b-surf" style="--mc:#ff3df0">${ICON.wave.replace('<svg', '<svg class="ico"')}<h3>SURF</h3><div class="meta">${SURF_MAPS.filter(m => (d.maps[m.id] || {}).completions).length} / ${SURF_MAPS.length} cleared</div></button>
              <button class="mode-card b-endless" style="--mc:#3dff8b">${ICON.infinity.replace('<svg', '<svg class="ico"')}<h3>ENDLESS</h3><div class="meta">BEST ${formatNumber(d.endless.best)} m</div></button>
              <button class="mode-card b-daily" style="--mc:#ffcc33">${ICON.calendar.replace('<svg', '<svg class="ico"')}<h3>DAILY RUN</h3><div class="meta">${dd.rewarded ? 'BEST ' + formatTime(dd.best) : '+500 BONUS'}</div></button>
            </div>
            <button class="mission-strip b-missions">${ICON.list}<span>DAILY MISSIONS <b>${misDone}/3</b></span>${claimable ? `<em class="claim-pill">CLAIM ${claimable}</em>` : '<em class="muted">resets ' + timeLeft(untilMidnight()) + '</em>'}</button>
          </section>
          <section class="home-center">
            ${ei ? `<div class="showcase-tag"><div class="rar" style="color:${ei.rarity.color}">${ei.rarity.name}</div><div class="nm">${esc(ei.skinName)}</div><div class="wp">${esc(ei.weaponName)}</div>
              <div class="showcase-actions"><button class="btn small b-loadout">${ICON.knife} LOADOUT</button><button class="btn small ghost b-insp">${ICON.eye} INSPECT</button></div></div>` : ''}
          </section>
          <section class="home-right">
            <button class="offer deal b-deal" style="--rc:${fi.rarity.color}">
              <div class="offer-head"><span class="tagline">DEAL OF THE DAY</span><span class="timer" data-until="${Date.now() + untilMidnight()}">${timeLeft(untilMidnight())}</span></div>
              <div class="deal-body">
                <div class="deal-art">${itemSVG(fi.weapon, skinSwatchURL(fi.skin), ++uid)}<span class="off">-${f.off}%</span></div>
                <div class="deal-info"><div class="rar" style="color:${fi.rarity.color}">${fi.rarity.name}</div><div class="nm">${esc(fi.skinName)}</div><div class="wp">${esc(fi.weaponName)}</div>
                <div class="prices">${f.bought ? '<b class="owned">OWNED</b>' : `<s>${formatNumber(f.base)}</s>${priceTag(f.price)}`}</div></div>
              </div>
            </button>
            <div class="offer chests">
              <div class="offer-head"><span class="tagline">CHESTS</span><span class="muted small">Win runs to earn chests</span></div>
              <div class="chest-row">${chests.map((c, i) => this.chestSlot(c, i)).join('')}</div>
            </div>
            <div class="offer-row">
              <button class="offer mini b-free ${freeReady ? 'ready' : ''}">${crateSVG('#4ade80', 'fc' + (++uid))}<div><div class="tagline">SUPPLY DROP</div><b>${freeReady ? 'FREE NOW' : timeLeft(Economy.freeCrateRemaining())}</b></div></button>
              <button class="offer mini b-pass ${Store.passClaimable() ? 'ready' : ''}"><div class="pass-ring" style="--p:${Store.passProgress() * 100}%"><span>${passTier}</span></div><div><div class="tagline">HOP PASS</div><b>${Store.passClaimable() ? 'CLAIM ' + Store.passClaimable() : esc(nextReward.label)}</b></div></button>
            </div>
          </section>
        </div>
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
    this.on('.b-insp', 'click', () => { this.game.viewmodel.inspect(); Audio.drawSound(); });
    this.on('.b-missions', 'click', () => this.showMissions());
    this.on('.b-deal', 'click', () => this.showShop('featured'));
    this.on('.b-free', 'click', () => this.showCrates());
    this.on('.b-pass', 'click', () => this.showPass());
    this.bindChests();
    this.startTimers();
  };

  P.compact = function () { return window.innerWidth < 900 || window.innerHeight < 520; };

  P.chestSlot = function (c, i) {
    if (!c) return `<div class="chest-slot empty"><span>EMPTY</span></div>`;
    const T = CHEST_TYPES[c.type];
    const rem = c.state === 'unlocking' ? c.unlockAt - Date.now() : 0;
    const label = c.state === 'ready' ? 'OPEN' : c.state === 'unlocking' ? timeLeft(rem) : 'TAP TO UNLOCK';
    return `<button class="chest-slot ${c.state}" data-chest="${i}" style="--cc:${T.color}">
      <div class="chest-art">${chestSVG(c.type)}</div>
      <div class="chest-lbl" ${c.state === 'unlocking' ? `data-until="${c.unlockAt}"` : ''}>${label}</div>
    </button>`;
  };

  P.bindChests = function () {
    this.on('[data-chest]', 'click', (e) => this.chestModal(+e.currentTarget.dataset.chest));
  };

  // live countdowns on the current screen
  P.startTimers = function () {
    clearInterval(this._timer);
    this._timer = setInterval(() => {
      if (!this.root.isConnected) return;
      for (const el of this.root.querySelectorAll('[data-until]')) {
        const ms = +el.dataset.until - Date.now();
        el.textContent = timeLeft(ms);
        if (ms <= 0 && el.classList.contains('chest-lbl')) { this.refreshScreen(); return; }
      }
    }, 1000);
  };

  P.refreshScreen = function () {
    if (this.screen === 'menu') this.showMenu();
    else if (this.screen === 'shop') this.showShop(this.shopTab);
  };

  // ------------------------------------------------------------ chests
  P.chestModal = function (i) {
    const c = Store.chests()[i];
    if (!c) return;
    const T = CHEST_TYPES[c.type];
    const anyUnlocking = Store.chests().some(x => x && x.state === 'unlocking');
    const wrap = document.createElement('div');
    wrap.className = 'modal-wrap';
    const skip = Store.skipCost(i);
    wrap.innerHTML = `
      <div class="modal panel chest-modal" style="--cc:${T.color}">
        <div class="chest-big">${chestSVG(c.type)}</div>
        <h2 style="color:${T.color}">${T.name.toUpperCase()}</h2>
        <div class="chest-odds">
          <span><span class="coin-ico"></span>${T.credits[0]}–${T.credits[1]}</span>
          <span>${KEY_ICO}${T.keys[0]}–${T.keys[1]}</span>
          ${T.crate ? `<span>${ICON.crate} ${Math.round(T.crate * 100)}% crate</span>` : ''}
          <span>${ICON.knife} ${Math.round(T.skin * 100)}% skin</span>
        </div>
        <div class="actions">
          ${c.state === 'ready' ? '<button class="btn gold big b-open">OPEN CHEST</button>' : ''}
          ${c.state === 'locked' && !anyUnlocking ? `<button class="btn primary b-start">START UNLOCK · ${timeLeft(T.time)}</button>` : ''}
          ${c.state === 'locked' && anyUnlocking ? '<div class="muted">Another chest is unlocking. Open it first or skip with keys.</div>' : ''}
          ${c.state !== 'ready' ? `<button class="btn gold b-skip" ${Store.keys >= skip ? '' : 'disabled'}>OPEN NOW · ${skip} ${KEY_ICO}</button>` : ''}
          <button class="btn ghost b-close">CLOSE</button>
        </div>
      </div>`;
    document.getElementById('app').appendChild(wrap);
    const close = () => wrap.remove();
    wrap.querySelector('.b-close').addEventListener('click', close);
    const open = (skipNow) => {
      const out = Store.openChest(i, skipNow);
      close();
      if (!out) { Audio.error(); return; }
      Audio.coinsBurst();
      this.rewardModal(`${T.name.toUpperCase()} OPENED`, out, T.color);
    };
    const bo = wrap.querySelector('.b-open'); if (bo) bo.addEventListener('click', () => open(false));
    const bs = wrap.querySelector('.b-skip'); if (bs) bs.addEventListener('click', () => open(true));
    const st = wrap.querySelector('.b-start'); if (st) st.addEventListener('click', () => { Store.startUnlock(i); Audio.uiClick(); close(); this.refreshScreen(); });
  };

  // generic reward reveal: credits, keys, crate tokens and items
  P.rewardModal = function (title, out, color = '#ffcc33') {
    const items = (out.items || []).filter(Boolean);
    const wrap = document.createElement('div');
    wrap.className = 'modal-wrap reward-wrap';
    const best = items.reduce((a, e) => Math.max(a, itemInfo(e.item).rarityIndex), -1);
    const rc = best >= 0 ? RARITIES[best].color : color;
    wrap.innerHTML = `
      <div class="reveal" style="--rc:${rc}">
        <div class="rays"></div>
        <h2 style="color:${color};text-shadow:0 0 26px ${color}">${title}</h2>
        <div class="reward-grid">
          ${out.credits ? `<div class="rw-card"><span class="coin-ico big"></span><b>+${formatNumber(out.credits)}</b><small>CREDITS</small></div>` : ''}
          ${out.keys ? `<div class="rw-card"><span class="key-ico big"></span><b>+${out.keys}</b><small>KEYS</small></div>` : ''}
          ${Object.entries(out.tokens || {}).map(([k, n]) => `<div class="rw-card">${crateSVG(CRATES.find(c => c.id === k).color, 'rt' + (++uid))}<b>+${n}</b><small>${esc(CRATES.find(c => c.id === k).name.toUpperCase())}</small></div>`).join('')}
          ${items.map(e => this.itemCard(e, { noEq: true })).join('')}
        </div>
        <div class="actions" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          ${items.length === 1 ? '<button class="btn primary b-eq">EQUIP</button>' : ''}
          <button class="btn gold b-collect">COLLECT</button>
        </div>
      </div>`;
    document.getElementById('app').appendChild(wrap);
    Audio.reveal(Math.max(2, best));
    if (best >= 4) SDK.happytime();
    if (items.length === 1) { this.game.showViewmodelInMenu = true; this.previewItem(items[0].item); }
    const done = () => { wrap.remove(); this._equipKey = null; this.restoreEquip(); this.refreshScreen(); this.refreshTopbar(); };
    wrap.querySelector('.b-collect').addEventListener('click', () => { Audio.coinsBurst(); done(); });
    const eqb = wrap.querySelector('.b-eq');
    if (eqb) eqb.addEventListener('click', () => { Economy.equip(items[0].uid); this.toast('Equipped!', 'good', ICON.check); done(); });
  };

  // two-click purchase confirmation on a button
  P.confirmBuy = function (btn, label, fn) {
    if (!btn.dataset.armed) {
      btn.dataset.armed = '1';
      const old = btn.innerHTML;
      btn.innerHTML = `CONFIRM ${label}`;
      btn.classList.add('armed');
      setTimeout(() => { if (btn.isConnected && btn.dataset.armed) { delete btn.dataset.armed; btn.innerHTML = old; btn.classList.remove('armed'); } }, 3000);
      Audio.uiClick();
      return;
    }
    delete btn.dataset.armed;
    fn();
  };

  // ------------------------------------------------------------ shop
  P.showShop = function (tab = 'featured') {
    this.screen = 'shop';
    this.navActive = 'shop';
    this.shopTab = tab;
    this.game.showViewmodelInMenu = false;
    const shop = Store.deals();
    const tabs = [['featured', 'FEATURED'], ['deals', 'DAILY DEALS'], ['skins', 'SKINS'], ['packs', 'KEYS & PACKS']];
    let body = '';
    if (tab === 'featured') body = this.shopFeatured(shop);
    else if (tab === 'deals') body = this.shopDeals(shop);
    else if (tab === 'skins') body = this.shopSkins();
    else body = this.shopPacks();
    this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="page-head">
            <div class="tabs">${tabs.map(([k, l]) => `<button class="tab ${k === tab ? 'active' : ''}" data-stab="${k}">${l}</button>`).join('')}</div>
            <div style="flex:1"></div>
            <span class="muted small">Refreshes in <b class="timer" data-until="${Date.now() + untilMidnight()}">${timeLeft(untilMidnight())}</b></span>
          </div>
          <div class="scroll shop-body" style="flex:1">${body}</div>
        </div>
      </div>`);
    this.bindTopbar();
    this.on('[data-stab]', 'click', (e) => this.showShop(e.currentTarget.dataset.stab));
    this.on('[data-buydeal]', 'click', (e) => {
      const k = e.currentTarget.dataset.buydeal;
      const deal = k === 'featured' ? shop.featured : shop.deals[+k];
      this.confirmBuy(e.currentTarget, formatNumber(deal.price), () => {
        const entry = Store.buyDeal(k === 'featured' ? 'featured' : +k);
        if (!entry) { Audio.error(); this.toast('Not enough credits — finish runs and open chests to earn more', 'info'); return; }
        Audio.gem(); this.rewardModal('PURCHASED', { items: [entry] });
      });
    });
    this.on('[data-buyskin]', 'click', (e) => {
      const item = e.currentTarget.dataset.buyskin;
      this.confirmBuy(e.currentTarget, formatNumber(Store.priceOf(item)), () => {
        const entry = Store.buySkin(item);
        if (!entry) { Audio.error(); this.toast('Not enough credits', 'info'); return; }
        Audio.gem(); this.rewardModal('PURCHASED', { items: [entry] });
      });
    });
    this.on('[data-bundle]', 'click', (e) => {
      const b = BUNDLES.find(x => x.id === e.currentTarget.dataset.bundle);
      this.confirmBuy(e.currentTarget, formatNumber(b.price), () => {
        const out = Store.buyBundle(b.id);
        if (!out) { Audio.error(); this.toast('Not enough credits', 'info'); return; }
        Audio.gem(); this.rewardModal(b.name.toUpperCase(), out, b.color);
      });
    });
    this.on('[data-knife]', 'click', (e) => { this.shopKnife = e.currentTarget.dataset.knife; this.showShop('skins'); });
    this.on('.b-refresh', 'click', (e) => {
      this.confirmBuy(e.currentTarget, formatNumber(Store.refreshCost()), () => {
        if (Store.refreshDeals()) { Audio.purchase(); this.showShop('deals'); } else { Audio.error(); this.toast('Not enough credits', 'info'); }
      });
    });
    this.on('[data-preview]', 'click', (e) => { const it = e.currentTarget.dataset.preview; this.previewModal(it); });
    this.startTimers();
  };

  P.dealCard = function (deal, key, big = false) {
    const i = itemInfo(deal.item);
    return `<div class="shop-card ${big ? 'big' : ''} ${i.rarity.id}" style="--rc:${i.rarity.color}">
      <button class="shop-art" data-preview="${deal.item}">${itemSVG(i.weapon, skinSwatchURL(i.skin), ++uid)}<span class="off">-${deal.off}%</span>${SKINS[i.skin].fx ? '<span class="fx-tag">ANIMATED</span>' : ''}</button>
      <div class="shop-info"><div class="rar" style="color:${i.rarity.color}">${i.rarity.name}</div><div class="nm">${esc(i.skinName)}</div><div class="wp">${esc(i.weaponName)}</div></div>
      <div class="shop-buy">${deal.bought ? '<b class="owned">OWNED</b>' : `<s>${formatNumber(deal.base)}</s><button class="btn gold small" data-buydeal="${key}">${priceTag(deal.price)}</button>`}</div>
    </div>`;
  };

  P.shopFeatured = function (shop) {
    const starter = BUNDLES.find(b => b.id === 'starter');
    const f = shop.featured;
    const fi = itemInfo(f.item);
    const sig = SIGNATURE.slice(0, 6).map(s => `${KNIFE_TYPES[SIGNATURE.indexOf(s) % KNIFE_TYPES.length]}:${s}`);
    return `
      <div class="featured-grid">
        <div class="hero-offer" style="--rc:${fi.rarity.color}">
          <div class="hero-label">DEAL OF THE DAY · SIGNATURE FINISH</div>
          <button class="hero-art" data-preview="${f.item}">${itemSVG(fi.weapon, skinSwatchURL(fi.skin), ++uid)}<span class="off big">-${f.off}%</span></button>
          <div class="hero-meta"><div><div class="rar" style="color:${fi.rarity.color}">${fi.rarity.name} · ANIMATED · AURA</div><h3>${esc(fi.skinName)}</h3><div class="wp">${esc(fi.weaponName)}</div></div>
          <div class="hero-buy">${f.bought ? '<b class="owned">OWNED</b>' : `<s>${formatNumber(f.base)}</s><button class="btn gold big" data-buydeal="featured">${priceTag(f.price)}</button>`}</div></div>
        </div>
        <div class="side-offers">
          ${Store.bundleAvailable(starter) ? this.bundleCard(starter) : this.bundleCard(BUNDLES.find(b => b.id === 'apex3'))}
          ${this.bundleCard(BUNDLES.find(b => b.id === 'keys15'))}
        </div>
      </div>
      <h3 class="section-title">SIGNATURE COLLECTION <span class="muted small">animated finishes · auras · custom trails</span></h3>
      <div class="shop-grid">${sig.map(it => this.skinCard(it)).join('')}</div>
      <h3 class="section-title">TODAY'S DEALS</h3>
      <div class="shop-grid">${shop.deals.map((d, k) => this.dealCard(d, k)).join('')}</div>`;
  };

  P.shopDeals = function (shop) {
    return `<div class="shop-grid wide">${this.dealCard(shop.featured, 'featured', true)}${shop.deals.map((d, k) => this.dealCard(d, k, true)).join('')}</div>
      <div class="refresh-row"><button class="btn b-refresh">${ICON.refresh} NEW DEALS · ${priceTag(Store.refreshCost())}</button><span class="muted small">Deals also refresh every day at midnight.</span></div>`;
  };

  P.skinCard = function (item) {
    const i = itemInfo(item);
    const owned = Store.owns(item);
    return `<div class="shop-card ${i.rarity.id}" style="--rc:${i.rarity.color}">
      <button class="shop-art" data-preview="${item}">${itemSVG(i.weapon, skinSwatchURL(i.skin), ++uid)}${SKINS[i.skin].fx ? '<span class="fx-tag">ANIMATED</span>' : ''}</button>
      <div class="shop-info"><div class="rar" style="color:${i.rarity.color}">${i.rarity.name}</div><div class="nm">${esc(i.skinName)}</div><div class="wp">${esc(i.weaponName)}</div></div>
      <div class="shop-buy">${owned ? '<b class="owned">OWNED</b>' : `<button class="btn small ${i.rarityIndex >= 4 ? 'gold' : ''}" data-buyskin="${item}">${priceTag(SHOP_PRICE[i.rarity.id])}</button>`}</div>
    </div>`;
  };

  P.shopSkins = function () {
    const knife = this.shopKnife || 'tactical';
    const items = Object.keys(SKINS).map(s => `${knife}:${s}`).sort((a, b) => itemInfo(b).rarityIndex - itemInfo(a).rarityIndex);
    return `<div class="tabs sub">${KNIFE_TYPES.map(k => `<button class="tab ${k === knife ? 'active' : ''}" data-knife="${k}">${esc(WEAPONS[k].name.toUpperCase())}</button>`).join('')}</div>
      <div class="shop-grid">${items.map(it => this.skinCard(it)).join('')}</div>`;
  };

  P.bundleCard = function (b) {
    const avail = Store.bundleAvailable(b);
    const save = Math.round((1 - b.price / b.value) * 100);
    const c = b.contents;
    const icons = [
      c.keys ? `<span class="bi">${KEY_ICO}×${c.keys}</span>` : '',
      ...Object.entries(c.tokens || {}).map(([k, n]) => `<span class="bi">${crateSVG(CRATES.find(x => x.id === k).color, 'bc' + (++uid))}×${n}</span>`),
      c.skinMin ? `<span class="bi">${ICON.knife} ${c.skinMin.toUpperCase()}+</span>` : '',
    ].join('');
    return `<div class="bundle-card" style="--bc:${b.color}">
      ${b.tag ? `<span class="bundle-tag">${b.tag}</span>` : ''}
      <h3>${esc(b.name)}</h3>
      <div class="bundle-icons">${icons}</div>
      <p>${esc(b.desc)}</p>
      <div class="bundle-buy">${save > 0 ? `<span class="save">SAVE ${save}%</span>` : ''}${avail ? `<button class="btn gold" data-bundle="${b.id}">${priceTag(b.price)}</button>` : '<b class="owned">PURCHASED</b>'}</div>
    </div>`;
  };

  P.shopPacks = function () {
    return `<div class="bundle-grid">${BUNDLES.map(b => this.bundleCard(b)).join('')}</div>`;
  };

  // full-screen 3D preview of an item before buying
  P.previewModal = function (item) {
    const i = itemInfo(item);
    const prevScreen = this.screen;
    this.game.showViewmodelInMenu = true;
    this.game.viewmodel.setShowcase(true);
    this.previewItem(item);
    const wrap = document.createElement('div');
    wrap.className = 'preview-wrap';
    wrap.innerHTML = `<div class="preview-panel" style="--rc:${i.rarity.color}">
      <div class="rar" style="color:${i.rarity.color}">${i.rarity.name}${SKINS[i.skin].fx ? ' · ANIMATED' : ''}${SKINS[i.skin].aura ? ' · AURA' : ''}</div>
      <h2>${esc(i.skinName)}</h2><div class="wp">${esc(i.weaponName)}</div>
      <div class="actions"><button class="btn b-spin">${ICON.refresh} SPIN</button><button class="btn b-insp">${ICON.eye} INSPECT</button><button class="btn ghost b-back">${ICON.back} BACK</button></div>
    </div>`;
    document.getElementById('app').appendChild(wrap);
    this.root.classList.add('dimmed');
    wrap.querySelector('.b-spin').addEventListener('click', () => { this.game.viewmodel.spin(); Audio.trick(1); });
    wrap.querySelector('.b-insp').addEventListener('click', () => { this.game.viewmodel.inspect(); Audio.drawSound(); });
    wrap.querySelector('.b-back').addEventListener('click', () => {
      wrap.remove();
      this.root.classList.remove('dimmed');
      this._equipKey = null;
      this.restoreEquip();
      this.game.showViewmodelInMenu = prevScreen === 'menu';
    });
  };

  // ------------------------------------------------------------ hop pass
  P.showPass = function () {
    this.screen = 'pass';
    this.navActive = 'pass';
    this.game.showViewmodelInMenu = false;
    const tier = Store.passTier();
    const s = Store.ensure();
    const cards = [];
    for (let t = 1; t <= Store.PASS_TIERS; t++) {
      const r = Store.passReward(t);
      const claimed = s.pass.claimed[t];
      const unlocked = t <= tier;
      let art = '';
      if (r.kind === 'credits') art = '<span class="coin-ico big"></span>';
      else if (r.kind === 'keys') art = '<span class="key-ico big"></span>';
      else if (r.kind === 'token') art = crateSVG(CRATES.find(c => c.id === r.crate).color, 'pt' + t);
      else { const ii = itemInfo(r.item); art = itemSVG(ii.weapon, skinSwatchURL(ii.skin), ++uid); }
      const rc = r.kind === 'item' ? itemInfo(r.item).rarity.color : r.kind === 'token' ? '#38bdf8' : r.kind === 'keys' ? '#ffcc33' : '#9aa7b4';
      cards.push(`<div class="pass-card ${unlocked ? 'unlocked' : ''} ${claimed ? 'claimed' : ''} ${r.kind === 'item' ? 'big' : ''}" style="--rc:${rc}">
        <div class="pt">${t}</div><div class="pa">${art}</div><div class="pl">${esc(r.label)}</div>
        ${claimed ? `<div class="pc">${ICON.check}</div>` : unlocked ? `<button class="btn gold small" data-claim="${t}">CLAIM</button>` : `<div class="plock">${ICON.lock}</div>`}
      </div>`);
    }
    this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="pass-head">
            <div><div class="tagline">SEASON 1 · VELOCITY</div><h2>HOP PASS</h2><div class="muted">Earn pass XP from every run. Every tier gives a free reward; tiers 10, 20, 30 and 40 unlock signature knives.</div></div>
            <div class="pass-progress"><div class="pass-ring big" style="--p:${Store.passProgress() * 100}%"><span>${tier}</span></div><div><b>TIER ${tier} / ${Store.PASS_TIERS}</b><div class="muted small">${Math.round(Store.passProgress() * Store.PASS_XP)} / ${Store.PASS_XP} XP to next tier</div>
            ${Store.passClaimable() > 1 ? '<button class="btn gold small b-claimall">CLAIM ALL</button>' : ''}</div></div>
          </div>
          <div class="pass-track scroll-x">${cards.join('')}</div>
        </div>
      </div>`);
    this.bindTopbar();
    const claim = (t) => {
      const r = Store.claimPass(t);
      if (!r) return null;
      return r;
    };
    this.on('[data-claim]', 'click', (e) => {
      const r = claim(+e.currentTarget.dataset.claim);
      if (!r) return;
      Audio.gem();
      if (r.kind === 'item') this.rewardModal('PASS REWARD', { items: [r.entry] });
      else this.rewardModal('PASS REWARD', r.kind === 'credits' ? { credits: r.n } : r.kind === 'keys' ? { keys: r.n } : { tokens: { [r.crate]: r.n } });
      this.showPass();
    });
    this.on('.b-claimall', 'click', () => {
      const out = { credits: 0, keys: 0, tokens: {}, items: [] };
      for (let t = 1; t <= tier; t++) {
        const r = claim(t);
        if (!r) continue;
        if (r.kind === 'credits') out.credits += r.n;
        else if (r.kind === 'keys') out.keys += r.n;
        else if (r.kind === 'token') out.tokens[r.crate] = (out.tokens[r.crate] || 0) + r.n;
        else out.items.push(r.entry);
      }
      Audio.gem();
      this.showPass();
      this.rewardModal('PASS REWARDS', out);
    });
    const track = this.q('.pass-track');
    const cur = track && track.children[Math.max(0, tier - 2)];
    if (cur) track.scrollLeft = cur.offsetLeft - 20;
  };

  // ------------------------------------------------------------ crates (keys + tokens)
  P.showCrates = function () {
    this.screen = 'crates';
    this.navActive = 'crates';
    this.game.showViewmodelInMenu = false;
    const d = Save.data;
    const s = Store.ensure();
    const cards = CRATES.map((c, i) => {
      const free = c.free;
      const ready = free ? Economy.freeCrateReady() : d.coins >= c.price;
      const remaining = free ? Economy.freeCrateRemaining() : 0;
      const odds = RARITIES.filter(r => c.weights[r.id] > 0).map(r => `<div><span style="color:${r.color}">${r.name}</span><span>${c.weights[r.id]}%</span></div>`).join('');
      const tokens = s.tokens[c.id] || 0;
      const kc = CRATE_KEY_COST[c.id];
      return `<div class="crate-card" style="--cc:${c.color};animation-delay:${i * 60}ms">
        ${tokens ? `<span class="token-badge">×${tokens} OWNED</span>` : ''}
        <div class="crate-art"><div class="glow"></div>${crateSVG(c.color, 'c' + i)}</div>
        <h3>${c.name}</h3>
        <p>${c.desc}</p>
        <div class="odds">${odds}</div>
        <div class="crate-buttons">
          ${tokens ? `<button class="btn primary" data-open="${c.id}" data-method="token">OPEN · OWNED</button>` : ''}
          ${free ? `<button class="btn good" data-open="${c.id}" data-method="free" ${ready ? '' : 'disabled'}>${ready ? 'OPEN FREE' : `READY IN <span data-until="${Date.now() + remaining}">${timeLeft(remaining)}</span>`}</button>` : `<button class="btn gold" data-open="${c.id}" data-method="credits" ${ready ? '' : 'disabled'}>${priceTag(c.price)}</button>`}
          ${kc ? `<button class="btn" data-open="${c.id}" data-method="keys" ${Store.keys >= kc ? '' : 'disabled'}>${kc} ${KEY_ICO}</button>` : ''}
        </div>
      </div>`;
    }).join('');
    this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="page-head"><span class="sub">Every crate can be opened with credits or keys. Earn both by playing — no real money, ever.</span></div>
          <div class="scroll" style="flex:1"><div class="crate-grid">${cards}</div></div>
        </div>
      </div>`);
    this.bindTopbar();
    this.on('[data-open]', 'click', (e) => this.openCrate(e.currentTarget.dataset.open, e.currentTarget.dataset.method));
    this.startTimers();
  };
}
