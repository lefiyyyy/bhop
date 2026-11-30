// Real 3D item thumbnails for the shop, loadout and crates: each knife or glove
// is rendered once with its actual model and skin material on a small offscreen
// renderer, cached as an image URL and swapped in place of the SVG placeholder.
// Work is spread over frames so opening a page never stutters.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildKnife, buildHand, sleeveMaterial } from './weapons.js';
import { makeSkinMaterials } from './skins.js';
import { itemInfo } from './items.js';

const W = 360, H = 200;
const cache = new Map();
const queue = [];
let r = null, scene = null, cam = null, sleeve = null, failed = false, pumping = false;

function init() {
  if (r || failed) return !!r;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    r.setPixelRatio(1);
    r.setSize(W, H, false);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.15;
    r.setClearColor(0x000000, 0);
    scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(r);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 1.05;
    new THREE.TextureLoader().load('assets/env/studio.jpg', (tex) => {
      tex.mapping = THREE.EquirectangularReflectionMapping;
      tex.colorSpace = THREE.SRGBColorSpace;
      scene.environment = pmrem.fromEquirectangular(tex).texture;
      scene.environmentIntensity = 1.25;
      tex.dispose();
    });
    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-2, 4, 5);
    const rim = new THREE.DirectionalLight(0x9fc0ff, 2.0); rim.position.set(4, 1, -3);
    scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0x334466, 0.7));
    cam = new THREE.PerspectiveCamera(28, W / H, 1, 1000);
    sleeve = sleeveMaterial();
    return true;
  } catch (e) {
    failed = true;
    return false;
  }
}

function disposeTree(o) {
  o.traverse((m) => { if (m.geometry) m.geometry.dispose(); });
}

function renderItem(itemId) {
  const info = itemInfo(itemId);
  if (!info) return null;
  const root = new THREE.Group();
  const toDispose = [];
  if (info.slot === 'gloves') {
    const gm = makeSkinMaterials(info.skin, 'gloves');
    const km = makeSkinMaterials('factory', 'knife');
    toDispose.push(gm, km);
    const k = buildKnife('tactical', km);
    const hand = buildHand(gm.handle, sleeve, k.gripRadius);
    const g = new THREE.Group();
    k.group.rotation.y = Math.PI;
    g.add(k.group, hand);
    g.rotation.set(0.35, 0.9, -0.95);
    root.add(g);
    gm.update && gm.update(1.2);
  } else {
    const km = makeSkinMaterials(info.skin, 'knife');
    toDispose.push(km);
    const k = buildKnife(info.weapon, km);
    const g = new THREE.Group();
    g.add(k.group);
    g.rotation.set(0.12, 0.42, -Math.PI / 2 + 0.32);
    root.add(g);
    km.update && km.update(1.2);
  }
  // fit the model into the frame
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
  root.position.sub(c);
  const t = Math.tan((cam.fov * Math.PI / 180) / 2);
  const dist = Math.max(size.y / 2 / t, size.x / 2 / (t * cam.aspect)) * 1.12 + size.z / 2;
  cam.position.set(0, 0, dist);
  cam.lookAt(0, 0, 0);
  scene.add(root);
  r.render(scene, cam);
  const url = r.domElement.toDataURL('image/png');
  scene.remove(root);
  disposeTree(root);
  for (const m of toDispose) { m.blade.dispose(); m.handle.dispose(); m.accent.dispose(); }
  return url;
}

function apply(el, url) {
  el.innerHTML = `<img src="${url}" alt="" draggable="false">`;
  el.classList.add('ready');
}

function pump() {
  if (pumping) return;
  pumping = true;
  const step = () => {
    let job = queue.shift();
    // skip work for cards that are no longer on screen (tab switched, modal closed)
    while (job && !cache.has(job.id) && !job.els.some(el => el.isConnected)) job = queue.shift();
    if (!job) { pumping = false; return; }
    let url = cache.get(job.id);
    if (!url) {
      try { url = renderItem(job.id); } catch (e) { url = null; }
      if (url) cache.set(job.id, url);
    }
    if (url) for (const el of job.els) if (el.isConnected) apply(el, url);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export const Thumbs = {
  // wrap an item's SVG placeholder so it can be upgraded to the 3D render
  wrap(itemId, placeholder) {
    const url = cache.get(itemId);
    return url
      ? `<span class="t3d ready" data-thumb="${itemId}"><img src="${url}" alt="" draggable="false"></span>`
      : `<span class="t3d" data-thumb="${itemId}">${placeholder}</span>`;
  },

  // queue every placeholder under `root` (visible ones first)
  hydrate(root) {
    if (!root || !init()) return;
    const els = [...root.querySelectorAll('.t3d:not(.ready)')];
    const byId = new Map();
    for (const el of els) {
      const id = el.dataset.thumb;
      if (cache.has(id)) { apply(el, cache.get(id)); continue; }
      if (!byId.has(id)) byId.set(id, []);
      byId.get(id).push(el);
    }
    for (const [id, list] of byId) {
      const existing = queue.find(j => j.id === id);
      if (existing) existing.els.push(...list); else queue.push({ id, els: list });
    }
    pump();
  },
};
