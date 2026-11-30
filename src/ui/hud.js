// In-game HUD: timer, splits, speedometer, keys overlay, stats, tips, popups.
import { formatTime, clamp } from '../core/rng.js';
import { Save } from '../core/save.js';
import { ICON } from './icons.js';

const TRICK_NAMES = [
  ['TWIRL', 'FLICK', 'ROLL'],
  ['DOUBLE TWIRL', 'AERIAL FLIP', 'CYCLONE'],
  ['TORNADO', 'SKY FLIP', 'HYPER SPIN', 'ZERO-G'],
];

function speedColor(v) {
  if (v < 260) return '#ffffff';
  if (v < 400) return '#7dffb0';
  if (v < 600) return '#36e2ff';
  if (v < 850) return '#9b7bff';
  if (v < 1200) return '#ff5ad8';
  return '#ff9a2a';
}

export class HUD {
  constructor(root, input) {
    this.root = root;
    this.input = input;
    root.innerHTML = `
      <div class="hud-flash"></div>
      <div class="crosshair"></div>
      <div class="hud-tl"><div class="mapname"></div><div class="mode"></div></div>
      <div class="hud-tr"><div class="hud-cp"></div><div class="hud-fps"></div></div>
      <div class="hud-top">
        <div class="hud-timer ready">READY</div>
        <div class="hud-sub"><span class="target"></span></div>
        <div class="hud-split"></div>
      </div>
      <div class="hud-tip hidden"></div>
      <div class="hud-center-msg"></div>
      <div class="hud-trick"></div>
      <div class="hud-streak"></div>
      <div class="hud-speed">
        <div class="gain"></div>
        <div class="num">0</div>
        <div class="unit">U/S</div>
        <div class="speed-gauge"><i></i></div>
      </div>
      <div class="hud-keys">
        <div class="k arr al">&#9664;</div><div class="k kw">W</div><div class="k arr ar">&#9654;</div>
        <div class="k ka">A</div><div class="k ks">S</div><div class="k kd">D</div>
        <div class="k space">SPACE</div>
      </div>
      <div class="hud-stats">
        <div class="r"><span>JUMPS</span><b class="s-jumps">0</b></div>
        <div class="r"><span>SYNC</span><b class="s-sync">0%</b></div>
        <div class="r"><span>CHIPS</span><b class="s-coins">0</b></div>
        <div class="r s-core-row"><span>CORES</span><b class="s-cores">0/3</b></div>
      </div>`;
    const q = (s) => root.querySelector(s);
    this.el = {
      flash: q('.hud-flash'), cross: q('.crosshair'), mapname: q('.mapname'), mode: q('.mode'), cp: q('.hud-cp'), fps: q('.hud-fps'),
      timer: q('.hud-timer'), target: q('.target'), split: q('.hud-split'), tip: q('.hud-tip'), center: q('.hud-center-msg'),
      trick: q('.hud-trick'), streak: q('.hud-streak'), gain: q('.gain'), num: q('.hud-speed .num'), gauge: q('.speed-gauge i'),
      keys: q('.hud-keys'), kw: q('.kw'), ka: q('.ka'), ks: q('.ks'), kd: q('.kd'), space: q('.space'), al: q('.al'), ar: q('.ar'),
      jumps: q('.s-jumps'), sync: q('.s-sync'), coins: q('.s-coins'), cores: q('.s-cores'), coreRow: q('.s-core-row'), stats: q('.hud-stats'),
    };
    this.last = {};
    this.lastSpeedShown = -1;
    this.gainTimer = 0;
    this.splitTimer = 0;
    this.currentTip = null;
    this.applySettings();
  }

  applySettings() {
    const s = Save.s;
    this.root.style.setProperty('--hud-scale', s.hudScale);
    this.el.keys.classList.toggle('hidden', !s.showKeys);
    this.el.fps.classList.toggle('hidden', !s.fpsCounter);
    this.renderCrosshair();
    const L = this.input.label.bind(this.input);
    this.el.kw.textContent = L('KeyW'); this.el.ka.textContent = L('KeyA'); this.el.ks.textContent = L('KeyS'); this.el.kd.textContent = L('KeyD');
  }

