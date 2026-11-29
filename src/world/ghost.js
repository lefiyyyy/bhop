// Personal-best ghost: compact recording (10 Hz, int16 deltas, base64) and a
// translucent hologram runner that replays it.
import * as THREE from 'three';

const RATE = 10; // samples per second

export class GhostRecorder {
  constructor() { this.samples = []; this.acc = 0; }
  reset() { this.samples = []; this.acc = 0; }
  push(dt, pos, yaw) {
    this.acc += dt;
    if (this.samples.length === 0 || this.acc >= 1 / RATE) {
      this.acc = this.samples.length === 0 ? 0 : this.acc - 1 / RATE;
      this.samples.push([Math.round(pos[0]), Math.round(pos[1]), Math.round(pos[2]), Math.round(yaw * 100)]);
    }
  }
  encode() {
    const s = this.samples;
    if (s.length < 2) return null;
    const head = new Int32Array(4);
    head.set(s[0]);
    const body = new Int16Array((s.length - 1) * 4);
    for (let i = 1; i < s.length; i++) {
      for (let k = 0; k < 4; k++) {
        let d = s[i][k] - s[i - 1][k];
        if (k === 3) { d = ((d + 314) % 628 + 628) % 628 - 314; }
        body[(i - 1) * 4 + k] = Math.max(-32768, Math.min(32767, d));
      }
    }
    const bytes = new Uint8Array(16 + body.byteLength);
    bytes.set(new Uint8Array(head.buffer), 0);
    bytes.set(new Uint8Array(body.buffer), 16);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
}

export function decodeGhost(str) {
  try {
    const bin = atob(str);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const head = new Int32Array(bytes.buffer.slice(0, 16));
    const body = new Int16Array(bytes.buffer.slice(16));
    const out = [[head[0], head[1], head[2], head[3]]];
    for (let i = 0; i < body.length / 4; i++) {
      const p = out[out.length - 1];
      out.push([p[0] + body[i * 4], p[1] + body[i * 4 + 1], p[2] + body[i * 4 + 2], p[3] + body[i * 4 + 3]]);
    }
    return out;
  } catch (e) { return null; }
}

export class GhostRunner {
  constructor(scene) {
    this.group = new THREE.Group();
    const mat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(0x7df9ff) }, uTime: { value: 0 } },
      vertexShader: /* glsl */`
        varying vec3 vN; varying vec3 vV; varying float vY;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vec4 mv = viewMatrix * wp;
          vV = normalize(-mv.xyz);
          vY = position.y;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uColor; uniform float uTime;
        varying vec3 vN; varying vec3 vV; varying float vY;
        void main() {
          float f = pow(1.0 - abs(dot(vN, vV)), 2.0);
          float scan = 0.6 + 0.4 * sin(vY * 0.6 - uTime * 6.0);
          gl_FragColor = vec4(uColor * (0.6 + f * 1.8), (0.12 + f * 0.75) * scan);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.mat = mat;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(13, 34, 6, 16), mat);
    body.position.y = 30;
    const head = new THREE.Mesh(new THREE.SphereGeometry(10, 16, 12), mat);
    head.position.y = 64;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(14, 4, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x7df9ff).multiplyScalar(3) }));
    visor.position.set(0, 65, -8);
    this.group.add(body, head, visor);
    // label
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const ctx = c.getContext('2d');
    ctx.font = '700 40px "Barlow Condensed", Arial';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#7df9ff';
    ctx.shadowColor = '#00c8ff'; ctx.shadowBlur = 12;
    ctx.fillText('PERSONAL BEST', 128, 44);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    label.scale.set(80, 20, 1);
    label.position.y = 92;
    this.group.add(label);
    this.group.visible = false;
    scene.add(this.group);
    this.samples = null;
    this.t = 0;
  }

  load(samples) { this.samples = samples; this.t = 0; this.group.visible = !!samples; }
  restart() { this.t = 0; }
  stop() { this.group.visible = false; }

  update(dt, running, enabled) {
    if (!this.samples || !enabled) { this.group.visible = false; return; }
    this.mat.uniforms.uTime.value += dt;
    if (running) this.t += dt;
    const f = this.t * RATE;
    const i = Math.floor(f);
    if (i >= this.samples.length - 1) { this.group.visible = false; return; }
    this.group.visible = true;
    const a = this.samples[i], b = this.samples[i + 1], k = f - i;
    this.group.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
    let dy = b[3] - a[3];
    this.group.rotation.y = (a[3] + dy * k) / 100;
  }

  dispose() { this.group.removeFromParent(); }
}
