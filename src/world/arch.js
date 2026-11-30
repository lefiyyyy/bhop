// Renders + collides the architectural (enclosed) bhop maps built by rooms.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { boxBrush, brushForBlock, brushPolygons, cross, dot3, rampBrushFromPoints } from '../physics/collision.js';
import { buildProps } from './props.js';
import * as T from './textures.js';
import { STYLES } from './themes.js';

const matCache = new Map();

function surface(styleId, slot, spec) {
  const key = `arch:${styleId}:${slot}`;
  if (matCache.has(key)) return matCache.get(key);
  let m;
  if (spec.proc) {
    const tex = spec.proc === 'dev' ? T.devGrid(`${styleId}-${slot}`, spec.base, spec.line, { label: spec.label })
      : spec.proc === 'neon' ? T.neonGrid(`${styleId}-${slot}`, spec.base, spec.glow)
        : T.hexTech(`${styleId}-${slot}`, spec.base, spec.glow);
    m = new THREE.MeshStandardMaterial({ map: tex.map, normalMap: tex.normalMap, roughness: spec.rough ?? 0.7, metalness: spec.metal ?? 0.05 });
    if (tex.emissiveMap) { m.emissiveMap = tex.emissiveMap; m.emissive = new THREE.Color(0xffffff); m.emissiveIntensity = 1.4; }
  } else {
    const src = T.photoTexture(spec.photo);
    const map = src.map.clone(); map.needsUpdate = true;
    const nrm = src.normalMap.clone(); nrm.needsUpdate = true;
    const sc = spec.scale || 1;
    map.repeat.set(sc, sc); nrm.repeat.set(sc, sc);
    m = new THREE.MeshStandardMaterial({
      map, normalMap: nrm, normalScale: new THREE.Vector2(1, 1),
      color: new THREE.Color(spec.tint || '#ffffff'), roughness: spec.rough ?? 0.8, metalness: spec.metal ?? 0.0,
    });
  }
  matCache.set(key, m);
  return m;
}

function blockMats(styleId, slot, spec) {
  const key = `archblock:${styleId}:${slot}`;
  if (matCache.has(key)) return matCache.get(key);
  if (spec.photo) {
    // open-sky worlds: photographic stone / wood / ice caps
    const src = T.photoTexture(spec.photo);
    const mk = (rep) => {
      const map = src.map.clone(); map.needsUpdate = true; map.repeat.set(rep, rep);
      const nrm = src.normalMap.clone(); nrm.needsUpdate = true; nrm.repeat.set(rep, rep);
      return new THREE.MeshStandardMaterial({ map, normalMap: nrm, color: new THREE.Color(spec.tint || '#ffffff'), roughness: spec.rough ?? 0.6, metalness: 0 });
    };
    const res = { top: mk(1), side: mk(1) };
    matCache.set(key, res);
    return res;
  }
  const top = T.blockTopTexture(spec.color, spec.edge, spec.glow || null);
  const side = T.blockSideTexture(spec.color, spec.edge);
  const mt = new THREE.MeshStandardMaterial({ map: top.map, roughness: 0.55, metalness: 0.1 });
  if (top.emissiveMap) { mt.emissiveMap = top.emissiveMap; mt.emissive = new THREE.Color(0xffffff); mt.emissiveIntensity = 2.2; }
  const ms = new THREE.MeshStandardMaterial({ map: side.map, roughness: 0.6, metalness: 0.1 });
  if (spec.glow) { ms.emissive = new THREE.Color(spec.glow); ms.emissiveIntensity = 0.35; }
  const res = { top: mt, side: ms };
  matCache.set(key, res);
  return res;
}

function glow(color, k) {
  const key = `archglow:${color}:${k}`;
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });
  matCache.set(key, m);
  return m;
}

