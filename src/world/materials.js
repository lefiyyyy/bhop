// Theme surface materials built from procedural textures.
import * as THREE from 'three';
import * as T from './textures.js';

const matCache = new Map();

function texFor(spec, key) {
  switch (spec.tex) {
    case 'dev': return T.devGrid(key, spec.base, spec.line, { label: spec.label });
    case 'neon': return T.neonGrid(key, spec.base, spec.glow);
    case 'metal': return T.metalPanel(key, spec.base, spec.accent);
    case 'sand': return T.sandstone(key, spec.base);
    case 'tiles': return T.tiles(key, spec.base, spec.grout);
    case 'ice': return T.ice(key);
    case 'concrete': return T.concrete(key, spec.base);
    case 'basalt': return T.basalt(key);
    case 'marble': return T.marble(key, spec.base, spec.vein);
    case 'hex': return T.hexTech(key, spec.base, spec.glow);
    case 'hazard': return T.hazard(key);
    case 'wood': return T.wood(key, spec.base);
    case 'grass': return T.grass(key, spec.base);
    default: return T.concrete(key, spec.base || '#999999');
  }
}

export function surfaceMaterial(themeId, slot, spec, opts = {}) {
  const key = `${themeId}:${slot}:${opts.tint || ''}`;
  if (matCache.has(key)) return matCache.get(key);
  const tex = texFor(spec, `${themeId}-${slot}`);
  const m = new THREE.MeshStandardMaterial({
    map: tex.map,
    normalMap: tex.normalMap,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughness: spec.rough ?? 0.7,
    metalness: spec.metal ?? 0,
    color: opts.tint ? new THREE.Color(opts.tint) : new THREE.Color(0xffffff),
  });
  if (tex.emissiveMap) {
    m.emissiveMap = tex.emissiveMap;
    m.emissive = new THREE.Color(0xffffff);
    m.emissiveIntensity = opts.emissiveIntensity ?? 1.6;
  }
  if (opts.emissive) {
    m.emissive = new THREE.Color(opts.emissive);
    m.emissiveIntensity = opts.emissiveIntensity ?? 0.3;
  }
  matCache.set(key, m);
  return m;
}

export function glowMaterial(color, intensity = 2) {
  const key = `glow:${color}:${intensity}`;
  if (matCache.has(key)) return matCache.get(key);
  const c = new THREE.Color(color).multiplyScalar(intensity);
  const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: true });
  matCache.set(key, m);
  return m;
}

export function clearMaterialCache() {
  for (const m of matCache.values()) m.dispose();
  matCache.clear();
}
