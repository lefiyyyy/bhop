// Main game controller: renderer, modes, fixed-tick physics, triggers, timer,
// rewards, camera and per-frame presentation.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { Movement, Player, EYE_HEIGHT, HULL_MINS, HULL_MAXS, MOVE, surfAssist, aimLaunch, launchAlong } from '../physics/movement.js';
import { Level } from '../world/level.js';
import { Sky } from '../world/sky.js';
import { THEMES } from '../world/themes.js';
import { Effects, SpeedLines } from '../world/effects.js';
import { GhostRecorder, GhostRunner, decodeGhost } from '../world/ghost.js';
import { buildCourse, findMap, MAPS, SURF_MAPS, TUTORIAL, dailyDef } from '../world/maps.js';
import { endlessData, EndlessRun } from '../world/endless.js';
import { ViewModel } from '../view/viewmodel.js';
import { itemInfo } from '../view/items.js';
import { setMaxAnisotropy } from '../world/textures.js';
import { Save } from './save.js';
import { Economy } from './economy.js';
import { Store } from './store.js';
import { SDK } from './sdk.js';
import { Audio } from '../audio/audio.js';
import { clamp, damp, todayKey } from './rng.js';
import { CONFIG } from '../config.js';

const DT = 1 / CONFIG.physicsHz;
const DEG = Math.PI / 180;

// Rough GPU class from the unmasked renderer string (desktop only).
function gpuTier() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return 'low';
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const r = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    if (/swiftshader|llvmpipe|software|basic render|mali|adreno|powervr/i.test(r)) return 'low';
    if (/intel.*hd graphics|intel\(r\) hd|gma/i.test(r)) return 'low';
    if (/intel|iris|uhd|radeon\(tm\) graphics|vega \d|apple gpu/i.test(r)) return 'medium';
    return 'high';
  } catch (e) { return 'medium'; }
}

