// Boot sequence: SDK init -> save load -> renderer/game -> first frame -> menu or onboarding.
import '@fontsource/rajdhani/latin-500.css';
import '@fontsource/rajdhani/latin-600.css';
import '@fontsource/rajdhani/latin-700.css';
import '@fontsource/orbitron/latin-700.css';
import '@fontsource/orbitron/latin-800.css';
import '@fontsource/orbitron/latin-900.css';
import './ui/style.css';

import { SDK } from './core/sdk.js';
import { Save } from './core/save.js';
import { Input } from './core/input.js';
import { Economy } from './core/economy.js';
import { Store } from './core/store.js';
import { Audio } from './audio/audio.js';
import { UI } from './ui/ui.js';
import { Game } from './core/game.js';

const loadBar = document.querySelector('.load-bar i');
const loadText = document.querySelector('.load-text');
function progress(p, text) {
  if (loadBar) loadBar.style.width = `${Math.round(p * 100)}%`;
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
  progress(0.55, 'Building world');
  await nextFrame();
  game.setupMenuScene(ui.pickMenuMap());
  mark('menu scene built');
  progress(0.8, 'Compiling shaders');
  await nextFrame();
  game.renderer.compile(game.scene, game.camera);
  game.render();
  mark('first render');
  progress(1, 'Ready');

  // main loop
  let last = performance.now();
  const loop = (now) => {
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
  btn.className = 'btn ghost small';
  btn.textContent = 'SKIP TRAINING';
  btn.style.cssText = 'position:absolute;right:18px;top:52px;z-index:40;';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    Save.data.tutorialDone = true;
    Save.save(true);
    btn.remove();
    ui.showMenu();
  });
  document.getElementById('app').appendChild(btn);
  const check = setInterval(() => {
    if (ui.screen === 'menu' || ui.screen === 'finish' || Save.data.tutorialDone) { btn.remove(); clearInterval(check); }
  }, 500);
}

boot();
