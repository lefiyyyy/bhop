// Boot sequence: SDK init -> save load -> renderer/game -> first frame -> menu or onboarding.
import '@fontsource/barlow-semi-condensed/latin-500.css';
import '@fontsource/barlow-semi-condensed/latin-600.css';
import '@fontsource/barlow-semi-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource/lilita-one/latin-400.css';
import './ui/style.css';

import { SDK } from './core/sdk.js';
import { Save } from './core/save.js';
import { Input } from './core/input.js';
import { Economy } from './core/economy.js';
import { Store } from './core/store.js';
import { Audio } from './audio/audio.js';
import { UI } from './ui/ui.js';
import { Game } from './core/game.js';

const loadText = document.querySelector('.load-text');
const ldFill = document.querySelector('.ld-fill');
const ldSpeed = document.querySelector('.ld-speed b');
const ldTip = document.querySelector('.ld-tip');
const TIPS = [
  'Hold SPACE to keep hopping — never touch the ground',
  'In the air: hold A and turn left, hold D and turn right',
  'Release W in the air. Strafing is what builds speed',
  'Slash the glowing crystals for bonus credits',
  'Press Q to spin your knife, F to inspect it',
  'Win runs to earn chests — gold medals give better ones',
];
if (window.matchMedia && matchMedia('(pointer: coarse)').matches) {
  TIPS.splice(0, TIPS.length,
    'Hold JUMP to keep hopping — never touch the ground',
    'In the air, drag the stick left or right to carve and gain speed',
    'Drag the right side of the screen to look around',
    'Slash the glowing crystals for bonus credits',
    'Tap SPIN for knife routines',
    'Win runs to earn chests — gold medals give better ones');
  if (ldTip) ldTip.textContent = TIPS[0];
}
let tipI = 0;
const tipTimer = setInterval(() => { if (ldTip) { tipI = (tipI + 1) % TIPS.length; ldTip.textContent = TIPS[tipI]; } }, 1800);
let shown = 0, target = 0;
(function tickGauge() {
  shown += (target - shown) * 0.12;
  if (ldFill) ldFill.style.strokeDashoffset = String(252 * (1 - shown));
  if (ldSpeed) ldSpeed.textContent = Math.round(shown * 1000);
  if (document.getElementById('loading')) requestAnimationFrame(tickGauge);
  else clearInterval(tipTimer);
})();
function progress(p, text) {
  target = p;
  if (text && loadText) loadText.textContent = text;
}
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));
const DEBUG = /[?&]debug\b/.test(location.search);
const T0 = performance.now();
const mark = (label) => { if (DEBUG) console.log(`[boot] ${label}: ${Math.round(performance.now() - T0)}ms`); };

// Prevent page scroll / browser shortcuts from stealing game keys (CrazyGames common fixes)
window.addEventListener('keydown', (e) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
});
window.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
document.addEventListener('contextmenu', (e) => e.preventDefault());

// Uniform UI scale: menus and HUD are laid out at a 1280x720 reference and
// scaled to the screen; layout classes follow the *scaled* size.
function applyUIScale() {
  const w = window.innerWidth, h = window.innerHeight;
  let s = Math.min(w / 1280, h / 720);
  s = w >= h ? Math.max(0.6, Math.min(1.35, s)) : Math.max(0.5, Math.min(1, w / 760));
  const cw = w / s, ch = h / s;
  const root = document.documentElement, b = document.body;
  root.style.setProperty('--uiscale', s.toFixed(4));
  b.classList.toggle('compact', cw < 900 || ch < 560);
  b.classList.toggle('short', ch < 460);
  b.classList.toggle('h700', ch < 700);
  b.classList.toggle('lt1200', cw < 1200);
  b.classList.toggle('lt1050', cw < 1050);
  b.classList.toggle('lt1450', cw < 1450);
  b.classList.toggle('lt1320', cw < 1320 && cw >= 1200);
  b.classList.toggle('portrait', w < h && cw < 600);
}
applyUIScale();
window.addEventListener('resize', applyUIScale);
window.addEventListener('orientationchange', () => setTimeout(applyUIScale, 200));