  renderCrosshair() {
    const s = Save.s, c = s.crosshairColor;
    const sh = 'filter: drop-shadow(0 0 2px rgba(0,0,0,.9));';
    let html = '';
    if (s.crosshair === 'cross') html = `<svg width="28" height="28" viewBox="0 0 28 28" style="${sh}"><path d="M14 4v7M14 17v7M4 14h7M17 14h7" stroke="${c}" stroke-width="2.2"/></svg>`;
    else if (s.crosshair === 'dot') html = `<svg width="10" height="10" style="${sh}"><circle cx="5" cy="5" r="3" fill="${c}"/></svg>`;
    else if (s.crosshair === 'circle') html = `<svg width="30" height="30" style="${sh}"><circle cx="15" cy="15" r="9" stroke="${c}" stroke-width="2" fill="none"/><circle cx="15" cy="15" r="1.6" fill="${c}"/></svg>`;
    this.el.cross.innerHTML = html;
  }

  setMap(name, modeLabel, cpCount, cores, endless) {
    this.el.mapname.textContent = name;
    this.el.mode.textContent = modeLabel;
    this.el.cp.innerHTML = cpCount > 0 ? Array.from({ length: cpCount }, () => '<i></i>').join('') : '';
    this.cpCount = cpCount;
    this.el.coreRow.classList.toggle('hidden', !cores);
    this.coreTotal = cores;
    this.endless = endless;
  }

  setTarget(html) { this.el.target.innerHTML = html || ''; }

  resetRun() {
    this.el.timer.textContent = this.endless ? '0 m' : 'READY';
    this.el.timer.classList.toggle('ready', !this.endless);
    this.el.cp.querySelectorAll('i').forEach(i => i.classList.remove('on'));
    this.el.split.classList.remove('show');
    this.el.streak.classList.remove('show');
    this.el.coins.textContent = '0';
    this.last = {};
  }

  onTimerStart() {
    this.el.timer.classList.remove('ready');
  }

  flash(color) {
    const f = this.el.flash;
    f.style.transition = 'none';
    f.style.background = color;
    f.style.opacity = '1';
    requestAnimationFrame(() => { f.style.transition = 'opacity .5s'; f.style.opacity = '0'; });
  }

  centerMsg(text, color = '#3dff8b') {
    const c = this.el.center;
    c.textContent = text;
    c.style.color = color;
    c.style.textShadow = `0 0 20px ${color}`;
    c.classList.remove('show');
    void c.offsetWidth;
    c.classList.add('show');
  }

  checkpoint(i, total, t, pb) {
    const icons = this.el.cp.querySelectorAll('i');
    for (let k = 0; k < icons.length; k++) icons[k].classList.toggle('on', k < i);
    this.centerMsg(`CHECKPOINT ${i}/${total}`);
    if (t != null) {
      const s = this.el.split;
      if (pb != null) {
        const d = t - pb;
        s.textContent = `${d <= 0 ? '−' : '+'}${formatTime(Math.abs(d))}`;
        s.className = 'hud-split show ' + (d <= 0 ? 'good' : 'bad');
      } else {
        s.textContent = formatTime(t);
        s.className = 'hud-split show neutral';
      }
      this.splitTimer = 2.5;
    }
  }

  coin(n) { this.el.coins.textContent = n; }
  core(n, total) { this.el.cores.textContent = `${n}/${total}`; this.centerMsg('HIDDEN CORE FOUND!', '#c77dff'); }

  trick(level, streak) {
    const names = TRICK_NAMES[clamp(level, 0, 2)];
    const t = this.el.trick;
    t.textContent = names[Math.floor(Math.random() * names.length)] + (streak > 2 ? `  ×${streak}` : '');
    t.classList.remove('show');
    void t.offsetWidth;
    t.classList.add('show');
  }

  trickName(name, streak = 0) {
    const t = this.el.trick;
    t.textContent = name + (streak > 2 ? `  ×${streak}` : '');
    t.classList.remove('show');
    void t.offsetWidth;
    t.classList.add('show');
  }

  tip(tip) {
    // phones get the touch wording from the first frame (not only after a tap)
    const touch = document.body.classList.contains('touch-mode') || (this.input.touch && this.input.touch.active) || (window.matchMedia && matchMedia('(pointer: coarse)').matches);
    const key = tip ? tip.text + (touch ? '|t' : '') : null;
    if (key === this.currentTipKey) return;
    this.currentTipKey = key;
    this.currentTip = tip;
    const el = this.el.tip;
    if (!tip) { el.classList.add('hidden'); return; }
    const L = (code) => this.input.label(code);
    const html = (touch && tip.touch ? tip.touch : tip.text)
      .replace(/\{JUMP\}/g, '<span class="kbd">JUMP</span>')
      .replace(/\{SPACE\}/g, '<span class="kbd">SPACE</span>')
      .replace(/\{W\}/g, `<span class="kbd">${L('KeyW')}</span>`)
      .replace(/\{A\}/g, `<span class="kbd">${L('KeyA')}</span>`)
      .replace(/\{S\}/g, `<span class="kbd">${L('KeyS')}</span>`)
      .replace(/\{D\}/g, `<span class="kbd">${L('KeyD')}</span>`);
    el.innerHTML = html;
    el.classList.remove('hidden');
  }