export class Game {
  constructor(canvas, input, ui) {
    this.canvas = canvas;
    this.input = input;
    this.ui = ui;
    this.state = 'menu';
    this.mode = null;
    this.level = null;
    this.player = new Player();
    this.prevOrigin = [0, 0, 0];
    this.acc = 0;
    this.tick = 0;
    this.time = 0;
    this.run = this._newRun();
    this.lastYaw = 0;
    this.cameraKick = 0;
    this.fovBoost = 0;
    this.fps = 60;
    this.fpsAcc = 0; this.fpsFrames = 0;
    this.lowFpsTime = 0;
    this.stepCycle = 0;
    this.shake = 0;
    this.initRenderer();
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, 16 / 9, 2, 60000);
    this.camera.rotation.order = 'YXZ';
    this.sky = new Sky();
    this.scene.add(this.sky.mesh);
    this.sun = new THREE.DirectionalLight(0xffffff, 2.5);
    this.sun.castShadow = true;
    this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
    this.scene.add(this.hemi);
    this.effects = new Effects(this.scene);
    this.ghost = new GhostRunner(this.scene);
    this.recorder = new GhostRecorder();
    this.viewmodel = new ViewModel(this.renderer);
    this.viewmodel.onBeat = () => { Audio.clink(); Audio.trick(0); };
    this.speedLines = new SpeedLines();
    this.viewmodel.camera.add(this.speedLines.mesh);
    this.applyQuality();
    this.equipFromSave();
    window.addEventListener('resize', () => this.resize());
    this.resize();
  }

  _newRun() {
    return {
      timer: 'ready', startTick: 0, endTick: 0, cp: 0, splits: [], jumps: 0, maxSpeed: 0, speedSum: 0, speedSamples: 0,
      syncTicks: 0, turnTicks: 0, coins: 0, cores: [], streak: 0, bestStreak: 0, fails: 0, tricks: 0, perfect: 0,
      lastJumpSpeed: 0, practice: false, endlessOver: false, continued: false, distanceUnits: 0,
    };
  }

  // ---------------------------------------------------------------- renderer
  initRenderer() {
    // MSAA on the default framebuffer for the post-free tiers (sharp, no blur)
    const q0 = this.resolvedQuality();
    const desktop = SDK.deviceType() === 'desktop';
    // (the bloom tiers anti-alias inside their own render target instead)
    const r = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: (desktop && q0 !== 'high' && q0 !== 'ultra') || q0 === 'low' || q0 === 'medium', powerPreference: 'high-performance', stencil: false });
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.0;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false; // re-rendered only when the shadow area moves
    this.shadowKey = '';
    this.renderer = r;
    setMaxAnisotropy(Math.min(desktop ? 8 : 2, r.capabilities.getMaxAnisotropy()));
  }

  resolvedQuality() {
    const q = Save.s.quality;
    if (q !== 'auto') return q;
    if (this._autoQuality) return this._autoQuality;
    const dev = SDK.deviceType();
    const tier = gpuTier();
    this._autoQuality = dev !== 'desktop' ? 'low' : tier;
    return this._autoQuality;
  }

  applyQuality() {
    const q = this.resolvedQuality();
    this.quality = q;
    const dpr = window.devicePixelRatio || 1;
    // Resolution: never below native CSS pixels (no blur), up to the screen's
    // own density. In auto mode it then follows the frame rate (dynamic res).
    const desktop = SDK.deviceType() === 'desktop';
    // phones: never below 1.25x (crisp text and edges), up to 2x when the GPU keeps up
    this.prMin = Math.min(dpr, desktop ? 1 : 1.25);
    this.prMax = Math.min(dpr, 2);
    const start = { low: Math.min(dpr, 1.5), medium: Math.min(dpr, desktop ? 1.75 : 1.5), high: Math.min(dpr, 1.75), ultra: Math.min(dpr, 2) }[q];
    if (this.drsPR == null || Save.s.quality !== 'auto') this.drsPR = start;
    const pr = Math.max(this.prMin, Math.min(this.prMax, this.drsPR));
    this.basePR = pr;
    this.renderer.setPixelRatio(pr);
    this.renderer.shadowMap.enabled = q !== 'low' && !this.noShadows;
    this.renderer.shadowMap.type = q === 'ultra' ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    // shadows refresh a little every frame instead of a full re-render now and
    // then (those spikes were the stutter at speed)
    this.renderer.shadowMap.autoUpdate = true;
    this.shadowKey = '';
    const sm = { low: 512, medium: 1024, high: 1024, ultra: 2048 }[q];
    this.shadowTexel = 2800 / sm;
    this.sun.shadow.mapSize.set(sm, sm);
    if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    const sc = this.sun.shadow.camera;
    sc.left = -1400; sc.right = 1400; sc.top = 1400; sc.bottom = -1400; sc.near = 10; sc.far = 9000;
    sc.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 2.5;
    this.useComposer = (q === 'high' || q === 'ultra') && !this.noBloom;
    this.setupComposer();
    this.resize();
  }

  setupComposer() {
    if (this.composer) { this.composer.dispose(); this.composer = null; }
    if (!this.useComposer) return;
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, {
      type: THREE.HalfFloatType,
      // MSAA where it shows; dense (retina) buffers are smooth without it
      samples: this.renderer.getPixelRatio() >= 1.75 ? 0 : this.quality === 'ultra' ? 8 : 4,
    });
    const c = new EffectComposer(this.renderer, rt);
    this.renderPass = new RenderPass(this.scene || new THREE.Scene(), this.camera || new THREE.PerspectiveCamera());
    c.addPass(this.renderPass);
    const vmPass = new RenderPass(this.viewmodel.scene, this.viewmodel.camera);
    vmPass.clear = false;
    vmPass.clearDepth = true;
    c.addPass(vmPass);
    this.vmPass = vmPass;
    // Guard the HDR buffer: a single NaN/Inf pixel would otherwise be smeared
    // by the bloom mip chain into large black rectangles on some GPUs.
    c.addPass(new ShaderPass({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0); gl_FragColor = vec4(clamp(c.rgb, 0.0, 48.0), c.a); }',
    }));
    const bs = this.quality === 'ultra' ? 1 : 0.5;
    this.bloom = new UnrealBloomPass(new THREE.Vector2(Math.round(size.x * bs), Math.round(size.y * bs)), 0.42, 0.5, 0.92);
    c.addPass(this.bloom);
    c.addPass(new OutputPass());
    this.composer = c;
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    if (this.camera) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
    if (this.composer) {
      this.composer.setPixelRatio(this.renderer.getPixelRatio());
      this.composer.setSize(w, h);
    }
    this.effects && this.effects.setScale(h * this.renderer.getPixelRatio());
    this.aspect = w / h;
  }

  equipFromSave() {
    const knife = Economy.equippedItem('knife');
    const gloves = Economy.equippedItem('gloves');
    const ki = knife ? itemInfo(knife.item) : null;
    const gi = gloves ? itemInfo(gloves.item) : null;
    this.viewmodel.equip(ki ? ki.weapon : 'tactical', ki ? ki.skin : 'factory', gi ? gi.skin : 'factory');
    this.equippedKnifeUid = knife ? knife.uid : null;
  }

  // ---------------------------------------------------------------- loading
  setLevel(data) {
    if (this.level) { this.level.dispose(); this.level = null; }
    if (this.envRT) { this.envRT.dispose(); this.envRT = null; }
    this.effects.clear();
    const level = new Level(this, data, this.quality);
    this.scene.add(level.group);
    this.level = level;
    this.lowSpecMaterials();
    this.movement = new Movement(level.world);
    const th = THEMES[data.theme];
    this.theme = th;
    this.sky.apply(th);
    this.scene.fog = new THREE.FogExp2(new THREE.Color(th.fog.color), th.fog.density);
    this.sun.color.set(th.light.sun);
    this.sun.intensity = th.light.sunI;
    this.sunDir = new THREE.Vector3(...th.sky.sunDir).normalize();
    this.hemi.color.set(th.light.sky);
    this.hemi.groundColor.set(th.light.ground);
    this.hemi.intensity = th.light.hemiI;
    // environment map from the sky for reflections
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    const skyClone = new THREE.Mesh(this.sky.mesh.geometry, this.sky.mesh.material);
    envScene.add(skyClone);
    this.envRT = pmrem.fromScene(envScene, 0.02, 1, 5000);
    pmrem.dispose();
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = th.light.env;
    this.viewmodel.setLighting(th.light.sun, th.light.sunI);
    this.player.gravityScale = data.gravity || 1;
    this.shadowKey = '';
    if (this.renderPass) this.renderPass.scene = this.scene;
  }

  // mode: { type: 'campaign'|'surf'|'tutorial'|'daily'|'endless', id }
  startMode(mode) {
    this.demo = null;
    this.mode = mode;
    let data;
    this.endless = null;
    if (mode.type === 'endless') {
      const seed = (Date.now() % 100000) + 7;
      const e = endlessData(seed);
      data = e.data;
      this.setLevel(data);
      this.endless = new EndlessRun(this.level, e.course);
    } else {
      const def = mode.type === 'daily' ? dailyDef() : findMap(mode.id);
      data = buildCourse(def);
      this.setLevel(data);
    }
    this.data = data;
    this.mapRecord = (mode.type === 'campaign' || mode.type === 'surf') ? Save.mapRecord(data.id) : null;
    // cores already collected stay hidden
    if (this.mapRecord) {
      this.level.cores.forEach((c, i) => this.level.setCoreCollected(i, !!this.mapRecord.cores[i]));
    }
    // ghost
    const g = this.mapRecord && this.mapRecord.ghost ? decodeGhost(this.mapRecord.ghost) : null;
    this.ghost.load(g);
    this.restartRun();
    this.state = 'play';
    Audio.playMusic('run');
    this.ui.onModeStarted(mode, data);
  }

  restartRun() {
    const d = this.data;
    this.run = this._newRun();
    this.player.reset(d.spawn.pos, d.spawn.yaw);
    this.prevOrigin = this.player.origin.slice();
    this.lastYaw = this.player.yaw;
    this.level.resetCoins();
    this.level.resetFragiles();
    this.level.resetCheckpoints();
    this.level.resetTargets && this.level.resetTargets();
    this.recorder.reset();
    this.ghost.restart();
    this.run.timer = 'ready';
    this.cpSpawn = { pos: d.spawn.pos.slice(), yaw: d.spawn.yaw };
    this.ui.hud.resetRun();
  }

  respawn(reason = 'fail') {
    const sp = this.cpSpawn;
    this.player.reset(sp.pos, sp.yaw);
    this.prevOrigin = this.player.origin.slice();
    this.lastYaw = this.player.yaw;
    this.run.streak = 0;
    if (reason === 'fail') {
      this.run.fails++;
      Save.data.stats.fails++;
      Audio.fail();
      this.ui.hud.flash('rgba(255,40,60,0.35)');
      if (this.run.timer === 'ready') this.level.resetFragiles();
    }
    Audio.respawn();
    this.effects.ring(sp.pos[0], sp.pos[1], sp.pos[2], '#7df9ff', 24, 180, 12, 0.6);
  }

  // ---------------------------------------------------------------- loop
  // brief bullet time for the big launches
  slowMo(scale, hold) { this.timeScale = scale; this.slowT = hold; }

  frame(dtReal) {
    if (this.timeScale == null) this.timeScale = 1;
    if (this.slowT > 0) this.slowT -= Math.min(dtReal, 0.1);
    else this.timeScale = Math.min(1, this.timeScale + Math.min(dtReal, 0.1) * 1.8);
    if (this.state !== 'play') this.timeScale = 1;
    const dt = Math.min(dtReal, 0.1) * this.timeScale;
    this.time += dt;
    this._fps(dtReal);
    const s = Save.s;
    const playing = this.state === 'play';
    const inp = this.input;

    // mouse look (applied per frame for responsiveness)
    let [mdx, mdy] = inp.consumeMouse();
    if (this.state === 'menu') {
      if (window.__camOverride) window.__camOverride(dt, this);
      else if (!this.updateDemo(dt)) this.updateMenuCamera(dt);
      mdx = Math.sin(this.time * 0.7) * 1.2; mdy = Math.cos(this.time * 0.5) * 0.6;
      this.menuTrickT = (this.menuTrickT || 0) + dt;
      if (this.showViewmodelInMenu && this.menuTrickT > 7 && !this.viewmodel.isBusy()) {
        this.menuTrickT = 0;
        if (Math.random() < 0.3) this.viewmodel.inspect();
        else this.viewmodel.trick(1 + Math.floor(Math.random() * 2));
      }
    }
    if (playing) {
      const sens = s.sensitivity * 0.022 * DEG;
      const touchScale = inp.touch.active ? 0.25 * s.touchSensitivity / (s.sensitivity * 0.022) : 1;
      this.player.yaw -= mdx * sens * touchScale;
      this.player.pitch -= mdy * sens * touchScale * (s.invertY ? -1 : 1);
      this.player.pitch = clamp(this.player.pitch, -89 * DEG, 89 * DEG);
      this.handleActions();
    }

    // fixed physics
    if (playing) {
      this.acc += dt;
      let steps = 0;
      while (this.acc >= DT && steps < 12) {
        this.physicsTick();
        this.acc -= DT;
        steps++;
      }
      if (steps >= 12) this.acc = 0;
    }
    const alpha = playing ? this.acc / DT : 1;

    // camera
    const p = this.player;
    const ox = this.prevOrigin[0] + (p.origin[0] - this.prevOrigin[0]) * alpha;
    const oy = this.prevOrigin[1] + (p.origin[1] - this.prevOrigin[1]) * alpha;
    const oz = this.prevOrigin[2] + (p.origin[2] - this.prevOrigin[2]) * alpha;
    const speed = p.horizontalSpeed();
    this.cameraKick = damp(this.cameraKick, 0, 10, dt);
    this.shake = Math.max(0, this.shake - dt * 3);
    const sh = this.shake * this.shake;
    // Source-style step smoothing: small upward snaps on the ground glide instead of popping
    const eyeT = oy + EYE_HEIGHT;
    if (this.eyeY == null || !p.onGround || !playing || Math.abs(eyeT - this.eyeY) > 24) this.eyeY = eyeT;
    else this.eyeY = damp(this.eyeY, eyeT, 22, dt);
    this.camera.position.set(ox + (Math.random() - 0.5) * sh * 4, this.eyeY + this.cameraKick + (Math.random() - 0.5) * sh * 4, oz);
    // strafe roll: lean into air strafes for a sense of carving
    const sideIn = playing ? this.input.moveAxes().side : 0;
    const yawRate = (p.yaw - (this._rollYaw ?? p.yaw)) / Math.max(dt, 1e-3);
    this._rollYaw = p.yaw;
    const rollTarget = this.state === 'menu' && this.demo ? this.demo.roll : s.viewRoll === false || !playing ? 0 : clamp(-sideIn * 0.025 + (p.onGround ? 0 : clamp(yawRate, -4, 4) * 0.008), -0.06, 0.06);
    this.roll = damp(this.roll || 0, rollTarget, 6, dt);
    this.camera.rotation.set(p.pitch, p.yaw, this.roll);
    // FOV: horizontal CS-style fov at 4:3 converted to vertical
    const targetBoost = s.speedFov && (playing || this.state === 'pause') ? clamp((speed - 400) / 90, 0, 14) : 0;
    this.fovBoost = damp(this.fovBoost, targetBoost, 3, dt);
    const hfov = (s.fov + this.fovBoost) * DEG;
    const vfov = 2 * Math.atan(Math.tan(hfov / 2) * 0.75) / DEG;
    if (Math.abs(this.camera.fov - vfov) > 0.01) { this.camera.fov = vfov; this.camera.updateProjectionMatrix(); }

    // shadow camera follows player (snapped to texels)
    if (this.sunDir) {
      // follow the player every frame, snapped to whole shadow texels so edges don't shimmer
      const grid = this.shadowTexel || 2.8;
      const cx = Math.round(ox / grid) * grid, cz = Math.round(oz / grid) * grid, cy = Math.round(oy / 64) * 64;
      const key = cx + ',' + cy + ',' + cz;
      if (key !== this.shadowKey) {
        this.shadowKey = key;
        this.sun.target.position.set(cx, cy, cz);
        this.sun.position.set(cx + this.sunDir.x * 4000, cy + this.sunDir.y * 4000, cz + this.sunDir.z * 4000);
        this.sun.target.updateMatrixWorld();
        this.sun.updateMatrixWorld();
      }
    }

    if (this.level) this.level.update(dt, this.camera.position);
    if (this.endless && this.level.failPlane) {
      // keep the fail plane under the player without visible texture sliding
      const fp = this.level.failPlane;
      fp.position.x = Math.round(ox / 1024) * 1024;
      fp.position.z = Math.round(oz / 1024) * 1024;
    }
    this.sky.update(dt, this.camera);
    this.effects.update(dt);
    this.ghost.update(dt, playing && this.run.timer === 'running', s.showGhost && !this.endless);
    this.speedLines.update(dt, playing || (this.state === 'menu' && this.demo) ? speed : 0, s.showSpeedLines);

    // viewmodel
    this.viewmodel.visible = this.state !== 'menu' || !!this.showViewmodelInMenu;
    this.viewmodel.update(dt, { mouseDX: mdx, mouseDY: mdy, speed, onGround: p.onGround, vy: p.velocity[1], bob: s.viewBob });

    // audio
    if (playing) Audio.setWind(Math.hypot(speed, p.velocity[1] * 0.5), !p.onGround);
    else Audio.silenceWind();

    // HUD
    if (playing) this.ui.hud.update(this, dt);

    this.render();
    inp.endFrame();
  }

  _fps(dt) {
    this.fpsAcc += dt; this.fpsFrames++;
    if (this.fpsAcc >= 0.5) {
      this.fps = this.fpsFrames / this.fpsAcc;
      this.fpsAcc = 0; this.fpsFrames = 0;
      // adaptive quality for 'auto': dynamic resolution first (between native
      // CSS pixels and the screen density), cheaper effects only as a last resort
      if (Save.s.quality === 'auto' && this.state === 'play') this.governFrameRate();
    }
  }

  governFrameRate() {
    const fps = this.fps;
    this.refreshEst = Math.max(this.refreshEst || 60, Math.min(240, Math.round(fps)));
    const ok = fps >= this.refreshEst * 0.93, slow = fps < Math.min(55, this.refreshEst * 0.82);
    this.drsSlow = slow ? (this.drsSlow || 0) + 1 : 0;
    this.drsFast = ok ? (this.drsFast || 0) + 1 : 0;
    this.drsHold = Math.max(0, (this.drsHold || 0) - 1);
    const pr = this.renderer.getPixelRatio();
    if (this.drsSlow >= 2) {
      this.drsSlow = 0;
      if (pr > this.prMin + 0.01) {
        this.setRenderScale(Math.max(this.prMin, pr - 0.25));
        this.drsHold = 20; // 10 s before trying to go back up
      } else if (!this.noShadows && this.quality !== 'low') {
        this.noShadows = true; this.applyQuality();
      } else if (!this.noBloom && this.useComposer) {
        this.noBloom = true; this.applyQuality();
      }
    } else if (this.drsFast >= 8 && !this.drsHold && pr < this.prMax - 0.01) {
      this.drsFast = 0;
      this.setRenderScale(Math.min(this.prMax, pr + 0.125));
      this.drsHold = 6;
    }
  }

  setRenderScale(pr) {
    this.drsPR = pr;
    this.renderer.setPixelRatio(pr);
    this.basePR = pr;
    if (this.composer) this.setupComposer();
    this.resize();
  }

  render() {
    const menu = this.state === 'menu';
    const vmFov = menu ? Math.round((Save.s.viewmodelFov + (44 - Save.s.viewmodelFov) * this.viewmodel.showcase) * 10) / 10 : Save.s.viewmodelFov;
    const worldScene = this.scene;
    const worldCam = this.camera;
    if (this.viewmodel.camera.aspect !== this.aspect || this.viewmodel.camera.fov !== vmFov) {
      this.viewmodel.camera.aspect = this.aspect;
      this.viewmodel.camera.fov = vmFov;
      this.viewmodel.camera.updateProjectionMatrix();
    }
    if (this.composer) {
      this.renderPass.scene = worldScene;
      this.renderPass.camera = worldCam;
      this.vmPass.enabled = this.viewmodel.visible;
      this.composer.render();
    } else {
      const r = this.renderer;
      r.autoClear = true;
      r.render(worldScene, worldCam);
      if (this.viewmodel.visible) {
        r.autoClear = false;
        r.clearDepth();
        r.render(this.viewmodel.scene, this.viewmodel.camera);
        r.autoClear = true;
      }
    }
  }

  handleActions() {
    const inp = this.input;
    if (inp.mouseHit(0)) {
      const r = this.viewmodel.slash(false);
      Audio.slashSound(r.step);
      this.knifeHit(r.step === 2 ? 84 : 74, r.step === 2);
    }
    if (inp.mouseHit(2)) {
      this.viewmodel.slash(true);
      Audio.stabSound();
      this.knifeHit(92, true);
    }
    if (inp.hit('KeyQ') || inp.mouseHit(1)) {
      const name = this.viewmodel.spin();
      Audio.trick(1);
      this.ui.hud.trickName(name);
      this.run.tricks++;
      Economy.track('trick');
    }
    if (inp.hit('KeyF')) { this.viewmodel.inspect(); Audio.drawSound(); }
    if (inp.hit('KeyR')) { this.restartRun(); Audio.respawn(); }
    if (inp.hit('KeyC') && this.run.cp > 0) this.respawn('manual');
    if (inp.hit('KeyP') || inp.hit('Tab') || (inp.fallback && inp.hit('Escape'))) this.ui.pause();
  }

  // Knife reach check: crystal targets first, then world surfaces (sparks).
  knifeHit(range, heavy) {
    const p = this.player;
    const eye = [p.origin[0], p.origin[1] + EYE_HEIGHT, p.origin[2]];
    const cp = Math.cos(p.pitch);
    const dir = [-Math.sin(p.yaw) * cp, Math.sin(p.pitch), -Math.cos(p.yaw) * cp];
    // targets: generous cone so it feels good
    for (const tg of (this.level && this.level.targets) || []) {
      if (tg.broken) continue;
      const v = [tg.g.position.x - eye[0], tg.g.position.y - eye[1], tg.g.position.z - eye[2]];
      const d = Math.hypot(v[0], v[1], v[2]);
      if (d > range + 30) continue;
      const cos = (v[0] * dir[0] + v[1] * dir[1] + v[2] * dir[2]) / d;
      if (cos > 0.82) {
        tg.broken = true;
        tg.g.visible = false;
        const q = tg.g.position;
        this.effects.burst(q.x, q.y, q.z, '#' + tg.color.getHexString(), 70, 420, 13, 1.1, 260);
        this.effects.burst(q.x, q.y, q.z, '#ffffff', 25, 250, 8, 0.6, 100);
        Audio.shatter();
        this.viewmodel.hitStop(0.09);
        this.shake = Math.max(this.shake, 0.35);
        this.run.coins += 3;
        this.ui.hud.coin(this.run.coins);
        this.ui.hud.centerMsg('CRYSTAL SHATTERED  +3', '#' + tg.color.getHexString());
        return;
      }
    }
    // world surfaces
    const end = [eye[0] + dir[0] * range, eye[1] + dir[1] * range, eye[2] + dir[2] * range];
    const tr = this.level.world.trace(eye, end, [-2, -2, -2], [2, 2, 2]);
    if (tr.fraction < 1 && !tr.startsolid) {
      const h = tr.endpos;
      this.effects.burst(h[0], h[1], h[2], '#ffd27a', heavy ? 34 : 22, 260, 6, 0.45, 600);
      this.effects.burst(h[0], h[1], h[2], '#ffffff', 8, 120, 10, 0.25, 0);
      Audio.knifeHit(heavy);
      this.viewmodel.hitStop(heavy ? 0.08 : 0.05);
      this.shake = Math.max(this.shake, heavy ? 0.3 : 0.18);
    }
  }

  // ---------------------------------------------------------------- physics tick
  physicsTick() {
    const p = this.player, run = this.run, s = Save.s, inp = this.input;
    this.tick++;
    inp.physicsTick();
    this.prevOrigin[0] = p.origin[0]; this.prevOrigin[1] = p.origin[1]; this.prevOrigin[2] = p.origin[2];

    let { forward, side } = inp.moveAxes();
    const dYaw = p.yaw - this.lastYaw;
    this.lastYaw = p.yaw;
    // surf assist: on a ramp face, lean into it like a surfer (strafe across
    // the flight). Phones always; keyboards only while no strafe key is held.
    const assist = this.findLadder() ? null : surfAssist(p);
    const surfing = !!assist;
    if (assist && (inp.touch.active || side === 0)) { forward = assist.forward; side = assist.side; }
    // keyboard air steering: W follows the view, A / D carve to that side,
    // S brakes. Speed is kept; mouse strafing still adds speed on top.
    if (!inp.touch.active && s.airControl !== false && !p.onGround && !surfing && (forward || side) && !this.findLadder()) {
      const hs = Math.hypot(p.velocity[0], p.velocity[2]);
      if (hs > 60) {
        if (forward < 0) {
          const ns = Math.max(0, hs - 950 * DT);
          p.velocity[0] *= ns / hs; p.velocity[2] *= ns / hs;
        } else {
          const want = p.yaw - Math.sign(side) * (forward > 0 ? 0.6 : 0.95);
          const velYaw = Math.atan2(-p.velocity[0], -p.velocity[2]);
          let diff = want - velYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          const maxTurn = (2.0 + 2.4 * clamp(1 - hs / 650, 0, 1)) * DT;
          const ny = velYaw + clamp(diff, -maxTurn, maxTurn);
          p.velocity[0] = -Math.sin(ny) * hs;
          p.velocity[2] = -Math.cos(ny) * hs;
        }
      }
    }
    if (inp.touch.active && s.autoStrafeTouch && !p.onGround && !surfing && !this.findLadder()) {
      const hs = Math.hypot(p.velocity[0], p.velocity[2]);
      if (hs > 120) {
        const mx = inp.touch.moveX, my = inp.touch.moveY;
        const want = Math.hypot(mx, my) > 0.3 ? p.yaw + Math.atan2(-mx, -my) : p.yaw;
        const velYaw = Math.atan2(-p.velocity[0], -p.velocity[2]);
        let diff = want - velYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const mag = Math.min(1, Math.hypot(mx, my));
        let turn = 0;
        if (Math.abs(diff) > 2.2 && mag > 0.3) {
          // stick pulled back: air brake (no 180° swing)
          const ns = Math.max(0, hs - 1500 * mag * DT);
          p.velocity[0] *= ns / hs; p.velocity[2] *= ns / hs;
        } else {
          // slower flights turn sharper, so short precise hops are easy to land
          const maxTurn = (4.2 + 3.2 * clamp(1 - hs / 600, 0, 1)) * DT;
          turn = clamp(diff, -maxTurn, maxTurn);
          const ny = velYaw + turn;
          const ns = hs + (Math.abs(diff) < 2.2 ? Math.abs(turn) * 18 : 0);
          p.velocity[0] = -Math.sin(ny) * ns;
          p.velocity[2] = -Math.cos(ny) * ns;
        }
        forward = 0; side = 0;
        if (Math.abs(turn) > 1e-4) { run.turnTicks++; run.syncTicks++; }
      }
    }
    // surf jump: tap jump on a ramp to kick off it any time (sideways + up, speed kept)
    const jumpNow = inp.jumpHeld();
    if (surfing && jumpNow && !this.prevJumpHeld) {
      const n = p.surfNormal, nl = Math.hypot(n[0], n[2]) || 1;
      p.velocity[0] += n[0] / nl * 230; p.velocity[2] += n[2] / nl * 230;
      p.velocity[1] = Math.max(p.velocity[1], 0) + 300;
      p.onGround = false; p.surfing = false;
      Audio.boost();
      this.fovBoost += 4;
    }
    this.prevJumpHeld = jumpNow;
    const cmd = { forward, side, jump: jumpNow && !surfing, autoHop: s.autoHop, ladder: this.findLadder() };
    const preSpeed = p.horizontalSpeed();
    this.movement.tick(p, cmd, DT);
    // surf runway: each touch skids off speed (two hops and you're at bhop pace)
    if (p.onGround && p.groundBrush && p.groundBrush.landing) {
      const hs = Math.hypot(p.velocity[0], p.velocity[2]);
      if (hs > 450) { const k = Math.max(450, hs * 0.55) / hs; p.velocity[0] *= k; p.velocity[2] *= k; }
    }
    const speed = p.horizontalSpeed();

    // strafe sync statistics
    if (!p.onGround && Math.abs(dYaw) > 0.0002 && side !== 0) {
      run.turnTicks++;
      if ((dYaw > 0 && side < 0) || (dYaw < 0 && side > 0)) run.syncTicks++;
    }

    for (const ev of p.events) {
      if (ev === 'jump') this.onJump(preSpeed);
      else if (ev === 'land') this.onLand();
    }
    // ground footsteps
    if (p.onGround && speed > 80) {
      this.stepCycle += speed * DT;
      if (this.stepCycle > 140) { this.stepCycle = 0; Audio.footstep(this.surfaceType(), speed); }
    }
    if (p.onGround && p.groundTicks > 2) run.streak = 0;

    if (p.onGround && p.groundBrush) {
      if (p.groundBrush.kind === 'fragile') {
        if (this.level.fragiles.find(f => f.brush === p.groundBrush && f.state === 'idle')) Audio.crumble();
        this.level.touchFragile(p.groundBrush);
      }
      if (this.endless) this.endless.onGround(p.groundBrush);
    }

    this.checkTriggers(speed);

    if (run.timer === 'running') {
      run.maxSpeed = Math.max(run.maxSpeed, speed);
      run.speedSum += speed; run.speedSamples++;
      this.recorder.push(DT, p.origin, p.yaw);
    }
    // speed milestones
    const MS = [400, 600, 800, 1000, 1500, 2000, 3000];
    const lvl = MS.filter(m => speed >= m).length;
    if (lvl > (run.milestone || 0)) {
      run.milestone = lvl;
      if (lvl >= 2) {
        const col = ['#7dffb0', '#36e2ff', '#9b7bff', '#ff5ad8', '#ff9a2a', '#ffe14a', '#ffffff'][lvl - 1];
        this.ui.hud.centerMsg(`${MS[lvl - 1]} U/S`, col);
        Audio.milestone(lvl);
        this.fovBoost += 3;
      }
    }
    const st = Save.data.stats;
    if (speed > st.maxSpeed) {
      st.maxSpeed = Math.round(speed);
      if (this.tick % 50 === 0) Economy.track('speed', speed);
    }
    if (this.tick % 25 === 0) { Economy.track('speed', speed); }
    st.distance += speed * DT;
    st.playtime += DT;
  }

  findLadder() {
    const L = this.data && this.data.ladders;
    if (!L || !L.length) return null;
    const o = this.player.origin;
    for (const l of L) {
      if (o[0] + 18 > l.min[0] && o[0] - 18 < l.max[0] && o[2] + 18 > l.min[2] && o[2] - 18 < l.max[2] && o[1] + 72 > l.min[1] && o[1] < l.max[1] + 8) return l;
    }
    return null;
  }

  surfaceType() {
    const st = this.data && this.data.style;
    if (st === 'neon' || st === 'station' || st === 'lab') return 'metal';
    if (st === 'glacier') return 'ice';
    if (st === 'temple') return 'sand';
    const t = this.theme && this.theme.top.tex;
    if (t === 'metal' || t === 'hex' || t === 'neon') return 'metal';
    if (t === 'ice') return 'ice';
    if (t === 'sand') return 'sand';
    return 'concrete';
  }

  onJump(preSpeed) {
    const run = this.run, p = this.player;
    run.jumps++;
    Save.data.stats.jumps++;
    Economy.track('jump');
    const speed = p.horizontalSpeed();
    // perfect hop streak: chained hop without losing speed
    if (p.groundTicks <= 1 && preSpeed > 200) {
      run.streak++;
      run.perfect++;
      Save.data.stats.perfectJumps++;
      run.bestStreak = Math.max(run.bestStreak, run.streak);
      if (run.streak >= 5 && run.streak % 5 === 0) {
        Audio.streak(run.streak / 5);
        Economy.track('streak', run.streak);
      }
    } else {
      run.streak = 1;
    }
    Audio.jump();
    this.viewmodel.onJump();
    // knife tricks while hopping
    if (run.streak >= 2 && speed > 290 && !this.viewmodel.isBusy()) {
      const lvl = speed < 480 ? 0 : speed < 760 ? 1 : 2;
      const nm = this.viewmodel.trick(lvl);
      if (nm) {
        Audio.trick(lvl);
        run.tricks++;
        Economy.track('trick');
        this.ui.hud.trickName(nm, run.streak);
      }
    }
    this.effects.ring(p.origin[0], p.origin[1], p.origin[2], this.theme ? this.theme.accent : '#ffffff', 10, 90, 8, 0.35);
    // equipped knife jump counter
    const e = this.equippedKnifeUid && Save.data.inventory.find(i => i.uid === this.equippedKnifeUid);
    if (e) e.jumps = (e.jumps || 0) + 1;
    run.lastJumpSpeed = speed;
  }

  onLand() {
    const p = this.player;
    const v = p.lastLandSpeed;
    const strength = clamp(v / 700, 0, 1.5);
    this.viewmodel.onLand(strength);
    this.cameraKick = -clamp(v / 120, 0, 6);
    if (v > 650) this.shake = Math.min(1, (v - 650) / 600);
    Audio.land(strength, this.surfaceType());
    if (v > 380) this.effects.ring(p.origin[0], p.origin[1], p.origin[2], '#ffffff', 16, 140 + v * 0.1, 10, 0.4);
    else if (v > 160) this.effects.ring(p.origin[0], p.origin[1] + 1, p.origin[2], '#ffffff', 10, 70 + v * 0.15, 6, 0.28);
  }

  // low-end GPUs: drop normal maps (the costliest shading) instead of resolution
  lowSpecMaterials() {
    if (this.quality !== 'low' || !this.level) return;
    this.level.group.traverse((o) => {
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) if (m.normalMap) { m.normalMap = null; m.needsUpdate = true; }
    });
  }

  inZone(z, pad = 0) {
    const o = this.player.origin;
    return o[0] + HULL_MAXS[0] > z.min[0] - pad && o[0] + HULL_MINS[0] < z.max[0] + pad &&
      o[2] + HULL_MAXS[2] > z.min[2] - pad && o[2] + HULL_MINS[2] < z.max[2] + pad &&
      o[1] + HULL_MAXS[1] > z.min[1] - 2 && o[1] < z.max[1];
  }

  checkTriggers(speed) {
    const d = this.data, run = this.run, p = this.player, lvl = this.level;
    const o = p.origin;
    // start zone
    if (d.zones.start) {
      const inStart = this.inZone(d.zones.start, -16);
      if (run.timer === 'ready' && !inStart) {
        run.timer = 'running';
        run.startTick = this.tick;
        // prespeed cap when leaving the start zone
        if (speed > 290) { const k = 290 / speed; p.velocity[0] *= k; p.velocity[2] *= k; }
        Audio.start();
        this.ui.hud.onTimerStart();
        this.recorder.reset();
        this.ghost.restart();
        SDK.gameplayStart();
      } else if (run.timer === 'running' && inStart && !this.endless && this.tick - run.startTick > 50) {
        // walked back into start: reset timer
        run.timer = 'ready';
        run.cp = 0; run.splits = [];
        this.cpSpawn = { pos: d.spawn.pos.slice(), yaw: d.spawn.yaw };
        lvl.resetCheckpoints();
        this.ui.hud.resetRun();
      }
    }
    // checkpoints
    for (const cp of d.checkpoints) {
      if (cp.index <= run.cp) continue;
      if (this.inZone(cp)) {
        run.cp = cp.index;
        const t = (this.tick - run.startTick) * DT * 1000;
        run.splits[cp.index] = run.timer === 'running' ? t : null;
        this.cpSpawn = { pos: cp.spawn.slice(), yaw: cp.yaw };
        lvl.markCheckpoint(cp.index);
        Audio.checkpoint();
        const pb = this.mapRecord && this.mapRecord.splits ? this.mapRecord.splits[cp.index] : null;
        this.ui.hud.checkpoint(cp.index, d.checkpoints.length - 1, run.timer === 'running' ? t : null, pb);
        this.effects.burst(o[0], o[1] + 40, o[2], '#3dff8b', 40, 300, 12, 0.9, 200);
        break;
      }
    }
    // finish
    if (d.zones.end && run.timer === 'running' && this.inZone(d.zones.end)) {
      this.finishRun();
      return;
    }
    // coins
    const cx = o[0], cy = o[1] + 36, cz = o[2];
    for (const c of lvl.coinList) {
      if (c.taken) continue;
      const dx = c.p[0] - cx, dy = c.p[1] - cy, dz = c.p[2] - cz;
      if (dx * dx + dy * dy + dz * dz < 52 * 52) {
        c.taken = true;
        run.coins++;
        Audio.coin(1 + Math.min(run.coins, 20) * 0.01);
        this.effects.burst(c.p[0], c.p[1], c.p[2], '#ffd34d', 12, 160, 8, 0.5, 100);
        Economy.track('coin');
        this.ui.hud.coin(run.coins);
      }
    }
    // cores
    for (const core of lvl.cores) {
      if (core.collected || run.cores.includes(core.i)) continue;
      const dx = core.pos[0] - cx, dy = core.pos[1] - cy, dz = core.pos[2] - cz;
      if (dx * dx + dy * dy + dz * dz < 64 * 64) {
        run.cores.push(core.i);
        lvl.setCoreCollected(core.i, true);
        Audio.core();
        this.effects.burst(core.pos[0], core.pos[1], core.pos[2], '#c77dff', 60, 380, 14, 1.2, 150);
        this.ui.hud.core(run.cores.length + (this.mapRecord ? this.mapRecord.cores.filter(Boolean).length : 0), lvl.cores.length);
      }
    }
    // boosters
    const boosters = this.endless ? this.endless.boosters : d.boosters;
    for (const b of boosters) {
      if (o[0] > b.min[0] - 16 && o[0] < b.max[0] + 16 && o[2] > b.min[2] - 16 && o[2] < b.max[2] + 16 && o[1] >= b.min[1] - 2 && o[1] < b.max[1]) {
        const along = p.velocity[0] * b.dir[0] + p.velocity[2] * b.dir[2];
        if (along < b.power - 5) {
          // aim the launch: keep only a little of the sideways drift
          const latX = p.velocity[0] - b.dir[0] * along, latZ = p.velocity[2] - b.dir[2] * along;
          p.velocity[0] = b.dir[0] * b.power + latX * 0.25;
          p.velocity[2] = b.dir[2] * b.power + latZ * 0.25;
          // launch in an arc even if the player did not jump
          p.velocity[1] = Math.max(p.velocity[1], MOVE.jumpImpulse * MOVE.boostLift);
          p.onGround = false;
          Audio.boost();
          this.effects.fountain(b.pos[0], b.pos[1], b.pos[2], '#00ffd0', 16);
          this.fovBoost += 8;
          this.shake = Math.max(this.shake, 0.25);
        }
      }
    }
    // flight rings + surf end gates: aimed arcs into the sky (slow-mo on the big ones)
    this.launchCool = Math.max(0, (this.launchCool || 0) - DT);
    if (p.surfing) this.lastSurfAt = this.time;
    if (!this.endless && d.launchers && !this.launchCool) {
      for (const L of d.launchers) {
        const cy = o[1] + 36;
        if (o[0] > L.min[0] && o[0] < L.max[0] && o[2] > L.min[2] && o[2] < L.max[2] && cy > L.min[1] && cy < L.max[1]) {
          // gates fire when you press jump just after leaving the ramp (never again on the deck)
          if (L.needJump && (!this.input.jumpHeld() || p.surfing || this.time - (this.lastSurfAt ?? -99) > 0.8)) continue;
          const soar = 0;
          if (L.runA) launchAlong(p, L.runA, L.runB); else aimLaunch(p, L.target, L.apex + soar);
          this.launchCool = 0.7;
          Audio.boost(); Audio.pad();
          const col = L.kind === 'gate' ? '#ffd23c' : '#5ff7ff';
          this.effects.ring(L.pos[0], L.pos[1], L.pos[2], col, 30, L.r * 2.2, 18, 0.7);
          this.effects.fountain(o[0], o[1], o[2], col, L.kind === 'gate' ? 40 : 22);
          this.fovBoost += L.kind === 'gate' ? 18 : 11;
          this.shake = Math.max(this.shake, L.kind === 'gate' ? 0.55 : 0.32);
          // (no slow-motion: it read as the game lagging)
          break;
        }
      }
    }
    const pads = this.endless ? this.endless.pads : d.pads;
    for (const pd of pads) {
      if (o[0] > pd.min[0] - 10 && o[0] < pd.max[0] + 10 && o[2] > pd.min[2] - 10 && o[2] < pd.max[2] + 10 && o[1] >= pd.min[1] - 2 && o[1] < pd.max[1] && p.velocity[1] < pd.power * 0.8) {
        p.velocity[1] = pd.power;
        p.onGround = false;
        Audio.pad();
        this.effects.fountain(pd.pos[0], pd.pos[1], pd.pos[2], '#ffb020', 26);
        this.effects.ring(pd.pos[0], pd.pos[1] + 4, pd.pos[2], '#ffd23c', 26, 220, 14, 0.5);
        this.fovBoost += 7;
        this.shake = Math.max(this.shake, 0.32);
      }
    }
    // tutorial tips
    if (d.tips && d.tips.length) {
      let tip = null;
      for (const t of d.tips) if (this.inZone(t)) tip = t;
      this.ui.hud.tip(tip);
    }
    // fail
    const sec = d.checkpoints[run.cp] ? d.checkpoints[run.cp].section : 0;
    const killY = this.endless ? this.endless.killY
      : Math.max(d.failY + 8, (d.killBelow && d.killBelow[sec] != null) ? d.killBelow[sec] : -Infinity);
    if (o[1] < killY) {
      if (this.endless) this.endlessOver();
      else this.respawn('fail');
    }
  }

  // ---------------------------------------------------------------- results
  medalFor(ms) {
    const m = this.data.medals;
    if (!m) return 0;
    if (ms <= m.author) return 4;
    if (ms <= m.gold) return 3;
    if (ms <= m.silver) return 2;
    if (ms <= m.bronze) return 1;
    return 0;
  }

  finishRun() {
    const run = this.run, d = this.data, mode = this.mode;
    run.timer = 'finished';
    run.endTick = this.tick;
    const ms = (run.endTick - run.startTick) * DT * 1000;
    this.state = 'finish';
    SDK.gameplayStop();
    this.input.exitLock();
    const st = Save.data.stats;
    st.finishes++;
    const result = {
      ms, mode, data: d, jumps: run.jumps, maxSpeed: run.maxSpeed, avgSpeed: run.speedSamples ? run.speedSum / run.speedSamples : 0,
      sync: run.turnTicks ? run.syncTicks / run.turnTicks : 0, coins: run.coins, coinsTotal: d.coins.length, fails: run.fails,
      bestStreak: run.bestStreak, cores: run.cores.length, medal: 0, prevMedal: 0, pb: null, newPB: false, rewards: { coins: 0, xp: 0 }, splits: run.splits,
    };
    let coins = run.coins * 2;
    let xp = 120 + Math.round(run.jumps * 0.5);
    if (mode.type === 'campaign' || mode.type === 'surf' || mode.type === 'tutorial') {
      const rec = mode.type === 'tutorial' ? null : Save.mapRecord(d.id);
      const medal = this.medalFor(ms);
      result.medal = medal;
      if (rec) {
        result.prevMedal = rec.medal;
        result.pb = rec.best;
        const tierBase = { 1: 120, 2: 180, 3: 260, 4: 360, surf: 320 }[d.def.tier] || 150;
        coins += rec.completions === 0 ? tierBase * 2 : Math.round(tierBase * 0.4);
        // first-time medal bonuses
        for (let m = rec.medal + 1; m <= medal; m++) coins += [0, 60, 120, 220, 500][m];
        rec.completions++;
        // PLAY continues in order: queue the map after this one on the home screen
        const list = mode.type === 'surf' ? SURF_MAPS : MAPS;
        const at = list.findIndex(m => m.id === d.id);
        if (at >= 0) Save.data.menuMap = (list[at + 1] || (mode.type === 'surf' ? MAPS[0] : SURF_MAPS[0]) || list[0]).id;
        if (rec.best == null || ms < rec.best) {
          result.newPB = rec.best != null;
          rec.best = Math.round(ms);
          rec.ghost = this.recorder.encode();
          rec.splits = run.splits.map(x => (x == null ? null : Math.round(x)));
        }
        rec.medal = Math.max(rec.medal, medal);
        run.cores.forEach(i => { if (!rec.cores[i]) { rec.cores[i] = true; st.coresFound++; coins += 150; Economy.track('core'); } });
        if (medal >= 3) Economy.track('gold');
        if (mode.type === 'surf') Economy.track('surf_finish');
        if ((medal >= 3 && result.prevMedal < 3) || (medal === 4 && result.prevMedal < 4)) SDK.happytime();
      } else {
        coins += 300;
        Save.data.tutorialDone = true;
      }
      xp += medal * 60;
    } else if (mode.type === 'daily') {
      const dd = Save.data.daily;
      const today = todayKey();
      if (dd.day !== today) { dd.day = today; dd.best = null; dd.rewarded = false; }
      result.pb = dd.best;
      if (dd.best == null || ms < dd.best) { result.newPB = dd.best != null; dd.best = Math.round(ms); }
      if (!dd.rewarded) { dd.rewarded = true; coins += 500; xp += 300; result.dailyBonus = true; Economy.track('daily'); }
      result.medal = this.medalFor(ms);
      xp += result.medal * 60;
    }
    Economy.track('finish');
    // chest drop: better medals and harder courses give better chests
    {
      const tier = d.def && d.def.tier;
      const order = ['bronze', 'silver', 'gold', 'diamond'];
      let ci = mode.type === 'tutorial' ? 1 : mode.type === 'daily' ? 2 : tier === 'surf' ? 2 : Math.max(0, (tier || 1) - 1);
      if (result.medal >= 3) ci++;
      if (result.medal >= 4) ci++;
      ci = Math.min(3, ci);
      const slot = Store.earnChest(order[ci]);
      result.chest = slot >= 0 ? order[ci] : null;
      result.chestFull = slot < 0;
    }
    result.rewards = { coins, xp };
    Economy.addCoins(coins, 'finish');
    const lv = Economy.addXP(xp);
    result.levelUps = lv;
    Economy.checkAchievements();
    Save.save(true);
    Audio.finish(result.medal >= 3);
    Audio.silenceWind();
    this.effects.burst(this.player.origin[0], this.player.origin[1] + 60, this.player.origin[2], '#ffd34d', 120, 500, 16, 1.6, 250);
    this.ui.showFinish(result);
  }

  endlessOver() {
    const run = this.run;
    if (run.endlessOver) return;
    run.endlessOver = true;
    this.state = 'finish';
    SDK.gameplayStop();
    this.input.exitLock();
    Audio.fail();
    Audio.silenceWind();
    const meters = this.endless.meters;
    const e = Save.data.endless;
    const prevBest = e.best;
    const newBest = meters > e.best;
    if (newBest) e.best = meters;
    e.runs++;
    Economy.track('endless_dist', meters);
    const coins = run.coins * 2 + Math.floor(meters / 8);
    let chest = null;
    if (meters >= 100) {
      const type = meters >= 1500 ? 'diamond' : meters >= 800 ? 'gold' : meters >= 350 ? 'silver' : 'bronze';
      if (Store.earnChest(type) >= 0) chest = type;
    }
    const xp = 50 + Math.floor(meters * 0.6) + run.jumps;
    Economy.addCoins(coins, 'endless');
    const lv = Economy.addXP(xp);
    if (newBest && prevBest > 100) SDK.happytime();
    Economy.checkAchievements();
    Save.save(true);
    this.ui.showEndlessOver({ chest, meters, best: e.best, newBest, coins: run.coins, rewards: { coins, xp }, jumps: run.jumps, maxSpeed: run.maxSpeed, levelUps: lv, canContinue: !run.continued });
  }

  continueEndless() {
    // revive on the furthest platform reached
    const b = this.endless.c;
    const idx = Math.max(0, this.endless.bestIndex);
    const pt = b.path[idx] || b.path[0];
    const next = b.path[idx + 1] || pt;
    const yaw = Math.atan2(-(next[0] - pt[0]), -(next[2] - pt[2]));
    this.cpSpawn = { pos: [pt[0], pt[1] + 1, pt[2]], yaw };
    this.run.continued = true;
    this.run.endlessOver = false;
    this.respawn('continue');
    this.state = 'play';
  }

  // ---------------------------------------------------------------- state
  pauseGame() {
    if (this.state !== 'play') return;
    this.state = 'pause';
    SDK.gameplayStop();
    Audio.silenceWind();
  }

  resumeGame() {
    if (this.state !== 'pause' && this.state !== 'finish') return;
    this.state = 'play';
    this.acc = 0;
    if (this.run.timer === 'running') SDK.gameplayStart();
  }

  toMenu() {
    this.state = 'menu';
    SDK.gameplayStop();
    Audio.silenceWind();
    Audio.playMusic('menu');
    Save.save(true);
  }

  nextMapDef() {
    const m = this.mode;
    if (!m) return null;
    const list = m.type === 'surf' ? SURF_MAPS : m.type === 'campaign' ? MAPS : null;
    if (!list) return null;
    const i = list.findIndex(x => x.id === m.id);
    return list[i + 1] || null;
  }

  // Main menu backdrop: the selected map, seen from its spawn like in-game,
  // with the equipped knife in hand.
  setupMenuScene(mapId) {
    const def = findMap(mapId) || MAPS[0];
    if (!this.data || this.data.id !== def.id || this.mode) {
      const data = buildCourse(def);
      this.setLevel(data);
      this.data = data;
    }
    this.endless = null;
    this.mode = null;
    this.state = 'menu';
    this.ghost.stop();
    const sp = this.data.spawn;
    this.player.reset(sp.pos, sp.yaw);
    this.prevOrigin = this.player.origin.slice();
    this.menuYaw = sp.yaw;
    this.menuT = 0;
    this.startDemo();
  }

  // Attract mode: the menu backdrop is a first-person run that bunny hops
  // along the course line, strafing and gaining speed, then loops.
  startDemo() {
    const path = (this.data && this.data.path) || [];
    const def = this.data && findMap(this.data.id);
    this.demo = path.length > 2 ? { path, seg: 0, u: 0, speed: 300, yaw: null, side: 1, roll: 0, surf: !!(def && def.surf), air: false } : null;
  }

  updateDemo(dt) {
    const d = this.demo;
    if (!d) return false;
    const P = d.path;
    const segLen = (i) => Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][2] - P[i][2]) || 1;
    let step = d.speed * dt;
    while (step > 0) {
      const len = segLen(d.seg);
      const left = (1 - d.u) * len;
      if (step < left) { d.u += step / len; step = 0; break; }
      step -= left; d.seg++; d.u = 0; d.side = -d.side;
      if (d.air) { this.viewmodel.onLand(0.45); d.air = false; }
      if (d.seg >= P.length - 1) { d.seg = 0; d.speed = 300; d.yaw = null; step = 0; }
    }
    const a = P[d.seg], b = P[d.seg + 1];
    const len = segLen(d.seg);
    const hop = !d.surf && len > 70;
    if (hop && !d.air && d.u < 0.5) { this.viewmodel.onJump(); d.air = true; }
    const h = hop ? Math.min(48, len * 0.2) : 0;
    const x = a[0] + (b[0] - a[0]) * d.u, z = a[2] + (b[2] - a[2]) * d.u;
    const y = a[1] + (b[1] - a[1]) * d.u + Math.sin(Math.PI * d.u) * h;
    const p = this.player;
    p.origin = [x, y, z];
    this.prevOrigin = p.origin.slice();
    const dx = (b[0] - a[0]) / len, dz = (b[2] - a[2]) / len;
    p.velocity = [dx * d.speed, hop ? Math.cos(Math.PI * d.u) * h * 3 : 0, dz * d.speed];
    p.onGround = !hop;
    // look ahead along the line, swinging into each strafe
    const c = P[Math.min(P.length - 1, d.seg + 2)];
    const want = Math.atan2(-(c[0] - x), -(c[2] - z));
    if (d.yaw == null) d.yaw = want;
    let dy = want - d.yaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    d.yaw += dy * Math.min(1, dt * 2.5);
    const sw = hop ? Math.sin(Math.PI * d.u) * d.side : 0;
    p.yaw = d.yaw + sw * 0.1;
    p.pitch = damp(p.pitch, -0.07 - (hop ? Math.cos(Math.PI * d.u) * 0.05 : 0), 4, dt);
    d.roll = -sw * 0.035;
    d.speed = Math.min(900, d.speed + dt * 30);
    return true;
  }

  updateMenuCamera(dt) {
    this.menuT = (this.menuT || 0) + dt;
    const t = this.menuT;
    // slow idle look-around, like a player waiting at spawn
    this.player.yaw = (this.menuYaw || 0) + Math.sin(t * 0.21) * 0.09 + Math.sin(t * 0.07) * 0.05;
    this.player.pitch = -0.06 + Math.sin(t * 0.29) * 0.02;
  }

  precompile() {
    this.renderer.compile(this.scene, this.camera);
    this.renderer.compile(this.viewmodel.scene, this.viewmodel.camera);
  }
}
