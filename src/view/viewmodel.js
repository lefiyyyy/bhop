// First-person viewmodel: gloved hand + knife with sway, bob, landing dip,
// mid-air trick animations (scale with speed/combo), inspect, slash & draw.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildKnife, buildHand, sleeveMaterial } from './weapons.js';
import { makeSkinMaterials } from './skins.js';
import { clamp, damp } from '../core/rng.js';

const easeInOut = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const bell = (t) => Math.sin(Math.PI * clamp(t, 0, 1));

// --- trick library -------------------------------------------------------
// Each trick returns per-frame offsets: knife local rotation/position (relative
// to the hand) and arm offsets. t in [0,1].
const TRICKS = {
  twirl: { dur: 0.55, fn: (t, o) => { o.kRot.y = easeInOut(t) * Math.PI * 2; o.aRot.z = bell(t) * 0.15; } },
  doubleTwirl: { dur: 0.75, fn: (t, o) => { o.kRot.y = easeInOut(t) * Math.PI * 4; o.aRot.z = bell(t) * 0.2; o.aPos.y = bell(t) * 1.5; } },
  roll: { dur: 0.6, fn: (t, o) => { o.kRot.z = -easeInOut(t) * Math.PI * 2; o.aRot.y = bell(t) * 0.2; } },
  flip: {
    dur: 0.85, fn: (t, o) => {
      // toss the knife up, end-over-end, catch
      const air = clamp((t - 0.12) / 0.7, 0, 1);
      o.kPos.y = bell(air) * 14;
      o.kPos.z = -bell(air) * 3;
      o.kRot.x = -easeInOut(air) * Math.PI * 2;
      o.aPos.y = -bell(t) * 2 + (t < 0.15 ? Math.sin(t / 0.15 * Math.PI) * 2 : 0);
      o.release = air > 0 && air < 1;
    },
  },
  bigFlip: {
    dur: 1.05, fn: (t, o) => {
      const air = clamp((t - 0.1) / 0.78, 0, 1);
      o.kPos.y = bell(air) * 22;
      o.kPos.x = Math.sin(air * Math.PI * 2) * 2;
      o.kRot.x = -easeInOut(air) * Math.PI * 4;
      o.kRot.y = easeInOut(air) * Math.PI;
      o.aPos.y = -bell(t) * 3;
      o.release = air > 0 && air < 1;
    },
  },
  ringSpin: {
    dur: 0.7, fn: (t, o, k) => {
      // spin around the finger ring (talon/kunai)
      o.pivot = k.ringAt || null;
      o.kRot.z = easeInOut(t) * Math.PI * 4;
      o.aRot.z = bell(t) * 0.1;
    },
  },
  balisongAerial: {
    dur: 1.0, fn: (t, o) => {
      // open/close the handles with a spin
      const a = easeInOut(clamp(t / 0.45, 0, 1));
      const b = easeInOut(clamp((t - 0.55) / 0.45, 0, 1));
      o.handleA = (a - b) * Math.PI;
      o.handleB = -(a - b) * Math.PI;
      o.kRot.y = easeInOut(t) * Math.PI * 2;
      o.aRot.z = bell(t) * 0.2;
    },
  },
  balisongFan: {
    dur: 1.2, fn: (t, o) => {
      const s = Math.sin(t * Math.PI * 4);
      o.handleA = Math.max(0, s) * Math.PI;
      o.handleB = -Math.max(0, -s) * Math.PI;
      o.kRot.z = Math.sin(t * Math.PI * 2) * 0.6;
      o.kRot.y = easeInOut(t) * Math.PI * 2;
    },
  },
  toss: {
    dur: 0.9, fn: (t, o) => {
      const air = clamp((t - 0.1) / 0.75, 0, 1);
      o.kPos.y = bell(air) * 18;
      o.kRot.z = easeInOut(air) * Math.PI * 3;
      o.kRot.y = easeInOut(air) * Math.PI * 2;
      o.release = air > 0 && air < 1;
    },
  },
};

const TRICKSETS = {
  tactical: [['twirl', 'roll'], ['doubleTwirl', 'flip'], ['bigFlip', 'flip', 'doubleTwirl']],
  talon: [['ringSpin', 'twirl'], ['ringSpin', 'roll'], ['ringSpin', 'bigFlip']],
  balisong: [['balisongAerial'], ['balisongAerial', 'balisongFan'], ['balisongFan', 'bigFlip', 'balisongAerial']],
  bayonet: [['twirl', 'roll'], ['flip', 'doubleTwirl'], ['bigFlip', 'flip']],
  kukri: [['roll', 'twirl'], ['flip', 'roll'], ['bigFlip', 'doubleTwirl']],
  cleaver: [['roll', 'flip'], ['flip', 'doubleTwirl'], ['bigFlip']],
  kunai: [['ringSpin', 'toss'], ['toss', 'ringSpin'], ['toss', 'bigFlip']],
};