  update(game, dt) {
    const p = game.player, run = game.run, e = this.el;
    const speed = Math.round(p.horizontalSpeed());
    if (speed !== this.lastSpeedShown) {
      e.num.textContent = speed;
      e.num.style.color = speedColor(speed);
      e.gauge.style.transform = `scaleX(${clamp(speed / 1500, 0, 1).toFixed(3)})`; // compositor only, no layout
      this.lastSpeedShown = speed;
    }
    // gain since last jump
    if (game._lastHudJumps !== run.jumps) {
      if (game._lastHudJumps != null && run.jumps > 0 && this._prevJumpSpeed != null) {
        const d = Math.round(run.lastJumpSpeed - this._prevJumpSpeed);
        if (Math.abs(d) >= 1) {
          e.gain.textContent = (d > 0 ? '+' : '') + d;
          e.gain.className = 'gain ' + (d > 0 ? 'up' : 'down');
          this.gainTimer = 1.2;
        }
      }
      this._prevJumpSpeed = run.lastJumpSpeed;
      game._lastHudJumps = run.jumps;
    }
    if (this.gainTimer > 0) { this.gainTimer -= dt; if (this.gainTimer <= 0) e.gain.textContent = ''; }
    if (this.splitTimer > 0) { this.splitTimer -= dt; if (this.splitTimer <= 0) e.split.classList.remove('show'); }

    // timer / distance
    if (game.endless) {
      const m = game.endless.meters;
      if (this.last.m !== m) { e.timer.textContent = `${m} m`; this.last.m = m; }
    } else if (run.timer === 'running') {
      const ms = (game.tick - run.startTick) * 10 + game.acc * 1000;
      // ~30 text updates a second is plenty and keeps paint work off fast frames
      this.timerAcc = (this.timerAcc || 0) + dt;
      if (this.timerAcc >= 0.033) { this.timerAcc = 0; e.timer.textContent = formatTime(ms); }
    } else if (run.timer === 'ready' && this.last.timer !== 'ready') {
      e.timer.textContent = 'READY';
      e.timer.classList.add('ready');
    }
    this.last.timer = run.timer;

    // streak
    if (run.streak >= 3) {
      const txt = `HOP STREAK ×${run.streak}`;
      if (this.last.streak !== run.streak) {
        e.streak.textContent = txt;
        e.streak.classList.add('show');
        e.streak.classList.remove('bump'); void e.streak.offsetWidth; e.streak.classList.add('bump');
        this.last.streak = run.streak;
      }
    } else if (this.last.streak) {
      e.streak.classList.remove('show');
      this.last.streak = 0;
    }

    // stats
    if (this.last.jumps !== run.jumps) { e.jumps.textContent = run.jumps; this.last.jumps = run.jumps; }
    const sync = run.turnTicks > 30 ? Math.round(run.syncTicks / run.turnTicks * 100) : 0;
    if (this.last.sync !== sync) { e.sync.textContent = sync + '%'; this.last.sync = sync; }

    // keys
    if (Save.s.showKeys) {
      const inp = this.input;
      const ax = inp.moveAxes();
      e.kw.classList.toggle('on', ax.forward > 0.3);
      e.ks.classList.toggle('on', ax.forward < -0.3);
      e.ka.classList.toggle('on', ax.side < -0.3);
      e.kd.classList.toggle('on', ax.side > 0.3);
      e.space.classList.toggle('on', inp.jumpHeld());
      const dy = game.player.yaw - (this._lastYaw ?? game.player.yaw);
      this._lastYaw = game.player.yaw;
      e.al.classList.toggle('on', dy > 0.002);
      e.ar.classList.toggle('on', dy < -0.002);
    }
    if (Save.s.fpsCounter) e.fps.textContent = `${Math.round(game.fps)} FPS`;
  }
}
