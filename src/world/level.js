// Runtime level: builds render meshes + collision from course data and runs the
// animated world (fragile blocks, coins, cores, boosters, zones, decor, fail plane).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CollisionWorld, boxBrush, brushPolygons, cross, dot3, rampBrushFromPoints } from '../physics/collision.js';
import { THEMES } from './themes.js';
import { surfaceMaterial, glowMaterial } from './materials.js';
import * as T from './textures.js';
import { RNG } from '../core/rng.js';
import { archMaterials, buildArchPart, disposeArchPart } from './arch.js';

const UV_SCALE = 1 / 256;

const rampBrush = rampBrushFromPoints;

// Geometry bucket: collects polygons for one material.
class Bucket {
  constructor() { this.pos = []; this.nrm = []; this.uv = []; }
  addPoly(verts, n) {
    let t1;
    if (Math.abs(n[1]) > 0.9) t1 = [1, 0, 0];
    else { t1 = cross([0, 1, 0], n); const l1 = Math.hypot(...t1); t1 = t1.map(v => v / l1); }
    const t2 = cross(n, t1);
    for (let i = 1; i < verts.length - 1; i++) {
      for (const v of [verts[0], verts[i], verts[i + 1]]) {
        this.pos.push(v[0], v[1], v[2]);
        this.nrm.push(n[0], n[1], n[2]);
        this.uv.push(dot3(v, t1) * UV_SCALE, dot3(v, t2) * UV_SCALE);
      }
    }
  }
  geometry() {
    if (!this.pos.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.computeBoundingSphere();
    return g;
  }
}

const curtainVert = /* glsl */`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const curtainFrag = /* glsl */`
uniform vec3 uColor; uniform float uTime; uniform float uAlpha;
varying vec2 vUv;
void main() {
  float a = pow(1.0 - vUv.y, 2.2);
  float lines = 0.55 + 0.45 * sin(vUv.y * 60.0 - uTime * 5.0);
  float edge = smoothstep(0.0, 0.04, vUv.y) ;
  gl_FragColor = vec4(uColor, a * lines * uAlpha * edge + pow(1.0 - vUv.y, 30.0) * 0.6 * uAlpha);
}
`;

const beamFrag = /* glsl */`
uniform vec3 uColor; uniform float uTime; uniform float uAlpha;
varying vec2 vUv;
void main() {
  float a = pow(1.0 - vUv.y, 1.5) * (0.5 + 0.5 * sin(vUv.y * 30.0 - uTime * 3.0));
  float side = 1.0 - abs(vUv.x - 0.5) * 2.0;
  gl_FragColor = vec4(uColor, a * uAlpha * 0.5 * (0.4 + 0.6 * side));
}
`;

export class Level {
  constructor(game, data, quality) {
    this.game = game;
    this.data = data;
    this.quality = quality;
    this.theme = THEMES[data.theme];
    this.group = new THREE.Group();
    this.world = new CollisionWorld();
    this.fragiles = [];
    this.animated = [];
    this.curtainMats = [];
    this.coreState = [];
    this.time = 0;
    this.disposables = [];
    this.build();
  }

  build() {
    const d = this.data, th = this.theme, themeId = d.theme;
    const mats = {
      top: surfaceMaterial(themeId, 'top', th.top),
      side: surfaceMaterial(themeId, 'side', th.side),
      special: surfaceMaterial(themeId, 'special', th.special),
      start: surfaceMaterial(themeId, 'special', th.special),
      finish: surfaceMaterial(themeId, 'finishTop', th.special, { tint: '#ffe2a8' }),
      fragileTop: surfaceMaterial(themeId, 'top', th.top, { tint: '#ff8f7a', emissive: '#ff2a00', emissiveIntensity: 0.25 }),
      ice: surfaceMaterial(themeId, 'iceTop', { tex: 'ice', rough: 0.08, metal: 0.15 }),
      ramp: surfaceMaterial(themeId, 'rampSide', th.side.tex === 'metal' ? th.side : { ...th.top }),
    };
    if (mats.fragileTop.emissiveMap == null && !mats.fragileTop.emissive) mats.fragileTop.emissive = new THREE.Color('#ff2a00');
    this.mats = mats;

    if (d.arch) {
      this.archMats = archMaterials(d.style);
      this.archPart = buildArchPart(this, d, this.archMats);
      this.mats.fragileTop = this.archMats.fragile.top;
    } else {
      const built = this._buildGeometry(d.blocks, d.ramps);
      this.staticMeshes = built.meshes;
      this.disposables.push(...built.geos);
    }

    this._buildZones();
    this._buildBoosters();
    this._buildLaunchers();
    this._buildCoins();
    this._buildCores();
    this._buildTargets();
    if (!d.arch) this._buildFailPlane();
    if (!d.arch || !this.archMats.style.roof) this._buildDecor();
    this._buildParticles();
  }

  // Animated liquid surfaces (shared per type).
  liquidMaterial(type) {
    this._liquids = this._liquids || {};
    if (this._liquids[type]) return this._liquids[type];
    let mat;
    switch (type) {
      case 'lava': {
        const ph = T.photoTexture('lava');
        const tx = T.lava();
        mat = new THREE.MeshStandardMaterial({ map: ph.map, normalMap: ph.normalMap, emissiveMap: ph.map, emissive: 0xffffff, emissiveIntensity: 1.5, roughness: 0.85 });
        void tx;
        break;
      }
      case 'toxic': {
        const tx = T.toxic();
        mat = new THREE.MeshStandardMaterial({ map: tx.map, normalMap: tx.normalMap, emissiveMap: tx.emissiveMap, emissive: 0xffffff, emissiveIntensity: 1.3, roughness: 0.25 });
        break;
      }
      case 'void': {
        const tx = T.voidGrid('void', this.theme.failColor || '#b04cff');
        mat = new THREE.MeshStandardMaterial({ map: tx.map, emissiveMap: tx.emissiveMap, emissive: 0xffffff, emissiveIntensity: 1.6, roughness: 0.4, metalness: 0.6 });
        break;
      }
      case 'water':
      default: {
        const tx = T.water('water', '#1d6f9a');
        mat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#1a5f86'), normalMap: tx.normalMap, normalScale: new THREE.Vector2(0.7, 0.7), roughness: 0.05, metalness: 0.4, envMapIntensity: 1.6, transparent: true, opacity: 0.92 });
      }
    }
    this._liquids[type] = mat;
    this.liquidMats = this.liquidMats || [];
    this.liquidMats.push({ mat, type });
    this.disposables.push(mat);
    return mat;
  }

  _buildGeometry(blocks, ramps) {
    const mats = this.mats, th = this.theme;
    const buckets = new Map();
    const bucket = (k) => { if (!buckets.has(k)) buckets.set(k, new Bucket()); return buckets.get(k); };
    const trimBucket = [];
    const out = { meshes: [], brushes: [], geos: [], fragiles: [] };

    for (const blk of blocks) {
      const kind = blk.kind;
      const brush = boxBrush(blk.min, blk.max, { kind, material: blk.mat, data: blk.data || null });
      blk.brush = brush;
      this.world.add(brush);
      out.brushes.push(brush);
      const topKey = blk.mat === 'fragile' ? 'fragileTop' : blk.mat === 'ice' ? 'ice' : (blk.mat || 'top');
      if (kind === 'fragile') {
        out.fragiles.push(this._buildFragile(blk, brush, mats.fragileTop, mats.side));
        continue;
      }
      const polys = brushPolygons(brush);
      for (const p of polys) {
        const isTop = p.normal[1] > 0.7;
        bucket(isTop ? topKey : 'side').addPoly(p.verts, p.normal);
      }
      const h = blk.max[1] - blk.min[1];
      const band = new THREE.BoxGeometry(blk.max[0] - blk.min[0] + 1.2, Math.min(5, h * 0.2), blk.max[2] - blk.min[2] + 1.2);
      band.translate((blk.min[0] + blk.max[0]) / 2, blk.max[1] - 6, (blk.min[2] + blk.max[2]) / 2);
      trimBucket.push(band);
    }

    for (const r of ramps || []) {
      const brush = rampBrush(r.pts, { kind: 'solid', material: 'ramp' });
      this.world.add(brush);
      out.brushes.push(brush);
      for (const p of brushPolygons(brush)) bucket(p.normal[1] > 0.7 ? 'top' : 'ramp').addPoly(p.verts, p.normal);
      const a = new THREE.Vector3(...r.pts.T0), b = new THREE.Vector3(...r.pts.T1);
      const len = a.distanceTo(b);
      const g = new THREE.BoxGeometry(6, 6, len);
      const m = new THREE.Matrix4().lookAt(a, b, new THREE.Vector3(0, 1, 0));
      g.applyMatrix4(m);
      g.translate((a.x + b.x) / 2, (a.y + b.y) / 2 + 1, (a.z + b.z) / 2);
      trimBucket.push(g);
    }

    for (const [k, bk] of buckets) {
      const geo = bk.geometry();
      if (!geo) continue;
      const mesh = new THREE.Mesh(geo, mats[k] || mats.top);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      this.group.add(mesh);
      out.meshes.push(mesh);
      out.geos.push(geo);
    }
    if (trimBucket.length) {
      const tg = mergeGeometries(trimBucket, false);
      trimBucket.forEach(g => g.dispose());
      const trim = new THREE.Mesh(tg, glowMaterial(th.trim, th.trimIntensity));
      trim.matrixAutoUpdate = false;
      this.group.add(trim);
      out.meshes.push(trim);
      out.geos.push(tg);
    }
    return out;
  }

  // Endless mode: stream chunks in and out.
  appendChunk(blocks, coins) {
    const built = this._buildGeometry(blocks, []);
    const coinObjs = coins.map(p => ({ p, taken: false }));
    this.coinList.push(...coinObjs);
    return { built, coinObjs };
  }

  appendArchChunk(part, coins) {
    const built = buildArchPart(this, part, this.archMats);
    this.fragiles.push(...built.fragiles.filter(f => !this.fragiles.includes(f)));
    const coinObjs = coins.map(p => ({ p, taken: false }));
    this.coinList.push(...coinObjs);
    this.archChunks = this.archChunks || [];
    this.archChunks.push(built);
    return { built, coinObjs };
  }

  removeArchChunk(ch) {
    disposeArchPart(this, ch.built);
    if (this.archChunks) this.archChunks = this.archChunks.filter(c => c !== ch.built);
    const set = new Set(ch.coinObjs);
    this.coinList = this.coinList.filter(c => !set.has(c));
  }

  removeChunk(chunk) {
    for (const m of chunk.built.meshes) m.removeFromParent();
    for (const g of chunk.built.geos) g.dispose();
    for (const b of chunk.built.brushes) this.world.remove(b);
    for (const f of chunk.built.fragiles) {
      f.mesh.removeFromParent();
      const i = this.fragiles.indexOf(f);
      if (i >= 0) this.fragiles.splice(i, 1);
    }
    const set = new Set(chunk.coinObjs);
    this.coinList = this.coinList.filter(c => !set.has(c));
  }

  _buildFragile(blk, brush, topMat, sideMat, keepUV = false) {
    const sx = blk.max[0] - blk.min[0], sy = blk.max[1] - blk.min[1], sz = blk.max[2] - blk.min[2];
    const geo = new THREE.BoxGeometry(sx, sy, sz);
    // world-scale UVs
    const uv = geo.attributes.uv;
    for (let i = 0; i < (keepUV ? 0 : uv.count); i++) {
      const face = Math.floor(i / 4);
      const sxx = face < 2 ? sz : sx, syy = face === 2 || face === 3 ? sz : sy;
      uv.setXY(i, uv.getX(i) * sxx * UV_SCALE, uv.getY(i) * syy * UV_SCALE);
    }
    const mesh = new THREE.Mesh(geo, [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
    mesh.position.set((blk.min[0] + blk.max[0]) / 2, (blk.min[1] + blk.max[1]) / 2, (blk.min[2] + blk.max[2]) / 2);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    // crack-glow outline
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0xff5a2a, transparent: true, opacity: 0.8 }));
    mesh.add(edges);
    this.group.add(mesh);
    this.disposables.push(geo, edges.geometry, edges.material);
    const f = { brush, mesh, home: mesh.position.clone(), state: 'idle', t: 0 };
    this.fragiles.push(f);
    return f;
  }

  touchFragile(brush) {
    const f = this.fragiles.find(x => x.brush === brush);
    if (f && f.state === 'idle') { f.state = 'shaking'; f.t = 0; }
  }

  resetFragiles() {
    if (this.game) this.game.shadowKey = "";
    for (const f of this.fragiles) {
      f.state = 'idle'; f.t = 0;
      f.brush.active = true;
      f.mesh.visible = true;
      f.mesh.position.copy(f.home);
      f.mesh.rotation.set(0, 0, 0);
    }
  }

  _curtain(zone, color, height = 80) {
    const mat = new THREE.ShaderMaterial({
      vertexShader: curtainVert, fragmentShader: curtainFrag,
      uniforms: { uColor: { value: new THREE.Color(color) }, uTime: { value: 0 }, uAlpha: { value: 0.32 } },
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    });
    this.curtainMats.push(mat);
    const [x0, y0, z0] = zone.min, [x1, , z1] = zone.max;
    const geos = [];
    const mk = (w, cx, cz, rotY) => {
      const g = new THREE.PlaneGeometry(w, height);
      g.rotateY(rotY);
      g.translate(cx, y0 + height / 2 + 0.5, cz);
      geos.push(g);
    };
    mk(x1 - x0, (x0 + x1) / 2, z0 + 1, 0);
    mk(x1 - x0, (x0 + x1) / 2, z1 - 1, 0);
    mk(z1 - z0, x0 + 1, (z0 + z1) / 2, Math.PI / 2);
    mk(z1 - z0, x1 - 1, (z0 + z1) / 2, Math.PI / 2);
    const geo = mergeGeometries(geos);
    geos.forEach(g => g.dispose());
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 5;
    this.group.add(mesh);
    this.disposables.push(geo, mat);
    return { mesh, mat };
  }

  _gate(zone, text, color, heading) {
    const cx = (zone.min[0] + zone.max[0]) / 2, cz = (zone.min[2] + zone.max[2]) / 2, y = zone.min[1];
    const w = Math.min(zone.max[0] - zone.min[0], zone.max[2] - zone.min[2]) * 0.92;
    const g = new THREE.Group();
    const postMat = this.mats.side;
    const glow = glowMaterial(color, 1.7);
    const H = 230;
    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(22, H, 22), postMat);
      post.position.set(s * w / 2, H / 2, 0);
      post.castShadow = true;
      g.add(post);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(5, H * 0.85, 2), glow);
      strip.position.set(s * w / 2, H / 2, 11.5);
      g.add(strip);
      const strip2 = strip.clone(); strip2.position.z = -11.5; g.add(strip2);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(w + 30, 46, 26), postMat);
    beam.position.set(0, H, 0);
    beam.castShadow = true;
    g.add(beam);
    const lt = T.labelTexture(text, '#ffffff', color);
    const lm = new THREE.MeshBasicMaterial({ map: lt, transparent: true, depthWrite: false, color: new THREE.Color(1.6, 1.6, 1.6) });
    for (const s of [1, -1]) {
      const label = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, w * 0.2), lm);
      label.position.set(0, H + 60, s * 2);
      if (s < 0) label.rotation.y = Math.PI;
      g.add(label);
    }
    const bstrip = new THREE.Mesh(new THREE.BoxGeometry(w + 32, 4, 27), glow);
    bstrip.position.set(0, H - 25, 0);
    g.add(bstrip);
    g.position.set(cx, y, cz);
    g.rotation.y = heading;
    this.group.add(g);
    this.disposables.push(lm);
    return g;
  }

  _buildZones() {
    const d = this.data;
    if (d.zones.start) {
      this.startCurtain = this._curtain(d.zones.start, '#3dff8b');
      // gate at the far edge of the start zone along spawn heading
      const z = d.zones.start;
      const yaw = d.spawn.yaw;
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      const half = (z.max[0] - z.min[0]) / 2;
      const gz = { min: [z.min[0] + fx * half, z.min[1], z.min[2] + fz * half], max: [z.max[0] + fx * half, z.max[1], z.max[2] + fz * half] };
      if (!d.arch) this._gate(gz, 'START', '#3dff8b', yaw);
    }
    if (d.zones.end) {
      this.endCurtain = this._curtain(d.zones.end, '#ffcc33', 150);
      if (!d.arch) this._gate(d.zones.end, 'FINISH', '#ffcc33', 0);
      // trophy hologram
      const z = d.zones.end;
      const tro = new THREE.Mesh(new THREE.TorusKnotGeometry(26, 7, 96, 12), new THREE.MeshStandardMaterial({ color: 0xffd34d, metalness: 1, roughness: 0.2, emissive: 0x996600, emissiveIntensity: 0.6 }));
      tro.position.set((z.min[0] + z.max[0]) / 2, z.min[1] + 130, (z.min[2] + z.max[2]) / 2);
      this.group.add(tro);
      this.animated.push((t) => { tro.rotation.y = t * 1.2; tro.position.y = z.min[1] + 130 + Math.sin(t * 2) * 8; });
      this.disposables.push(tro.geometry, tro.material);
    }
    this.cpVisuals = [];
    const ringGeo = new THREE.TorusGeometry(70, 4, 12, 64);
    this.disposables.push(ringGeo);
    for (const cp of d.checkpoints) {
      if (cp.index === 0) { this.cpVisuals.push(null); continue; }
      const cur = this._curtain(cp, '#36c6ff', 90);
      const cx = (cp.min[0] + cp.max[0]) / 2, cz = (cp.min[2] + cp.max[2]) / 2;
      const ringMat = glowMaterial('#36c6ff', 2.5).clone();
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(cx, cp.min[1] + 110, cz);
      const ring2 = new THREE.Mesh(ringGeo, ringMat);
      ring2.scale.setScalar(0.7);
      ring.add(ring2);
      this.group.add(ring);
      // light beam
      const beamMat = new THREE.ShaderMaterial({
        vertexShader: curtainVert, fragmentShader: beamFrag,
        uniforms: { uColor: { value: new THREE.Color('#36c6ff') }, uTime: { value: 0 }, uAlpha: { value: 1 } },
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(60, 60, d.arch ? 240 : 600, 24, 1, true), beamMat);
      beam.geometry.translate(0, d.arch ? 120 : 300, 0);
      beam.position.set(cx, cp.min[1], cz);
      this.group.add(beam);
      this.curtainMats.push(beamMat);
      this.disposables.push(ringMat, beamMat, beam.geometry);
      const vis = { ring, ring2, ringMat, beamMat, curtain: cur, reached: false };
      this.cpVisuals.push(vis);
      this.animated.push((t) => {
        ring.rotation.y = t * 0.9;
        ring.rotation.x = Math.sin(t * 0.7) * 0.3 + Math.PI / 2 * 0.0;
        ring2.rotation.x = t * 1.7;
        ring.position.y = cp.min[1] + 110 + Math.sin(t * 1.5 + cx) * 6;
      });
    }
  }

  markCheckpoint(index) {
    const v = this.cpVisuals[index];
    if (!v || v.reached) return;
    v.reached = true;
    const c = new THREE.Color('#3dff8b');
    v.ringMat.color.copy(c).multiplyScalar(2.5);
    v.beamMat.uniforms.uColor.value.copy(c);
    v.curtain.mat.uniforms.uColor.value.copy(c);
  }

  resetCheckpoints() {
    for (const v of this.cpVisuals) {
      if (!v) continue;
      v.reached = false;
      const c = new THREE.Color('#36c6ff');
      v.ringMat.color.copy(c).multiplyScalar(2.5);
      v.beamMat.uniforms.uColor.value.copy(c);
      v.curtain.mat.uniforms.uColor.value.copy(c);
    }
  }

  // flight rings (cyan) and surf end gates (gold): spinning glowing hoops
  _buildLaunchers() {
    this.launchMeshes = [];
    for (const L of this.data.launchers || []) {
      const gate = L.kind === 'gate';
      const geo = new THREE.TorusGeometry(L.r, gate ? 15 : 9, 10, 56);
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(gate ? '#ffbf1a' : '#1fd6ff').multiplyScalar(1.15), toneMapped: false });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(L.pos[0], L.pos[1], L.pos[2]);
      m.rotation.order = 'YXZ';
      m.rotation.y = Math.atan2(L.dir[0], L.dir[1]);
      const inner = new THREE.Mesh(new THREE.CircleGeometry(L.r * 0.96, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(gate ? '#ffb020' : '#2fd0ff'), transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.add(inner);
      this.group.add(m);
      this.launchMeshes.push(m);
      this.disposables.push(geo, mat, inner.geometry, inner.material);
    }
  }

  _buildBoosters() {
    const d = this.data;
    const arrowTex = T.arrowStrip('#00ffd0');
    const arrowTex2 = T.arrowStrip('#ffb020');
    this.boosterMats = [];
    for (const b of d.boosters) {
      const tex = arrowTex.clone();
      tex.needsUpdate = true;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(1, 1.5);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: new THREE.Color(2, 2, 2) });
      const w = b.max[0] - b.min[0];
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, w), mat);
      plane.rotation.x = -Math.PI / 2;
      plane.rotation.z = Math.atan2(b.dir[0], b.dir[2]) + Math.PI;
      plane.position.set(b.pos[0], b.pos[1] + 0.8, b.pos[2]);
      this.group.add(plane);
      this.boosterMats.push(tex);
      this.disposables.push(tex, mat, plane.geometry);
    }
    this.padVisuals = [];
    for (const p of d.pads) {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(64, 72, 10, 32), new THREE.MeshStandardMaterial({ color: 0x222a33, metalness: 0.9, roughness: 0.3 }));
      base.position.y = 5;
      g.add(base);
      const ringMat = glowMaterial('#ffb020', 3);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(52, 4, 8, 40), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 11;
      g.add(ring);
      const top = new THREE.Mesh(new THREE.CircleGeometry(48, 32), new THREE.MeshBasicMaterial({ map: arrowTex2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      top.rotation.x = -Math.PI / 2;
      top.position.y = 10.5;
      g.add(top);
      const beamMat = new THREE.ShaderMaterial({
        vertexShader: curtainVert, fragmentShader: beamFrag,
        uniforms: { uColor: { value: new THREE.Color('#ffb020') }, uTime: { value: 0 }, uAlpha: { value: 1 } },
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      });
      this.curtainMats.push(beamMat);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(50, 50, 260, 24, 1, true), beamMat);
      beam.position.y = 140;
      g.add(beam);
      g.position.set(p.pos[0], p.pos[1], p.pos[2]);
      this.group.add(g);
      this.padVisuals.push({ ring, g });
      this.disposables.push(base.geometry, base.material, ring.geometry, top.geometry, top.material, beam.geometry, beamMat);
      this.animated.push((t) => { ring.scale.setScalar(1 + Math.sin(t * 6) * 0.06); top.rotation.z = t; });
    }
  }

  _buildCoins() {
    const d = this.data;
    const geo = new THREE.CylinderGeometry(11, 11, 3, 24);
    geo.rotateX(Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffc83d, metalness: 1, roughness: 0.22, emissive: 0xff9a00, emissiveIntensity: 0.55 });
    this.coinList = d.coins.map(p => ({ p, taken: false }));
    this.coinCap = d.endless ? 400 : Math.max(1, d.coins.length);
    this.coinMesh = new THREE.InstancedMesh(geo, mat, this.coinCap);
    this.coinMesh.count = Math.min(this.coinCap, this.coinList.length);
    this.coinMesh.frustumCulled = false;
    this.group.add(this.coinMesh);
    this.disposables.push(geo, mat);
    this._dummy = new THREE.Object3D();
    this.updateCoins(0);
  }

  updateCoins(t) {
    const dm = this._dummy;
    const n = Math.min(this.coinCap, this.coinList.length);
    this.coinMesh.count = n;
    for (let i = 0; i < n; i++) {
      const co = this.coinList[i], c = co.p;
      if (co.taken) dm.scale.setScalar(0.0001);
      else dm.scale.setScalar(1);
      dm.position.set(c[0], c[1] + Math.sin(t * 2.5 + i) * 4, c[2]);
      dm.rotation.set(0, t * 2.4 + i * 0.7, 0);
      dm.updateMatrix();
      this.coinMesh.setMatrixAt(i, dm.matrix);
    }
    this.coinMesh.instanceMatrix.needsUpdate = true;
  }

  resetCoins() { for (const c of this.coinList) c.taken = false; }

  _buildCores() {
    const d = this.data;
    this.cores = [];
    const coreGeo = new THREE.IcosahedronGeometry(16, 0);
    const shellGeo = new THREE.IcosahedronGeometry(24, 1);
    const ringGeo = new THREE.TorusGeometry(30, 1.6, 6, 48);
    this.disposables.push(coreGeo, shellGeo, ringGeo);
    const sprite = T.particleSprite();
    d.cores.forEach((pos, i) => {
      const g = new THREE.Group();
      const core = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({ color: 0xc58bff, emissive: 0xa040ff, emissiveIntensity: 2.2, metalness: 0.3, roughness: 0.2, flatShading: true }));
      const shell = new THREE.Mesh(shellGeo, new THREE.MeshBasicMaterial({ color: 0xd9a8ff, wireframe: true, transparent: true, opacity: 0.45 }));
      const r1 = new THREE.Mesh(ringGeo, glowMaterial('#c77dff', 2.2));
      const r2 = new THREE.Mesh(ringGeo, glowMaterial('#7df9ff', 2.2));
      r2.scale.setScalar(1.25);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprite, color: 0xb36bff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.8 }));
      halo.scale.setScalar(150);
      g.add(core, shell, r1, r2, halo);
      g.position.set(pos[0], pos[1], pos[2]);
      this.group.add(g);
      this.cores.push({ g, core, shell, r1, r2, pos, collected: false, i });
      this.disposables.push(core.material, shell.material, halo.material);
    });
  }

  // Slashable crystal targets (knife gameplay).
  _buildTargets() {
    this.targets = [];
    const pts = this.data.targets || [];
    if (!pts.length) return;
    const crystalGeo = new THREE.OctahedronGeometry(13, 0);
    crystalGeo.scale(1, 1.7, 1);
    const coreGeo = new THREE.OctahedronGeometry(6, 0);
    const ringGeo = new THREE.TorusGeometry(24, 1.4, 6, 40);
    this.disposables.push(crystalGeo, coreGeo, ringGeo);
    const sprite = T.particleSprite();
    const colors = ['#36e2ff', '#ff3df0', '#ffcc33'];
    pts.forEach((pos, i) => {
      const color = new THREE.Color(colors[i % colors.length]);
      const g = new THREE.Group();
      const shell = new THREE.Mesh(crystalGeo, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.7, metalness: 0.3, roughness: 0.1, flatShading: true, transparent: true, opacity: 0.88 }));
      const core = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: color.clone().multiplyScalar(3) }));
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: color.clone().multiplyScalar(2), transparent: true, opacity: 0.8 }));
      ring.rotation.x = Math.PI / 2;
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprite, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.6 }));
      halo.scale.setScalar(90);
      g.add(shell, core, ring, halo);
      g.position.set(pos[0], pos[1], pos[2]);
      this.group.add(g);
      this.disposables.push(shell.material, core.material, ring.material, halo.material);
      this.targets.push({ pos, g, ring, shell, color, broken: false, i });
    });
  }

  resetTargets() { for (const t of this.targets || []) { t.broken = false; t.g.visible = true; } }

  setCoreCollected(i, collected) {
    const c = this.cores[i];
    if (!c) return;
    c.collected = collected;
    c.g.visible = !collected;
  }

  _buildFailPlane() {
    const d = this.data, th = this.theme;
    const b = d.bounds;
    const cx = (b.min[0] + b.max[0]) / 2, cz = (b.min[2] + b.max[2]) / 2;
    const size = Math.max(b.max[0] - b.min[0], b.max[2] - b.min[2]) + 30000;
    let mat;
    const geo = new THREE.PlaneGeometry(size, size);
    geo.rotateX(-Math.PI / 2);
    const rep = size / 1024;
    const setRep = (t) => { if (t) { t.repeat.set(rep, rep); } };
    switch (th.fail) {
      case 'lava': {
        const tx = T.lava();
        mat = new THREE.MeshStandardMaterial({ map: tx.map, normalMap: tx.normalMap, emissiveMap: tx.emissiveMap, emissive: 0xffffff, emissiveIntensity: 2.2, roughness: 0.9 });
        break;
      }
      case 'water': {
        const tx = T.water('water', th.failColor);
        mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(th.failColor), normalMap: tx.normalMap, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.06, metalness: 0.35, envMapIntensity: 1.4 });
        break;
      }
      case 'void': {
        const tx = T.voidGrid('void', th.failColor);
        mat = new THREE.MeshStandardMaterial({ map: tx.map, emissiveMap: tx.emissiveMap, emissive: 0xffffff, emissiveIntensity: 1.6, roughness: 0.4, metalness: 0.6 });
        break;
      }
      case 'toxic': {
        const tx = T.toxic();
        mat = new THREE.MeshStandardMaterial({ map: tx.map, normalMap: tx.normalMap, emissiveMap: tx.emissiveMap, emissive: 0xffffff, emissiveIntensity: 1.4, roughness: 0.25 });
        break;
      }
      case 'sand': {
        const tx = T.sandstone('quicksand', '#a8743f');
        mat = new THREE.MeshStandardMaterial({ map: tx.map, normalMap: tx.normalMap, roughness: 1 });
        break;
      }
      case 'clouds':
      default: {
        mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0, depthWrite: false });
      }
    }
    [mat.map, mat.normalMap, mat.emissiveMap].forEach(setRep);
    this.failMat = mat;
    const plane = new THREE.Mesh(geo, mat);
    plane.position.set(cx, d.failY, cz);
    plane.receiveShadow = th.fail !== 'lava' && th.fail !== 'void';
    this.group.add(plane);
    this.failPlane = plane;
    this.disposables.push(geo, mat);
  }

  _buildDecor() {
    const d = this.data, th = this.theme;
    const rng = new RNG((d.def && d.def.seed || 1) * 31 + 7);
    const path = d.path;
    if (!path.length) return;
    const q = this.quality;
    const count = q === 'low' ? 16 : q === 'medium' ? 28 : 40;
    const spots = [];
    let tries = 0;
    while (spots.length < count && tries < count * 20) {
      tries++;
      const p = path[rng.int(0, path.length - 1)];
      const ang = rng.float(0, Math.PI * 2);
      const dist = rng.float(1700, 6500);
      const x = p[0] + Math.cos(ang) * dist, z = p[2] + Math.sin(ang) * dist;
      let ok = true;
      for (let i = 0; i < path.length; i += 1) {
        const pp = path[i];
        if ((pp[0] - x) ** 2 + (pp[2] - z) ** 2 < 1400 * 1400) { ok = false; break; }
      }
      if (ok) spots.push([x, p[1], z, rng.next(), rng.next()]);
    }
    const failY = d.failY;
    const dm = new THREE.Object3D();
    const addInstanced = (geo, mat, list, setter, shadows = false) => {
      if (!list.length) return null;
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((s, i) => { setter(dm, s, i); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); });
      im.instanceMatrix.needsUpdate = true;
      im.castShadow = shadows;
      im.receiveShadow = true;
      this.group.add(im);
      this.disposables.push(geo);
      return im;
    };
    const sideMat = this.mats.side, topMat = this.mats.top;
    switch (th.decor) {
      case 'pillars': {
        const geo = new THREE.BoxGeometry(1, 1, 1);
        addInstanced(geo, sideMat, spots, (o, s) => {
          const w = 180 + s[3] * 420, h = 900 + s[4] * 2600;
          o.position.set(s[0], failY - 200 + h / 2 + s[1] * 0.3, s[2]);
          o.scale.set(w, h, w * (0.6 + s[4] * 0.8));
          o.rotation.set(0, s[3] * 3, 0);
        });
        const rg = new THREE.BoxGeometry(1, 1, 1);
        addInstanced(rg, glowMaterial(th.trim, th.trimIntensity), spots.filter((_, i) => i % 3 === 0), (o, s) => {
          const w = 180 + s[3] * 420, h = 900 + s[4] * 2600;
          o.position.set(s[0], failY - 200 + h * 0.82 + s[1] * 0.3, s[2]);
          o.scale.set(w + 6, 14, w * (0.6 + s[4] * 0.8) + 6);
          o.rotation.set(0, s[3] * 3, 0);
        });
        break;
      }
      case 'city': {
        const win = windowTexture(th.accent, th.trim);
        const mat = new THREE.MeshStandardMaterial({ color: 0x15182a, metalness: 0.7, roughness: 0.35, emissiveMap: win, emissive: 0xffffff, emissiveIntensity: 1.1, map: win });
        win.repeat.set(1, 2);
        const geo = new THREE.BoxGeometry(1, 1, 1);
        addInstanced(geo, mat, spots, (o, s) => {
          const w = 260 + s[3] * 520, h = 1400 + s[4] * 4200;
          o.position.set(s[0], failY - 400 + h / 2, s[2]);
          o.scale.set(w, h, w);
          o.rotation.set(0, 0, 0);
        });
        this.disposables.push(mat, win);
        // antenna lights
        const lg = new THREE.SphereGeometry(18, 8, 6);
        addInstanced(lg, glowMaterial('#ff2050', 4), spots.filter((_, i) => i % 2 === 0), (o, s) => {
          const h = 1400 + s[4] * 4200;
          o.position.set(s[0], failY - 400 + h + 30, s[2]);
          o.scale.setScalar(1);
        });
        break;
      }
      case 'mesas': {
        const geo = new THREE.CylinderGeometry(0.75, 1, 1, 9, 3);
        jitterGeometry(geo, rng, 0.08);
        addInstanced(geo, sideMat, spots, (o, s) => {
          const w = 500 + s[3] * 1200, h = 500 + s[4] * 1500;
          o.position.set(s[0], failY - 100 + h / 2, s[2]);
          o.scale.set(w, h, w * (0.7 + s[3] * 0.5));
          o.rotation.set(0, s[4] * 6, 0);
        });
        break;
      }
      case 'crystals': {
        const geo = new THREE.OctahedronGeometry(1, 0);
        geo.scale(0.35, 1, 0.35);
        const mat = new THREE.MeshStandardMaterial({ color: 0x9fe8ff, metalness: 0.1, roughness: 0.05, emissive: 0x2a8fff, emissiveIntensity: 0.35, transparent: true, opacity: 0.85, envMapIntensity: 2 });
        addInstanced(geo, mat, spots, (o, s) => {
          const h = 500 + s[4] * 1900;
          o.position.set(s[0], failY + h * 0.3, s[2]);
          o.scale.set(h * 0.9, h, h * 0.9);
          o.rotation.set((s[3] - 0.5) * 0.5, s[4] * 6, (s[4] - 0.5) * 0.5);
        });
        this.disposables.push(mat);
        break;
      }
      case 'spires': {
        const geo = new THREE.ConeGeometry(1, 1, 7, 4);
        jitterGeometry(geo, rng, 0.06);
        addInstanced(geo, sideMat, spots, (o, s) => {
          const h = 900 + s[4] * 2800, w = 160 + s[3] * 360;
          o.position.set(s[0], failY + h / 2 - 60, s[2]);
          o.scale.set(w, h, w);
          o.rotation.set((s[3] - 0.5) * 0.2, s[4] * 6, 0);
        });
        break;
      }
      case 'islands': {
        const rock = new THREE.ConeGeometry(1, 1, 9, 3);
        rock.rotateX(Math.PI);
        jitterGeometry(rock, rng, 0.1);
        const gt = T.grass('grass', '#6fae46');
        const grassMat = new THREE.MeshStandardMaterial({ map: gt.map, normalMap: gt.normalMap, roughness: 0.95 });
        const top = new THREE.CylinderGeometry(1, 1, 1, 9);
        const rockMat = surfaceMaterial('temple', 'rock', { tex: 'concrete', base: '#9b8f80', rough: 0.95 });
        const set = (o, s, yOff = 0, sy = 1) => {
          const w = 250 + s[3] * 700;
          const y = s[1] - 300 + (s[4] - 0.5) * 900;
          o.position.set(s[0], y + yOff * w, s[2]);
          o.scale.set(w, w * (sy === 1 ? 1.4 : 0.08), w);
          o.rotation.set(0, s[3] * 6, 0);
        };
        addInstanced(rock, rockMat, spots, (o, s) => set(o, s, -0.7));
        addInstanced(top, grassMat, spots, (o, s) => set(o, s, 0.0, 0));
        this.disposables.push(grassMat);
        break;
      }
      case 'tanks': {
        const geo = new THREE.CylinderGeometry(1, 1, 1, 24);
        const mat = new THREE.MeshStandardMaterial({ color: 0x7a838c, metalness: 0.85, roughness: 0.35 });
        addInstanced(geo, mat, spots, (o, s) => {
          const w = 200 + s[3] * 400, h = 500 + s[4] * 1400;
          o.position.set(s[0], failY + h / 2 - 50, s[2]);
          o.scale.set(w, h, w);
        });
        const cap = new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2);
        addInstanced(cap, mat, spots, (o, s) => {
          const w = 200 + s[3] * 400, h = 500 + s[4] * 1400;
          o.position.set(s[0], failY + h - 50, s[2]);
          o.scale.set(w, w * 0.5, w);
        });
        const band = new THREE.CylinderGeometry(1.02, 1.02, 1, 24, 1, true);
        addInstanced(band, glowMaterial(th.trim, 2), spots, (o, s) => {
          const w = 200 + s[3] * 400, h = 500 + s[4] * 1400;
          o.position.set(s[0], failY + h * 0.7, s[2]);
          o.scale.set(w, 24, w);
        });
        this.disposables.push(mat);
        break;
      }
      case 'asteroids': {
        const geo = new THREE.IcosahedronGeometry(1, 1);
        jitterGeometry(geo, rng, 0.25);
        geo.computeVertexNormals();
        const mat = surfaceMaterial('orbit', 'rock', { tex: 'concrete', base: '#6b6670', rough: 0.95 });
        addInstanced(geo, mat, spots, (o, s) => {
          const w = 80 + s[3] * 600;
          o.position.set(s[0], s[1] + (s[4] - 0.5) * 2400, s[2]);
          o.scale.set(w, w * (0.6 + s[4] * 0.6), w);
          o.rotation.set(s[3] * 6, s[4] * 6, 0);
        });
        // ring station
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2600, 120, 16, 96), new THREE.MeshStandardMaterial({ color: 0xc8ccd4, metalness: 0.9, roughness: 0.3 }));
        const b = d.bounds;
        ring.position.set((b.min[0] + b.max[0]) / 2 + 6000, 1500, (b.min[2] + b.max[2]) / 2 - 5000);
        ring.rotation.set(1.1, 0.3, 0);
        this.group.add(ring);
        const ringGlow = new THREE.Mesh(new THREE.TorusGeometry(2600, 30, 8, 96), glowMaterial('#4cc9ff', 3));
        ring.add(ringGlow);
        ringGlow.position.z = 120;
        this.animated.push((t) => { ring.rotation.z = t * 0.02; });
        this.disposables.push(ring.geometry, ring.material, ringGlow.geometry);
        break;
      }
      default: break;
    }
  }

  _buildParticles() {
    const type = this.theme.particles;
    if (type === 'none') return;
    const q = this.quality;
    const N = q === 'low' ? 150 : q === 'medium' ? 350 : 600;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3);
    const seed = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 2400;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1400;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2400;
      seed[i] = Math.random();
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const cfg = {
      snow: { color: 0xffffff, size: 7, add: false, vy: -60, sway: 30, opacity: 0.9 },
      embers: { color: 0xff7a2a, size: 6, add: true, vy: 70, sway: 40, opacity: 1 },
      dust: { color: 0xfff0d0, size: 4, add: true, vy: 4, sway: 12, opacity: 0.4 },
      sparks: { color: 0x7af7ff, size: 5, add: true, vy: 30, sway: 10, opacity: 0.8 },
      spores: { color: 0xaaff66, size: 6, add: true, vy: 10, sway: 25, opacity: 0.7 },
      petals: { color: 0xffd0e8, size: 8, add: false, vy: -30, sway: 60, opacity: 0.9 },
    }[type] || { color: 0xffffff, size: 4, add: true, vy: 0, sway: 10, opacity: 0.5 };
    const mat = new THREE.PointsMaterial({
      color: cfg.color, size: cfg.size, map: T.particleSprite(), transparent: true, opacity: cfg.opacity,
      depthWrite: false, blending: cfg.add ? THREE.AdditiveBlending : THREE.NormalBlending, sizeAttenuation: true,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.group.add(pts);
    this.particles = { pts, pos, seed, cfg, N };
    this.disposables.push(geo, mat);
  }

  updateParticles(dt, cam) {
    const P = this.particles;
    if (!P) return;
    const { pos, seed, cfg, N } = P;
    const cx = cam.x, cy = cam.y, cz = cam.z;
    const t = this.time;
    for (let i = 0; i < N; i++) {
      const k = i * 3;
      pos[k + 1] += cfg.vy * dt * (0.6 + seed[i] * 0.8);
      pos[k] += Math.sin(t * 0.7 + seed[i] * 20) * cfg.sway * dt;
      pos[k + 2] += Math.cos(t * 0.6 + seed[i] * 17) * cfg.sway * dt;
      // wrap around camera
      let dx = pos[k] - cx, dy = pos[k + 1] - cy, dz = pos[k + 2] - cz;
      if (dx > 1200) pos[k] -= 2400; else if (dx < -1200) pos[k] += 2400;
      if (dy > 700) pos[k + 1] -= 1400; else if (dy < -700) pos[k + 1] += 1400;
      if (dz > 1200) pos[k + 2] -= 2400; else if (dz < -1200) pos[k + 2] += 2400;
    }
    P.pts.geometry.attributes.position.needsUpdate = true;
  }

  update(dt, camPos) {
    if (this.launchMeshes) {
      this._lt = (this._lt || 0) + dt;
      for (let i = 0; i < this.launchMeshes.length; i++) {
        const m = this.launchMeshes[i];
        m.rotation.z += dt * 0.9;
        const k = 1 + Math.sin(this._lt * 4 + i) * 0.05;
        m.scale.set(k, k, k);
      }
    }
    this.time += dt;
    const t = this.time;
    for (const fn of this.animated) fn(t);
    for (const m of this.curtainMats) m.uniforms.uTime.value = t;
    this.updateCoins(t);
    for (const tg of this.targets || []) {
      if (tg.broken) continue;
      tg.g.rotation.y = t * 1.4 + tg.i;
      tg.ring.rotation.y = t * 2.2;
      tg.ring.rotation.x = Math.PI / 2 + Math.sin(t * 1.3 + tg.i) * 0.4;
      tg.g.position.y = tg.pos[1] + Math.sin(t * 2 + tg.i) * 5;
    }
    for (const c of this.cores) {
      if (c.collected) continue;
      c.core.rotation.y = t * 1.5; c.core.rotation.x = t * 0.7;
      c.shell.rotation.y = -t * 0.6;
      c.r1.rotation.x = t * 2; c.r1.rotation.y = t * 0.5;
      c.r2.rotation.y = t * 1.6; c.r2.rotation.z = t * 0.8;
      c.g.position.y = c.pos[1] + Math.sin(t * 2 + c.i) * 6;
    }
    if (this.boosterMats) for (const tx of this.boosterMats) tx.offset.y = -t * 1.6;
    if (this.liquidMats) {
      for (const { mat, type } of this.liquidMats) {
        const sp = type === 'lava' ? 0.006 : type === 'water' ? 0.012 : type === 'toxic' ? 0.008 : 0.0;
        if (mat.map) mat.map.offset.set(t * sp, t * sp * 0.7);
        if (mat.normalMap) mat.normalMap.offset.set(-t * sp * 0.8, t * sp);
        if (mat.emissiveMap) mat.emissiveMap.offset.set(t * sp, t * sp * 0.7);
        if (type === 'lava' || type === 'toxic') mat.emissiveIntensity = 1.3 + Math.sin(t * 1.4) * 0.3;
      }
    }
    if (this.failMat) {
      const th = this.theme.fail;
      const speed = th === 'lava' ? 0.004 : th === 'water' ? 0.01 : th === 'toxic' ? 0.006 : 0;
      if (this.failMat.map) this.failMat.map.offset.set(t * speed, t * speed * 0.6);
      if (this.failMat.normalMap) this.failMat.normalMap.offset.set(-t * speed * 0.7, t * speed);
      if (this.failMat.emissiveMap) this.failMat.emissiveMap.offset.set(t * speed, t * speed * 0.6);
      if (th === 'lava' || th === 'toxic') this.failMat.emissiveIntensity = 1.8 + Math.sin(t * 1.3) * 0.4;
    }
    // fragile blocks
    for (const f of this.fragiles) {
      if (f.state === 'shaking') {
        f.t += dt;
        f.mesh.position.set(f.home.x + (Math.random() - 0.5) * 3, f.home.y + (Math.random() - 0.5) * 2, f.home.z + (Math.random() - 0.5) * 3);
        if (f.t > 0.42) {
          f.state = 'falling'; f.t = 0; f.brush.active = false; this.game.shadowKey = ""; f.vy = 0;
          this.game && this.game.onFragileBreak && this.game.onFragileBreak(f);
        }
      } else if (f.state === 'falling') {
        f.t += dt;
        f.vy -= 900 * dt;
        f.mesh.position.y += f.vy * dt;
        f.mesh.rotation.x += dt * 0.8;
        f.mesh.rotation.z += dt * 0.5;
        if (f.t > 1.4) { f.mesh.visible = false; f.state = 'gone'; f.t = 0; }
      } else if (f.state === 'gone') {
        f.t += dt;
        if (f.t > 2.2) {
          f.state = 'idle'; f.brush.active = true; f.mesh.visible = true;
          f.mesh.position.copy(f.home); f.mesh.rotation.set(0, 0, 0);
        }
      }
    }
    if (camPos) this.updateParticles(dt, camPos);
  }

  dispose() {
    if (this.archPart) disposeArchPart(this, this.archPart);
    if (this.archChunks) for (const c of this.archChunks) disposeArchPart(this, c);
    for (const d of this.disposables) { try { d.dispose(); } catch (e) { /* ignore */ } }
    this.group.traverse(o => {
      if (o.isMesh && o.geometry && !o.geometry.disposed) { /* shared geos disposed above */ }
    });
    this.group.removeFromParent();
  }
}

function jitterGeometry(geo, rng, amt) {
  const p = geo.attributes.position;
  const map = new Map();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    let o = map.get(key);
    if (!o) { o = [rng.float(-amt, amt), rng.float(-amt, amt), rng.float(-amt, amt)]; map.set(key, o); }
    p.setXYZ(i, p.getX(i) * (1 + o[0]), p.getY(i) * (1 + o[1] * 0.5), p.getZ(i) * (1 + o[2]));
  }
  geo.computeVertexNormals();
}

function windowTexture(c1, c2) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#04050a';
  ctx.fillRect(0, 0, 128, 512);
  // floors of windows with occasional lit bands
  for (let row = 0; row < 32; row++) {
    const y = row * 16 + 4;
    const bandLit = Math.random() < 0.12;
    for (let col = 0; col < 6; col++) {
      const x = 6 + col * 20;
      const lit = bandLit || Math.random() < 0.28;
      if (!lit) { ctx.fillStyle = '#0c1020'; ctx.fillRect(x, y, 14, 9); continue; }
      const r = Math.random();
      ctx.fillStyle = r < 0.6 ? '#ffd9a0' : r < 0.8 ? c1 : c2;
      ctx.globalAlpha = 0.55 + Math.random() * 0.45;
      ctx.fillRect(x, y, 14, 9);
      ctx.globalAlpha = 1;
    }
  }
  // vertical neon accent strip
  ctx.fillStyle = c2;
  ctx.fillRect(0, 0, 3, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