const INSPECT = {
  dur: 3.2,
  fn: (t, o, k) => {
    // bring to centre, show one side, flip to the other, return
    const inT = easeOut(clamp(t / 0.18, 0, 1));
    const outT = easeInOut(clamp((t - 0.85) / 0.15, 0, 1));
    const w = inT * (1 - outT);
    o.aPos.x = -6 * w;
    o.aPos.y = 3 * w;
    o.aPos.z = 2 * w;
    const turn = easeInOut(clamp((t - 0.2) / 0.3, 0, 1)) * Math.PI * 0.9 - easeInOut(clamp((t - 0.55) / 0.25, 0, 1)) * Math.PI * 0.9;
    o.aRot.z = -0.9 * w;
    o.aRot.y = turn * w;
    o.aRot.x = Math.sin(t * Math.PI * 2) * 0.1 * w;
    if (k.handles) {
      const a = Math.sin(clamp((t - 0.3) / 0.5, 0, 1) * Math.PI * 3);
      o.handleA = Math.max(0, a) * Math.PI * w;
      o.handleB = -Math.max(0, -a) * Math.PI * w;
    }
    const flick = clamp((t - 0.6) / 0.2, 0, 1);
    o.kRot.y = easeInOut(flick) * Math.PI * 2 * w;
  },
};

const SLASH = [
  { dur: 0.32, fn: (t, o) => { const e = t < 0.35 ? -easeOut(t / 0.35) : -1 + easeInOut((t - 0.35) / 0.65); o.aRot.y = -e * 0.9; o.aRot.z = e * 0.7; o.aPos.x = e * 5; o.aPos.z = -bell(t) * 4; } },
  { dur: 0.32, fn: (t, o) => { const e = t < 0.35 ? easeOut(t / 0.35) : 1 - easeInOut((t - 0.35) / 0.65); o.aRot.y = -e * 0.8; o.aRot.z = e * 0.9; o.aPos.x = e * 5; o.aPos.y = e * 2; o.aPos.z = -bell(t) * 4; } },
];
const STAB = { dur: 0.6, fn: (t, o) => { const e = t < 0.3 ? easeInOut(t / 0.3) : t < 0.45 ? 1 : 1 - easeInOut((t - 0.45) / 0.55); o.aPos.z = -e * 11; o.aPos.y = e * 2; o.aRot.x = -e * 0.9; o.aPos.x = -e * 3; } };
const DRAW = { dur: 0.7, fn: (t, o) => { const e = 1 - easeOutBack(t); o.aPos.y = -e * 18; o.aRot.x = e * 1.2; o.kRot.y = (1 - easeOut(t)) * Math.PI * 2; } };

function zeroOffsets(o) {
  o.kPos.set(0, 0, 0); o.kRot.set(0, 0, 0); o.aPos.set(0, 0, 0); o.aRot.set(0, 0, 0);
  o.handleA = 0; o.handleB = 0; o.release = false; o.pivot = null;
}

export class ViewModel {
  constructor(renderer) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(68, 1, 0.5, 200);
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    this.scene.environment = this.env;
    this.key = new THREE.DirectionalLight(0xffffff, 1.6);
    this.key.position.set(-3, 5, 4);
    this.scene.add(this.key);
    this.rim = new THREE.DirectionalLight(0x88aaff, 1.2);
    this.rim.position.set(4, 2, -3);
    this.scene.add(this.rim);
    this.ambient = new THREE.HemisphereLight(0xffffff, 0x404040, 0.6);
    this.scene.add(this.ambient);

    this.root = new THREE.Group();     // sway / bob
    this.armGroup = new THREE.Group(); // animation offsets
    this.handAnchor = new THREE.Group();
    this.knifeHolder = new THREE.Group(); // knife relative to hand
    this.root.add(this.armGroup);
    this.armGroup.add(this.handAnchor);
    this.scene.add(this.root);
    this.camera.add(this.root);
    this.scene.add(this.camera);

