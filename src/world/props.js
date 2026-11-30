// Stylised low-poly world props (trees, columns, rocks, clouds, islands...).
// Each prop type is a few merged parts; every type is drawn as one
// InstancedMesh per part, so a whole forest costs a handful of draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RNG } from '../core/rng.js';
import * as T from './textures.js';

const defCache = new Map();
const matCache = new Map();

function mat(key, opts) {
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.85, metalness: 0, ...opts });
  matCache.set(key, m);
  return m;
}

function photoMat(key, photo, tint, scale = 1, rough = 0.7) {
  if (matCache.has(key)) return matCache.get(key);
  const src = T.photoTexture(photo);
  const map = src.map.clone(); map.needsUpdate = true; map.repeat.set(scale, scale);
  const m = new THREE.MeshStandardMaterial({ map, color: new THREE.Color(tint), roughness: rough, metalness: 0 });
  matCache.set(key, m);
  return m;
}

const flat = (g) => (g.index ? g.toNonIndexed() : g);
function merge(list) {
  const g = mergeGeometries(list.map(flat));
  list.forEach(x => x.dispose());
  g.computeVertexNormals();
  return g;
}
function jitter(g, amt, seed) {
  const r = new RNG(seed);
  const p = g.attributes.position;
  const seen = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    if (!seen.has(k)) seen.set(k, [(r.float() - 0.5) * amt, (r.float() - 0.5) * amt, (r.float() - 0.5) * amt]);
    const d = seen.get(k);
    p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
  }
  return g;
}

// palm frond: a bent, tapered strip
function frond(len, w) {
  const g = new THREE.PlaneGeometry(len, w, 8, 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + len / 2, y = p.getY(i);
    const t = x / len;
    p.setXYZ(i, x, -t * t * len * 0.42 + Math.abs(y) * 0.2, y * (1 - t * 0.85));
  }
  g.rotateX(-Math.PI / 2);
  return g;
}