function hazardMat() {
  const key = 'archhazard';
  if (matCache.has(key)) return matCache.get(key);
  const tex = T.hazard('arch');
  const map = tex.map.clone(); map.needsUpdate = true;
  map.repeat.set(1, 1);
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.6 });
  matCache.set(key, m);
  return m;
}

class WorldUVBucket {
  constructor(scale = 1 / 256) { this.pos = []; this.nrm = []; this.uv = []; this.scale = scale; }
  addPoly(verts, n) {
    let t1;
    if (Math.abs(n[1]) > 0.9) t1 = [1, 0, 0];
    else { t1 = cross([0, 1, 0], n); const l = Math.hypot(...t1); t1 = t1.map(v => v / l); }
    const t2 = cross(n, t1);
    for (let i = 1; i < verts.length - 1; i++) {
      for (const v of [verts[0], verts[i], verts[i + 1]]) {
        this.pos.push(v[0], v[1], v[2]);
        this.nrm.push(n[0], n[1], n[2]);
        this.uv.push(dot3(v, t1) * this.scale, dot3(v, t2) * this.scale);
      }
    }
  }
  addBox(min, max) {
    const b = boxBrush(min, max);
    for (const p of brushPolygons(b)) this.addPoly(p.verts, p.normal);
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

// Block caps: top face UV 0..1 (framed bhop block texture), sides stretched.
class CapBucket {
  constructor() { this.top = []; this.side = []; }
  add(min, max) {
    const geo = new THREE.BoxGeometry(max[0] - min[0], max[1] - min[1], max[2] - min[2]);
    geo.translate((min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2);
    // split groups: BoxGeometry face order px, nx, py, ny, pz, nz (6 verts idx each)
    const idx = geo.index.array;
    const pos = geo.attributes.position, nrm = geo.attributes.normal, uv = geo.attributes.uv;
    for (let f = 0; f < 6; f++) {
      const target = f === 2 ? this.top : this.side;
      const len = f === 0 || f === 1 ? max[2] - min[2] : max[0] - min[0];
      for (let k = 0; k < 6; k++) {
        const i = idx[f * 6 + k];
        target.push([pos.getX(i), pos.getY(i), pos.getZ(i), nrm.getX(i), nrm.getY(i), nrm.getZ(i), f === 2 ? uv.getX(i) : uv.getX(i) * Math.max(1, len / 96), uv.getY(i)]);
      }
    }
    geo.dispose();
  }
  static geo(list) {
    if (!list.length) return null;
    const p = new Float32Array(list.length * 3), n = new Float32Array(list.length * 3), u = new Float32Array(list.length * 2);
    list.forEach((v, i) => { p.set(v.slice(0, 3), i * 3); n.set(v.slice(3, 6), i * 3); u.set(v.slice(6, 8), i * 2); });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(u, 2));
    g.computeBoundingSphere();
    return g;
  }
}

export function archMaterials(styleId) {
  const st = STYLES[styleId];
  return {
    style: st,
    wall: surface(styleId, 'wall', st.wall),
    pillar: surface(styleId, 'pillar', st.pillar),
    floor: surface(styleId, 'floor', st.floor),
    finish: surface(styleId, 'floor', st.floor),
    stem: surface(styleId, 'stem', st.stem),
    ceiling: surface(styleId, 'ceiling', st.ceiling),
    ramp: surface(styleId, 'ramp', st.ramp || st.pillar),
    rampEdge: glow(st.trim, 1.25),
    beam: surface(styleId, 'beam', st.beam),
    pitfloor: surface(styleId, 'pitfloor', st.pitfloor),
    block: blockMats(styleId, 'block', st.block),
    special: blockMats(styleId, 'special', st.special),
    fragile: blockMats(styleId, 'fragile', st.fragile),
    ice: blockMats(styleId, 'ice', { color: '#cfeeff', edge: '#3d7fb8' }),
    trim: glow(st.trim, 1.6),
    lamp: glow(st.lamp, 3.2),
    panel: glow(st.lamp, 1.6),
    cornice: new THREE.MeshStandardMaterial({ color: new THREE.Color(st.cornice), roughness: 0.6, metalness: 0.3 }),
    hazard: hazardMat(),
  };
}

// Build one "part" (whole map or an endless chunk). Returns handles for cleanup.
export function buildArchPart(level, part, mats) {
  const out = { meshes: [], geos: [], brushes: [], fragiles: [], sprites: [] };
  const buckets = new Map();
  const bucket = (k) => { if (!buckets.has(k)) buckets.set(k, new WorldUVBucket()); return buckets.get(k); };
  const caps = new Map();
  const capBucket = (k) => { if (!caps.has(k)) caps.set(k, new CapBucket()); return caps.get(k); };

  const shapedTop = new Map(), shapedSide = new Map();
  for (const blk of part.blocks || []) {
    const solidBlk = blk.stemTo != null ? { ...blk, min: [blk.min[0], blk.stemTo, blk.min[2]] } : blk;
    const brush = brushForBlock(solidBlk, { kind: blk.kind, material: blk.mat, data: blk.data || null });
    blk.brush = brush;
    if (blk.landing) brush.landing = true;
    brush.center = [(blk.min[0] + blk.max[0]) / 2, blk.max[1], (blk.min[2] + blk.max[2]) / 2];
    level.world.add(brush);
    out.brushes.push(brush);
    if (blk.kind === 'fragile') {
      const m = mats.fragile;
      out.fragiles.push(level._buildFragile(blk, brush, m.top, m.side, true));
      continue;
    }
    if (blk.shape) {
      // hexagonal / round pillar: open side shell + polygon top
      const sides = blk.shape === 'hex' ? 6 : blk.shape === 'diamond' ? 4 : 12;
      const half = Math.min(blk.max[0] - blk.min[0], blk.max[2] - blk.min[2]) / 2;
      const r = blk.shape === 'diamond' ? half * 1.25 : half / Math.cos(Math.PI / sides);
      const cx = (blk.min[0] + blk.max[0]) / 2, cz = (blk.min[2] + blk.max[2]) / 2;
      const y0 = blk.stemTo != null ? blk.stemTo : blk.min[1], y1 = blk.max[1];
      const h = y1 - y0;
      const rot = blk.shape === 'hex' ? Math.PI / 6 : 0;
      const side = new THREE.CylinderGeometry(r, r, h, sides, 1, true, rot);
      const uv = side.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (2 * Math.PI * r / 160), uv.getY(i) * (h / 160));
      side.translate(cx, y0 + h / 2, cz);
      const top = new THREE.CircleGeometry(r, sides, 0);
      top.rotateX(-Math.PI / 2);
      top.translate(cx, y1, cz);
      const key = blk.mat in mats && mats[blk.mat].top ? blk.mat : 'block';
      if (!shapedTop.has(key)) { shapedTop.set(key, []); shapedSide.set(key, []); }
      shapedTop.get(key).push(top); shapedSide.get(key).push(side);
    } else if (blk.cap) {
      capBucket(blk.mat in mats ? blk.mat : 'block').add(blk.min, blk.max);
    } else {
      for (const p of brushPolygons(brush)) bucket(p.normal[1] > 0.7 ? (blk.mat === 'finish' ? 'finish' : 'floor') : 'wall').addPoly(p.verts, p.normal);
    }
  }
  for (const s of part.solids || []) {
    const brush = boxBrush(s.min, s.max, { kind: 'solid', material: s.mat });
    level.world.add(brush);
    out.brushes.push(brush);
    bucket(s.mat in mats ? s.mat : 'wall').addBox(s.min, s.max);
  }
  for (const d of part.decor || []) {
    bucket(d.mat in mats ? d.mat : 'trim').addBox(d.min, d.max);
  }
  // surf ramps: collidable prisms, faces in the ramp material, a glowing ridge line
  for (const r of part.ramps || []) {
    const brush = rampBrushFromPoints(r.pts, { kind: 'solid', material: 'ramp', rideDist: r.rideDist });
    level.world.add(brush);
    out.brushes.push(brush);
    for (const p of brushPolygons(brush)) bucket('ramp').addPoly(p.verts, p.normal);
    const a = r.pts.T0, b = r.pts.T1;
    const dx = b[0] - a[0], dz = b[2] - a[2], len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len * 5, nz = dx / len * 5;
    const e = bucket('rampEdge');
    const q = [[a[0] - nx, a[1] + 1.5, a[2] - nz], [a[0] + nx, a[1] + 1.5, a[2] + nz], [b[0] + nx, b[1] + 1.5, b[2] + nz], [b[0] - nx, b[1] + 1.5, b[2] - nz]];
    e.addPoly(q, [0, 1, 0]);
    e.addPoly(q.slice().reverse(), [0, 1, 0]); // either winding: visible from above whatever the room heading
  }
  for (const [k, bk] of buckets) {
    const geo = bk.geometry();
    if (!geo) continue;
    const mat = mats[k] && mats[k].isMaterial ? mats[k] : mats.wall;
    const mesh = new THREE.Mesh(geo, mat);
    const glowy = k === 'trim' || k === 'lamp' || k === 'panel' || k === 'rampEdge';
    mesh.castShadow = !glowy && k !== 'ceiling';
    mesh.receiveShadow = !glowy;
    mesh.matrixAutoUpdate = false;
    level.group.add(mesh);
    out.meshes.push(mesh); out.geos.push(geo);
  }
  for (const [k, cb] of caps) {
    const m = mats[k] && mats[k].top ? mats[k] : mats.block;
    for (const [list, mat] of [[cb.top, m.top], [cb.side, m.side]]) {
      const geo = CapBucket.geo(list);
      if (!geo) continue;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
      level.group.add(mesh);
      out.meshes.push(mesh); out.geos.push(geo);
    }
  }
  for (const [k, tops] of shapedTop) {
    const m = mats[k] && mats[k].top ? mats[k] : mats.block;
    for (const [list, mat] of [[tops, m.top], [shapedSide.get(k), m.side]]) {
      const geo = mergeGeometries(list);
      list.forEach(g => g.dispose());
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
      level.group.add(mesh);
      out.meshes.push(mesh); out.geos.push(geo);
    }
  }
  // open-sky scenery (instanced)
  out.instanced = buildProps(level, part.props, level.quality);
  // liquids
  for (const lq of part.liquids || []) {
    const w = lq.max[0] - lq.min[0], d = lq.max[2] - lq.min[2];
    const geo = new THREE.PlaneGeometry(w, d);
    geo.rotateX(-Math.PI / 2);
    // world-space UVs so neighbouring pits line up
    const uv = geo.attributes.uv, pos = geo.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + (lq.min[0] + lq.max[0]) / 2) / 512, (pos.getZ(i) + (lq.min[2] + lq.max[2]) / 2) / 512);
    const mesh = new THREE.Mesh(geo, level.liquidMaterial(lq.type));
    mesh.position.set((lq.min[0] + lq.max[0]) / 2, lq.min[1], (lq.min[2] + lq.max[2]) / 2);
    mesh.receiveShadow = true;
    level.group.add(mesh);
    out.meshes.push(mesh); out.geos.push(geo);
  }
  // lamp glows
  const sprite = T.particleSprite();
  const st = mats.style;
  for (const l of part.lamps || []) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprite, color: new THREE.Color(st.lamp), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.scale.setScalar(110);
    sp.position.set(l.pos[0] + l.normal[0] * 10, l.pos[1], l.pos[2] + l.normal[2] * 10);
    level.group.add(sp);
    out.meshes.push(sp); out.sprites.push(sp.material);
  }
  // signs
  for (const s of part.signs || []) {
    const color = s.gold ? '#ffe28a' : s.big ? st.trim : '#ffffff';
    const tex = T.labelTexture(s.text, color, s.gold ? '#ffb020' : st.trim, 1024, 256);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: new THREE.Color(s.big ? 1.3 : 1.6, s.big ? 1.3 : 1.6, s.big ? 1.3 : 1.6), opacity: s.big ? 0.75 : 1 });
    const h = s.size * 0.25;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(s.size, s.big ? s.size * 0.25 : h), mat);
    if (s.big) { plane.geometry.dispose(); plane.geometry = new THREE.PlaneGeometry(s.size * 1.6, s.size * 0.4); }
    plane.position.set(s.pos[0] + s.normal[0] * 1.5, s.pos[1], s.pos[2] + s.normal[2] * 1.5);
    plane.lookAt(plane.position.x + s.normal[0], plane.position.y, plane.position.z + s.normal[2]);
    level.group.add(plane);
    out.meshes.push(plane); out.geos.push(plane.geometry); out.sprites.push(mat);
  }
  // floor arrows
  for (const a of part.arrows || []) {
    const mat = new THREE.MeshBasicMaterial({ map: T.arrowDecal('#ffffff'), color: new THREE.Color(st.trim).multiplyScalar(1.6), transparent: true, depthWrite: false });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(a.size, a.size), mat);
    plane.rotation.x = -Math.PI / 2;
    plane.rotation.z = Math.atan2(-a.dir[0], -a.dir[2]);
    plane.position.set(a.pos[0], a.pos[1], a.pos[2]);
    level.group.add(plane);
    out.meshes.push(plane); out.geos.push(plane.geometry); out.sprites.push(mat);
  }
  // ladders (visual; the trigger volume is handled by the game)
  const railMat = new THREE.MeshStandardMaterial({ color: 0x8a939c, metalness: 0.9, roughness: 0.35 });
  out.sprites.push(railMat);
  for (const l of part.ladders || []) {
    const g = [];
    const along = Math.abs(l.normal[0]) > 0.5 ? 'z' : 'x';
    const c = [(l.min[0] + l.max[0]) / 2, 0, (l.min[2] + l.max[2]) / 2];
    const half = along === 'x' ? (l.max[0] - l.min[0]) / 2 : (l.max[2] - l.min[2]) / 2;
    const h = l.max[1] - l.min[1];
    for (const sgn of [-1, 1]) {
      const r = new THREE.BoxGeometry(along === 'x' ? 5 : 5, h + 24, along === 'x' ? 5 : 5);
      r.translate(c[0] + (along === 'x' ? sgn * half * 0.8 : 0), l.min[1] + h / 2, c[2] + (along === 'z' ? sgn * half * 0.8 : 0));
      g.push(r);
    }
    for (let y = 12; y < h; y += 18) {
      const r = new THREE.BoxGeometry(along === 'x' ? half * 1.6 : 3, 3, along === 'z' ? half * 1.6 : 3);
      r.translate(c[0], l.min[1] + y, c[2]);
      g.push(r);
    }
    const geo = mergeGeometries(g);
    g.forEach(x => x.dispose());
    const mesh = new THREE.Mesh(geo, railMat);
    mesh.castShadow = true;
    level.group.add(mesh);
    out.meshes.push(mesh); out.geos.push(geo);
  }
  return out;
}

export function disposeArchPart(level, part) {
  for (const m of part.instanced || []) { m.removeFromParent(); m.dispose(); }
  for (const m of part.meshes) m.removeFromParent();
  for (const g of part.geos) g.dispose();
  for (const s of part.sprites) s.dispose();
  for (const b of part.brushes) level.world.remove(b);
  for (const f of part.fragiles) {
    f.mesh.removeFromParent();
    const i = level.fragiles.indexOf(f);
    if (i >= 0) level.fragiles.splice(i, 1);
  }
}