    this.sleeveMat = sleeveMaterial();
    this.offsets = { kPos: new THREE.Vector3(), kRot: new THREE.Euler(), aPos: new THREE.Vector3(), aRot: new THREE.Euler(), handleA: 0, handleB: 0, release: false, pivot: null };
    this.sway = new THREE.Vector2();
    this.swayVel = new THREE.Vector2();
    this.bobT = 0;
    this.bobAmt = 0;
    this.landDip = 0;
    this.landVel = 0;
    this.airLift = 0;
    this.current = null; // active animation {def, t}
    this.queue = [];
    this.slashIndex = 0;
    this.time = 0;
    this.trail = new SlashTrail();
    this.camera.add(this.trail.mesh);
    this.visible = true;
    this.fov = 68;
  }

  setLighting(sunColor, intensity = 1) {
    this.key.color.set(sunColor);
    this.key.intensity = 1.1 + intensity * 0.2;
  }

  equip(knifeType, knifeSkin, gloveSkin) {
    if (this.knife) {
      this.handAnchor.remove(this.knifeHolder);
      this.knifeHolder = new THREE.Group();
    }
    if (this.hand) this.handAnchor.remove(this.hand);
    this.disposeMats();
    this.knifeMats = makeSkinMaterials(knifeSkin, 'knife');
    this.gloveMats = makeSkinMaterials(gloveSkin, 'gloves');
    const k = buildKnife(knifeType, this.knifeMats);
    this.knife = k;
    this.knifeType = knifeType;
    this.knifeHolder.add(k.group);
    this.hand = buildHand(this.gloveMats.handle, this.sleeveMat, k.gripRadius);
    this.handAnchor.add(this.hand);
    this.handAnchor.add(this.knifeHolder);
    // base pose: hand lower right, blade pointing forward / up / slightly left,
    // blade face turned towards the viewer so the skin is visible.
    const pos = new THREE.Vector3(9.5, -10.5, -22);
    const Y = new THREE.Vector3(-0.55, 0.62, -0.58).normalize();
    const Z = pos.clone().negate().normalize(); // blade face looks at the camera
    Z.sub(Y.clone().multiplyScalar(Z.dot(Y))).normalize();
    const X = new THREE.Vector3().crossVectors(Y, Z).normalize();
    const m = new THREE.Matrix4().makeBasis(X, Y, Z);
    this.handAnchor.quaternion.setFromRotationMatrix(m);
    this.handAnchor.position.copy(pos);
    this.handAnchor.scale.setScalar(0.76);
    // roll the knife so the cutting edge faces down/left and the skin faces us
    k.group.rotation.y = Math.PI;
    this.knifeBaseRotY = Math.PI;
    this.trail.setColor(this.knifeMats.glowColor);
    this.play(DRAW);
  }

  disposeMats() {
    for (const m of [this.knifeMats, this.gloveMats]) {
      if (!m) continue;
      m.blade.dispose(); m.handle.dispose(); m.accent.dispose();
    }
  }

  play(def, force = true) {
    if (this.current && !force) return false;
    this.current = { def, t: 0 };
    return true;
  }

  isBusy() { return !!this.current; }

  trick(level = 0) {
    if (this.current && this.current.def !== DRAW) return false;
    const sets = TRICKSETS[this.knifeType] || TRICKSETS.tactical;
    const set = sets[clamp(level, 0, sets.length - 1)];
    const name = set[Math.floor(Math.random() * set.length)];
    this.play(TRICKS[name]);
    this.trail.burst = 0.6;
    return name;
  }

  inspect() { this.play(INSPECT); }

  slash(heavy = false) {
    if (this.current && (this.current.def === INSPECT || TRICKS_SET.has(this.current.def))) {
      // interrupt inspect / trick
    }
    if (heavy) this.play(STAB);
    else { this.play(SLASH[this.slashIndex % 2]); this.slashIndex++; }
    this.trail.burst = 0.35;
  }

  onLand(strength) {
    this.landVel -= clamp(strength, 0, 1.4) * 22;
  }

  onJump() {
    this.landVel += 10;
  }

  update(dt, ctx) {
    // ctx: { mouseDX, mouseDY, speed, onGround, vy, bob }
    this.time += dt;
    if (this.knifeMats) this.knifeMats.update(this.time);
    if (this.gloveMats) this.gloveMats.update(this.time);

    // sway spring toward mouse delta
    const tx = clamp(-ctx.mouseDX * 0.012, -2.2, 2.2);
    const ty = clamp(ctx.mouseDY * 0.012, -2.2, 2.2);
    this.sway.x = damp(this.sway.x, tx, 10, dt);
    this.sway.y = damp(this.sway.y, ty, 10, dt);

    // walk bob
    const moving = ctx.onGround && ctx.speed > 30;
    this.bobAmt = damp(this.bobAmt, moving && ctx.bob ? clamp(ctx.speed / 250, 0, 1.2) : 0, 8, dt);
    this.bobT += dt * (6 + clamp(ctx.speed / 250, 0, 2) * 4);
    // air lift
    this.airLift = damp(this.airLift, ctx.onGround ? 0 : clamp(ctx.vy / 400, -1, 1), 6, dt);

    // landing spring
    this.landVel += (-this.landDip * 180 - this.landVel * 14) * dt;
    this.landDip += this.landVel * dt;

    const r = this.root;
    r.position.set(
      this.sway.x * 1.2 + Math.cos(this.bobT) * 0.6 * this.bobAmt,
      -this.sway.y * 1.0 + Math.abs(Math.sin(this.bobT)) * -0.6 * this.bobAmt + this.landDip * 0.12 + this.airLift * 0.8,
      0,
    );
    r.rotation.set(this.sway.y * 0.05 - this.airLift * 0.04, this.sway.x * 0.07, this.sway.x * 0.04 + Math.cos(this.bobT) * 0.012 * this.bobAmt);

    // breathing idle
    const breathe = Math.sin(this.time * 1.6) * 0.25;
    this.armGroup.position.set(0, breathe, 0);

    // animation offsets
    const o = this.offsets;
    zeroOffsets(o);
    if (this.current) {
      const c = this.current;
      c.t += dt / c.def.dur;
      if (c.t >= 1) this.current = null;
      else c.def.fn(c.t, o, this.knife || {});
    }
    this.armGroup.position.add(o.aPos);
    this.armGroup.rotation.set(o.aRot.x, o.aRot.y, o.aRot.z);
    if (o.pivot) {
      // rotate around pivot point (e.g. finger ring)
      const p = o.pivot;
      // knife group is rolled 180° about Y, so the ring sits at (-x, y, -z) in holder space
      this.knifeHolder.position.set(-p.x, p.y, -p.z).add(o.kPos);
      this.knifeHolder.rotation.set(o.kRot.x, o.kRot.y, o.kRot.z);
      if (this.knife) this.knife.group.position.set(p.x, -p.y, p.z);
    } else {
      this.knifeHolder.position.copy(o.kPos);
      this.knifeHolder.rotation.set(o.kRot.x, o.kRot.y, o.kRot.z);
      if (this.knife) this.knife.group.position.set(0, 0, 0);
    }
    if (this.knife && this.knife.handles) {
      this.knife.handles[0].rotation.z = o.handleA;
      this.knife.handles[1].rotation.z = o.handleB;
    }
    // fingers open slightly while the knife is released
    if (this.hand) {
      const open = o.release ? 1 : 0;
      this.hand.children.forEach((c, i) => { if (i < 4) c.scale.setScalar(1 + open * 0.08); });
    }
    // trail
    if (this.knife) {
      this.camera.updateMatrixWorld(true);
      const wp = new THREE.Vector3();
      this.knife.tip.getWorldPosition(wp);
      this.camera.worldToLocal(wp);
      this.trail.update(dt, wp, (this.current && this.current.def !== DRAW && this.current.def !== INSPECT) || ctx.speed > 900);
    }
  }

  render(renderer, aspect, fov) {
    if (!this.visible) return;
    if (this.camera.aspect !== aspect || this.camera.fov !== fov) {
      this.camera.aspect = aspect;
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
    renderer.render(this.scene, this.camera);
  }
}