const DEFS = {
  palm() {
    const trunk = [];
    let x = 0, y = 0;
    for (let i = 0; i < 9; i++) {
      const c = new THREE.CylinderGeometry(9 - i * 0.45, 11 - i * 0.45, 46, 7, 1);
      const nx = (i * i) * 0.55;
      c.translate(nx, y + 23, 0);
      trunk.push(c);
      x = nx; y += 44;
    }
    const leaves = [];
    for (let i = 0; i < 9; i++) {
      const f = frond(210 + (i % 3) * 25, 52);
      f.rotateZ(0.25);
      f.rotateY(i * (Math.PI * 2 / 9) + (i % 2) * 0.2);
      f.translate(x, y, 0);
      leaves.push(f);
    }
    const nuts = [];
    for (let i = 0; i < 3; i++) { const s = new THREE.IcosahedronGeometry(10, 0); s.translate(x + Math.cos(i * 2.1) * 12, y - 10, Math.sin(i * 2.1) * 12); nuts.push(s); }
    return [
      { geo: merge(trunk), mat: mat('palmTrunk', { color: '#9a7350' }) },
      { geo: merge(leaves), mat: mat('palmLeaf', { color: '#3fae4e', side: THREE.DoubleSide }) },
      { geo: merge(nuts), mat: mat('palmNut', { color: '#6b4a2b' }) },
    ];
  },
  cherry() {
    const tr = new THREE.CylinderGeometry(10, 17, 170, 7); tr.translate(0, 85, 0);
    const b1 = new THREE.CylinderGeometry(6, 9, 110, 6); b1.rotateZ(0.8); b1.translate(-38, 185, 0);
    const b2 = new THREE.CylinderGeometry(6, 9, 100, 6); b2.rotateZ(-0.7); b2.translate(36, 180, 10);
    const blobs = [];
    const spots = [[0, 250, 0, 90], [-80, 225, 20, 70], [80, 220, -10, 72], [10, 300, -30, 66], [-40, 280, -60, 58], [50, 270, 60, 60], [-20, 210, 80, 55]];
    spots.forEach(([bx, by, bz, r], i) => blobs.push(jitter(new THREE.IcosahedronGeometry(r, 1), r * 0.25, 40 + i).translate(bx, by, bz)));
    return [
      { geo: merge([tr, b1, b2]), mat: mat('cherryBark', { color: '#5d3b33' }) },
      { geo: merge(blobs), mat: mat('cherryBloom', { color: '#ffa6cf' }), tint: true },
    ];
  },
  pine() {
    const tr = new THREE.CylinderGeometry(9, 13, 90, 7); tr.translate(0, 45, 0);
    const cones = [];
    [[120, 150, 70], [98, 130, 150], [74, 112, 225], [48, 90, 295]].forEach(([r, h, y]) => { const c = new THREE.ConeGeometry(r, h, 9); c.translate(0, y + h / 2 - 20, 0); cones.push(c); });
    return [
      { geo: merge([tr]), mat: mat('pineBark', { color: '#5a3d28' }) },
      { geo: merge(cones), mat: mat('pineLeaf', { color: '#2f7d4f' }), tint: true },
    ];
  },
  pineSnow() {
    const parts = DEFS.pine();
    const caps = [];
    [[70, 60, 200], [52, 50, 270], [34, 46, 335]].forEach(([r, h, y]) => { const c = new THREE.ConeGeometry(r, h, 9); c.translate(0, y + h / 2, 0); caps.push(c); });
    parts.push({ geo: merge(caps), mat: mat('snowCap', { color: '#f4fbff', roughness: 0.6 }) });
    return parts;
  },
  cypress() {
    const tr = new THREE.CylinderGeometry(7, 10, 60, 6); tr.translate(0, 30, 0);
    const body = jitter(new THREE.IcosahedronGeometry(1, 2), 0.12, 9); body.scale(60, 170, 60); body.translate(0, 210, 0);
    return [
      { geo: merge([tr]), mat: mat('cypBark', { color: '#5a4030' }) },
      { geo: merge([body]), mat: mat('cypLeaf', { color: '#2e6b3c' }) },
    ];
  },
  lolly() {
    const tr = new THREE.CylinderGeometry(9, 12, 170, 8); tr.translate(0, 85, 0);
    const top = new THREE.IcosahedronGeometry(92, 2); top.translate(0, 230, 0);
    return [
      { geo: merge([tr]), mat: mat('lollyStick', { color: '#f6efe4' }) },
      { geo: merge([top]), mat: mat('lollyTop', { color: '#ffffff', roughness: 0.4 }), tint: true },
    ];
  },
  column() {
    const base = new THREE.BoxGeometry(76, 22, 76); base.translate(0, 11, 0);
    const torus = new THREE.CylinderGeometry(32, 36, 16, 16); torus.translate(0, 30, 0);
    const shaft = new THREE.CylinderGeometry(24, 27, 330, 16); shaft.translate(0, 203, 0);
    const neck = new THREE.CylinderGeometry(33, 25, 18, 16); neck.translate(0, 377, 0);
    const cap = new THREE.BoxGeometry(84, 22, 84); cap.translate(0, 397, 0);
    return [{ geo: merge([base, torus, shaft, neck, cap]), mat: photoMat('propMarble', 'marble', '#f6f2ea', 1, 0.45) }];
  },
  columnBroken() {
    const base = new THREE.BoxGeometry(76, 22, 76); base.translate(0, 11, 0);
    const torus = new THREE.CylinderGeometry(32, 36, 16, 16); torus.translate(0, 30, 0);
    const shaft = jitter(new THREE.CylinderGeometry(24, 27, 150, 12, 3), 3, 77); shaft.translate(0, 113, 0);
    const chunk = jitter(new THREE.DodecahedronGeometry(26, 0), 6, 78); chunk.translate(55, 20, 30);
    return [{ geo: merge([base, torus, shaft, chunk]), mat: photoMat('propMarble', 'marble', '#f6f2ea', 1, 0.45) }];
  },
  rock() {
    return [{ geo: merge([jitter(new THREE.IcosahedronGeometry(1, 1), 0.35, 5)]), mat: mat('rock', { color: '#ffffff', roughness: 0.95 }), tint: true }];
  },
  cactus() {
    const body = new THREE.CapsuleGeometry(20, 190, 4, 8); body.translate(0, 115, 0);
    const a1 = new THREE.CapsuleGeometry(13, 70, 4, 8); a1.translate(-44, 140, 0);
    const a1b = new THREE.CapsuleGeometry(13, 40, 4, 8); a1b.rotateZ(Math.PI / 2); a1b.translate(-24, 112, 0);
    const a2 = new THREE.CapsuleGeometry(12, 56, 4, 8); a2.translate(42, 170, 0);
    const a2b = new THREE.CapsuleGeometry(12, 34, 4, 8); a2b.rotateZ(Math.PI / 2); a2b.translate(24, 148, 0);
    return [{ geo: merge([body, a1, a1b, a2, a2b]), mat: mat('cactus', { color: '#4f9e4a' }) }];
  },
  bush() {
    const g = [[0, 34, 0, 46], [-40, 26, 12, 34], [38, 24, -10, 36], [8, 30, 38, 30]].map(([x, y, z, r], i) => jitter(new THREE.IcosahedronGeometry(r, 1), r * 0.2, 60 + i).translate(x, y, z));
    return [{ geo: merge(g), mat: mat('bush', { color: '#ffffff' }), tint: true }];
  },
  fern() {
    const g = [];
    for (let i = 0; i < 7; i++) { const f = frond(120, 30); f.rotateZ(0.7); f.rotateY(i * 0.9); f.translate(0, 18, 0); g.push(f); }
    return [{ geo: merge(g), mat: mat('fern', { color: '#3c9a3a', side: THREE.DoubleSide }) }];
  },
  cloud() {
    const g = [[0, 0, 0, 1], [-0.9, -0.15, 0.2, 0.7], [0.95, -0.1, -0.1, 0.75], [0.3, 0.35, 0.4, 0.6], [-0.4, 0.3, -0.45, 0.55], [1.6, -0.3, 0.3, 0.45], [-1.6, -0.3, -0.2, 0.42]]
      .map(([x, y, z, r], i) => jitter(new THREE.IcosahedronGeometry(r, 1), r * 0.15, 90 + i).translate(x, y, z));
    return [{ geo: merge(g), mat: mat('cloud', { color: '#ffffff', emissive: '#c9dcf0', emissiveIntensity: 0.35, roughness: 1 }), noShadow: true }];
  },
  island() {
    const rock = jitter(new THREE.ConeGeometry(1, 1.7, 9, 3), 0.18, 31); rock.rotateX(Math.PI); rock.translate(0, -0.85 - 0.08, 0);
    const top = new THREE.CylinderGeometry(1.04, 0.98, 0.16, 9); top.translate(0, -0.08, 0);
    return [
      { geo: merge([rock]), mat: mat('islandRock', { color: '#8a6f5a' }) },
      { geo: merge([top]), mat: mat('islandGrass', { color: '#ffffff' }), tint: true },
    ];
  },
  post() {
    const p = new THREE.CylinderGeometry(9, 10, 1, 7); p.translate(0, 0.5, 0);
    return [{ geo: merge([p]), mat: photoMat('propWood', 'planks', '#a07850', 0.5, 0.8) }];
  },
  torch() {
    const p = new THREE.CylinderGeometry(6, 8, 150, 6); p.translate(0, 75, 0);
    const bowl = new THREE.CylinderGeometry(18, 9, 16, 8); bowl.translate(0, 158, 0);
    const flame = new THREE.ConeGeometry(14, 44, 7); flame.translate(0, 186, 0);
    return [
      { geo: merge([p, bowl]), mat: mat('torchWood', { color: '#4a3326' }) },
      { geo: merge([flame]), mat: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb347').multiplyScalar(2.2) }), noShadow: true },
    ];
  },
  crystal() {
    const g = [[0, 0, 0, 1, 2.6], [0.6, 0, 0.3, 0.6, 1.6], [-0.55, 0, -0.2, 0.55, 1.4]].map(([x, y, z, r, h], i) => {
      const c = new THREE.ConeGeometry(r, h, 6); c.translate(x, h / 2, z); c.rotateZ((i - 1) * 0.25); return c;
    });
    return [{ geo: merge(g), mat: mat('crystal', { color: '#ffffff', roughness: 0.25, metalness: 0.1, emissive: '#222222' }), tint: true }];
  },
};

function def(type) {
  if (!defCache.has(type)) defCache.set(type, DEFS[type] ? DEFS[type]() : []);
  return defCache.get(type);
}

// props: [{ type, pos:[x,y,z], s, sx?, sy?, sz?, ry?, color? }]
export function buildProps(level, props, quality = 'high') {
  const out = [];
  if (!props || !props.length) return out;
  const keep = quality === 'low' ? 0.55 : 1;
  const byType = new Map();
  props.forEach((p, i) => {
    if (keep < 1 && p.optional && ((i * 2654435761) >>> 0) % 100 > keep * 100) return;
    if (!byType.has(p.type)) byType.set(p.type, []);
    byType.get(p.type).push(p);
  });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
  for (const [type, list] of byType) {
    for (const part of def(type)) {
      const im = new THREE.InstancedMesh(part.geo, part.mat, list.length);
      list.forEach((p, i) => {
        e.set(0, p.ry || 0, 0);
        q.setFromEuler(e);
        const s = p.s || 1;
        sc.set((p.sx || 1) * s, (p.sy || 1) * s, (p.sz || 1) * s);
        m4.compose(v.set(p.pos[0], p.pos[1], p.pos[2]), q, sc);
        im.setMatrixAt(i, m4);
        if (part.tint) im.setColorAt(i, col.set(p.color || '#ffffff'));
      });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.castShadow = !part.noShadow;
      im.receiveShadow = true;
      im.computeBoundingSphere();
      level.group.add(im);
      out.push(im);
    }
  }
  return out;
}