async function boot() {
  progress(0.05, 'Connecting');
  await SDK.init();
  SDK.loadingStart();
  progress(0.2, 'Loading profile');
  Save.load();
  Store.ensure();
  const streak = Economy.checkLoginStreak();
  Economy.ensureMissions();
  await nextFrame();

  mark('sdk+save');
  progress(0.35, 'Starting engine');
  const canvas = document.getElementById('game');
  const input = new Input(canvas);
  const ui = new UI(input);
  let game;
  try {
    game = new Game(canvas, input, ui);
  } catch (e) {
    console.error(e);
    loadText.textContent = 'WebGL is not available on this device/browser.';
    SDK.loadingStop();
    return;
  }
  ui.setGame(game);
  window.__game = game; // handy for debugging in the console

  // audio + platform mute
  Audio.setVolumes({ master: Save.s.master, music: Save.s.music, sfx: Save.s.sfx });
  Audio.setPlatformMuted(!!SDK.settings.muteAudio);
  SDK.onSettings((st) => Audio.setPlatformMuted(!!st.muteAudio));
  const unlockAudio = () => {
    if (Audio.ensure()) {
      Audio.applyVolumes();
      Audio.playMusic(game.state === 'menu' ? 'menu' : 'run');
    }
  };
  window.addEventListener('pointerdown', unlockAudio, { capture: true });
  window.addEventListener('keydown', unlockAudio, { capture: true });

  mark('game created');
  progress(0.55, 'Building map');
  await nextFrame();
  game.setupMenuScene(ui.menuMapId());
  ui.restoreEquip();
  mark('menu scene built');
  progress(0.8, 'Compiling shaders');
  await nextFrame();
  game.precompile();
  game.render();
  mark('first render');
  progress(1, 'Ready');
  await new Promise(r => setTimeout(r, 450));

  // main loop
  let last = performance.now();
  // ?capture: expose internals and let a recorder step frames deterministically
  if (/[?&]capture\b/.test(location.search)) {
    window.__save = Save; window.__store = Store; window.__econ = Economy;
  }
  const loop = (now) => {
    if (window.__captureHold) { last = now; requestAnimationFrame(loop); return; }
    const dt = Math.max(0, (now - last) / 1000);
    last = now;
    try { game.frame(dt); } catch (e) { console.error(e); }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.state === 'play') ui.pause();
    if (document.hidden) Save.save(true);
  });
  window.addEventListener('beforeunload', () => Save.save(true));
  setInterval(() => Save.save(), 15000);

  SDK.loadingStop();
  const ld = document.getElementById('loading');
  ld.classList.add('fade');
  setTimeout(() => ld.remove(), 600);

  if (!Save.data.tutorialDone) {
    // new players land directly in the (skippable) training course
    ui.startMode({ type: 'tutorial', id: 'tutorial' });
    addSkipTraining(ui);
  } else {
    ui.showMenu();
    if (streak && Economy.canClaimStreak()) setTimeout(() => ui.showDailyReward(), 600);
  }
}

function addSkipTraining(ui) {
  const btn = document.createElement('button');
  btn.className = 'btn small skip-training';
  btn.textContent = 'SKIP TRAINING';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    Save.data.tutorialDone = true;
    Save.save(true);
    btn.remove();
    ui.showMenu();
  });
  document.getElementById('overlay').appendChild(btn);
  const check = setInterval(() => {
    if (ui.screen === 'menu' || ui.screen === 'finish' || Save.data.tutorialDone) { btn.remove(); clearInterval(check); return; }
    // only while actually playing: never over the pause screen or settings
    btn.style.display = ui.game && ui.game.state === 'play' ? '' : 'none';
  }, 150);
}

boot();
