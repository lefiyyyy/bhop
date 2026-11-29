// Particle bursts (jump dust, landing, checkpoint sparks, coin/core pickups)
// and camera-space speed lines.
import * as THREE from 'three';
import { particleSprite } from './textures.js';

const MAX = 1200;

export class Effects {
  constructor(scene) {
    this.scene = scene;
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(MAX * 3);
    this.col = new Float32Array(MAX * 3);
    this.size = new Float32Array(MAX);
    this.alpha = new Float32Array(MAX);
    this.vel = new Float32Array(MAX * 3);
    this.life = new Float32Array(MAX);
    this.maxLife = new Float32Array(MAX);
    this.grav = new Float32Array(MAX);
    this.baseSize = new Float32Array(MAX);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: particleSprite() }, uScale: { value: 600 } },
      vertexShader: /* glsl */`
        attribute float size; attribute float alpha; attribute vec3 color;
        varying float vA; varying vec3 vC;
        uniform float uScale;
        void main() {
          vA = alpha; vC = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * uScale / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        uniform sampler2D uMap; varying float vA; varying vec3 vC;
        void main() {
          vec4 t = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vC * 1.5, t.a * vA);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.cursor = 0;
    this._c = new THREE.Color();
  }

  setScale(h) { this.mat.uniforms.uScale.value = h * 0.6; }

  emit(x, y, z, vx, vy, vz, color, size, life, grav = 0) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % MAX;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this._c.set(color);
    this.col[i * 3] = this._c.r; this.col[i * 3 + 1] = this._c.g; this.col[i * 3 + 2] = this._c.b;
    this.baseSize[i] = size;
    this.size[i] = size;
    this.life[i] = life;
    this.maxLife[i] = life;
    this.grav[i] = grav;
    this.alpha[i] = 1;
  }

  ring(x, y, z, color, count = 18, speed = 160, size = 10, life = 0.45) {
    for (let k = 0; k < count; k++) {
      const a = (k / count) * Math.PI * 2 + Math.random() * 0.3;
      const s = speed * (0.6 + Math.random() * 0.6);
      this.emit(x, y + 2, z, Math.cos(a) * s, 15 + Math.random() * 30, Math.sin(a) * s, color, size * (0.7 + Math.random() * 0.6), life * (0.7 + Math.random() * 0.6), -60);
    }
  }

  burst(x, y, z, color, count = 30, speed = 260, size = 12, life = 0.8, grav = 300) {
    for (let k = 0; k < count; k++) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const s = speed * (0.4 + Math.random() * 0.8);
      this.emit(x, y, z, r * Math.cos(th) * s, u * s + speed * 0.3, r * Math.sin(th) * s, color, size * (0.6 + Math.random() * 0.8), life * (0.6 + Math.random() * 0.7), grav);
    }
  }

  fountain(x, y, z, color, count = 20) {
    for (let k = 0; k < count; k++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * 50;
      this.emit(x + Math.cos(a) * r, y, z + Math.sin(a) * r, 0, 300 + Math.random() * 300, 0, color, 10 + Math.random() * 8, 0.8, 200);
    }
  }

  update(dt) {
    let any = false;
    for (let i = 0; i < MAX; i++) {
      if (this.life[i] <= 0) { if (this.alpha[i] !== 0) { this.alpha[i] = 0; any = true; } continue; }
      any = true;
      this.life[i] -= dt;
      const k = i * 3;
      this.vel[k + 1] -= this.grav[i] * dt;
      this.vel[k] *= 1 - dt * 1.5; this.vel[k + 2] *= 1 - dt * 1.5;
      this.pos[k] += this.vel[k] * dt; this.pos[k + 1] += this.vel[k + 1] * dt; this.pos[k + 2] += this.vel[k + 2] * dt;
      const t = Math.max(0, this.life[i] / this.maxLife[i]);
      this.alpha[i] = t;
      this.size[i] = this.baseSize[i] * (0.5 + t * 0.7);
    }
    if (any) {
      const g = this.points.geometry;
      g.attributes.position.needsUpdate = true;
      g.attributes.alpha.needsUpdate = true;
      g.attributes.size.needsUpdate = true;
      g.attributes.color.needsUpdate = true;
    }
  }

  clear() { this.life.fill(0); this.alpha.fill(0); }
}

// Camera-space streaks that intensify with speed.
export class SpeedLines {
  constructor() {
    this.N = 90;
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(this.N * 6);
    this.alpha = new Float32Array(this.N * 2);
    this.data = [];
    for (let i = 0; i < this.N; i++) this.data.push(this._spawn({}, true));
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(0xffffff) }, uOpacity: { value: 0 } },
      vertexShader: 'attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);}',
      fragmentShader: 'uniform vec3 uColor; uniform float uOpacity; varying float vA; void main(){ gl_FragColor = vec4(uColor, vA * uOpacity); }',
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    });
    this.mesh = new THREE.LineSegments(geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 10;
    this.level = 0;
  }

  _spawn(d, initial = false) {
    const a = Math.random() * Math.PI * 2;
    const r = 14 + Math.random() * 40;
    d.x = Math.cos(a) * r; d.y = Math.sin(a) * r * 0.7;
    d.z = initial ? -Math.random() * 180 : -180 - Math.random() * 40;
    d.len = 10 + Math.random() * 30;
    d.speed = 0.7 + Math.random() * 0.6;
    return d;
  }

  update(dt, speed, enabled) {
    const target = enabled ? Math.max(0, Math.min(1, (speed - 520) / 900)) : 0;
    this.level += (target - this.level) * Math.min(1, dt * 4);
    this.mat.uniforms.uOpacity.value = this.level * 0.55;
    this.mesh.visible = this.level > 0.01;
    if (!this.mesh.visible) return;
    const v = speed * 0.5;
    for (let i = 0; i < this.N; i++) {
      const d = this.data[i];
      d.z += v * d.speed * dt;
      if (d.z > -5) this._spawn(d);
      const k = i * 6;
      this.pos[k] = d.x; this.pos[k + 1] = d.y; this.pos[k + 2] = d.z;
      this.pos[k + 3] = d.x * 1.04; this.pos[k + 4] = d.y * 1.04; this.pos[k + 5] = d.z - d.len * (0.5 + this.level);
      const fade = Math.min(1, (-d.z) / 40) * Math.min(1, (d.z + 220) / 60);
      this.alpha[i * 2] = 0.9 * fade;
      this.alpha[i * 2 + 1] = 0;
    }
    this.mesh.geometry.attributes.position.needsUpdate = true;
    this.mesh.geometry.attributes.alpha.needsUpdate = true;
  }
}