const TRICKS_SET = new Set(Object.values(TRICKS));

// Glowing ribbon behind the blade tip.
class SlashTrail {
  constructor() {
    this.N = 24;
    this.points = [];
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(this.N * 2 * 3);
    this.alpha = new Float32Array(this.N * 2);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    const idx = [];
    for (let i = 0; i < this.N - 1; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, b, c, b, d, c);
    }
    geo.setIndex(idx);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(0x66ccff) } },
      vertexShader: 'attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 uColor; varying float vA; void main(){ gl_FragColor = vec4(uColor * 1.6, vA); }',
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
    this.burst = 0;
    this.strength = 0;
  }

  setColor(c) { this.mat.uniforms.uColor.value.copy(c); }

  update(dt, tip, active) {
    this.burst = Math.max(0, this.burst - dt);
    this.strength = damp(this.strength, active || this.burst > 0 ? 1 : 0, 10, dt);
    this.points.unshift(tip.clone());
    if (this.points.length > this.N) this.points.length = this.N;
    for (let i = 0; i < this.N; i++) {
      const p = this.points[Math.min(i, this.points.length - 1)];
      const q = this.points[Math.min(i + 1, this.points.length - 1)];
      const dir = new THREE.Vector3().subVectors(p, q);
      const width = 0.9 * (1 - i / this.N);
      const side = new THREE.Vector3(-dir.y, dir.x, 0).normalize().multiplyScalar(width);
      if (!isFinite(side.x)) side.set(0, width, 0);
      this.pos.set([p.x + side.x, p.y + side.y, p.z], i * 6);
      this.pos.set([p.x - side.x, p.y - side.y, p.z], i * 6 + 3);
      const a = Math.pow(1 - i / this.N, 1.6) * this.strength * 0.75;
      this.alpha[i * 2] = a;
      this.alpha[i * 2 + 1] = a;
    }
    this.mesh.geometry.attributes.position.needsUpdate = true;
    this.mesh.geometry.attributes.alpha.needsUpdate = true;
    this.mesh.visible = this.strength > 0.01;
  }
}

export { TRICKS };
