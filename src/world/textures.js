// Procedural texture factory (canvas based). Every surface in the game is
// generated at runtime: albedo, normal and emissive maps, all tileable.
import * as THREE from 'three';
import { mulberry32 } from '../core/rng.js';

const SIZE = 512;
const cache = new Map();
let maxAniso = 8;

export function setMaxAnisotropy(a) { maxAniso = a; }

// ---------- tileable value noise ----------
function makeNoise(seed) {
  const rnd = mulberry32(seed);
  const P = 256;
  const vals = new Float32Array(P * P);
  for (let i = 0; i < vals.length; i++) vals[i] = rnd();
  return function noise(x, y, period) {
    // period: lattice cells per tile
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const x0 = ((xi % period) + period) % period, y0 = ((yi % period) + period) % period;
    const x1 = (x0 + 1) % period, y1 = (y0 + 1) % period;
    const a = vals[y0 * P + x0], b = vals[y0 * P + x1], c = vals[y1 * P + x0], d = vals[y1 * P + x1];
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

function fbm(noise, u, v, basePeriod, octaves = 5, gain = 0.5) {
  let sum = 0, amp = 0.5, norm = 0, period = basePeriod;
  for (let o = 0; o < octaves; o++) {
    sum += noise(u * period, v * period, period) * amp;
    norm += amp;
    amp *= gain;
    period *= 2;
  }
  return sum / norm;
}

function canvas(w = SIZE, h = SIZE) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function finish(c, { srgb = true, repeat = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = maxAniso;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

// Height field -> tangent space normal map canvas
function normalFromHeight(height, w, h, strength = 2) {
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const l = height[y * w + ((x - 1 + w) % w)], r = height[y * w + ((x + 1) % w)];
      const u = height[((y - 1 + h) % h) * w + x], dn = height[((y + 1) % h) * w + x];
      let nx = (l - r) * strength, ny = (dn - u) * strength, nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;
      const i = (y * w + x) * 4;
      d[i] = (nx * 0.5 + 0.5) * 255;
      d[i + 1] = (ny * 0.5 + 0.5) * 255;
      d[i + 2] = (nz * 0.5 + 0.5) * 255;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// Generic pixel generator: fn(u,v,x,y) -> {r,g,b,h,e?}
function generate(key, fn, { w = SIZE, h = SIZE, normalStrength = 2, emissive = false } = {}) {
  if (cache.has(key)) return cache.get(key);
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const height = new Float32Array(w * h);
  let ec = null, ed = null, eimg = null;
  if (emissive) { ec = canvas(w, h); eimg = ec.getContext('2d').createImageData(w, h); ed = eimg.data; }
  const out = { r: 0, g: 0, b: 0, h: 0, er: 0, eg: 0, eb: 0 };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      out.er = out.eg = out.eb = 0;
      fn(x / w, y / h, x, y, out);
      const i = (y * w + x) * 4;
      d[i] = out.r; d[i + 1] = out.g; d[i + 2] = out.b; d[i + 3] = 255;
      height[y * w + x] = out.h;
      if (ed) { ed[i] = out.er; ed[i + 1] = out.eg; ed[i + 2] = out.eb; ed[i + 3] = 255; }
    }
  }
  ctx.putImageData(img, 0, 0);
  if (eimg) ec.getContext('2d').putImageData(eimg, 0, 0);
  const res = {
    map: finish(c),
    normalMap: finish(normalFromHeight(height, w, h, normalStrength), { srgb: false }),
    emissiveMap: ec ? finish(ec) : null,
    canvas: c,
  };
  cache.set(key, res);
  return res;
}

// ---------- texture library ----------

// Developer grid texture (the classic bhop map look): tinted base with
// 1/8 and 1/2 subdivisions, beveled tile edges, faint dirt.
export function devGrid(key, base = '#e8833a', line = '#ffffff', opts = {}) {
  const k = `dev:${key}:${base}:${line}`;
  if (cache.has(k)) return cache.get(k);
  const noise = makeNoise(11);
  const [br, bg, bb] = hexToRgb(base);
  const [lr, lg, lb] = hexToRgb(line);
  const res = generate(k, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 8, 4);
    const fine = 64, coarse = 256;
    const fx = x % fine, fy = y % fine, cx = x % coarse, cy = y % coarse;
    const fineLine = (fx < 2 || fy < 2) ? 1 : 0;
    const coarseLine = (cx < 5 || cy < 5) ? 1 : 0;
    // tile bevel height
    const edge = Math.min(cx, cy, coarse - 1 - cx, coarse - 1 - cy);
    const bevel = Math.min(1, edge / 6);
    let shade = 0.9 + n * 0.18;
    // subtle checker on coarse tiles
    if (((Math.floor(x / coarse) + Math.floor(y / coarse)) & 1) === 0) shade *= opts.checker ?? 0.94;
    let r = br * shade, g = bg * shade, b = bb * shade;
    const lineA = coarseLine ? 0.55 : fineLine ? 0.22 : 0;
    r = r * (1 - lineA) + lr * lineA;
    g = g * (1 - lineA) + lg * lineA;
    b = b * (1 - lineA) + lb * lineA;
    o.r = r; o.g = g; o.b = b;
    o.h = bevel * 0.6 + n * 0.15 - fineLine * 0.08;
  }, { normalStrength: 3 });
  // stamp dimension labels like an editor grid
  const ctx = res.canvas.getContext('2d');
  ctx.font = 'bold 30px "Barlow Condensed", Arial, sans-serif';
  ctx.fillStyle = `rgba(${lr},${lg},${lb},0.55)`;
  for (let ty = 0; ty < 2; ty++) for (let tx = 0; tx < 2; tx++) {
    ctx.fillText(opts.label || '128', tx * 256 + 16, ty * 256 + 40);
  }
  res.map.needsUpdate = true;
  return res;
}

export function concrete(key = 'concrete', tint = '#9a9a9a') {
  const noise = makeNoise(21);
  const [tr, tg, tb] = hexToRgb(tint);
  return generate(`concrete:${key}:${tint}`, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 4, 6, 0.55);
    const s = fbm(noise, u + 0.37, v + 0.71, 32, 2);
    const speck = s > 0.72 ? -0.12 : 0;
    const k = 0.78 + n * 0.35 + speck;
    o.r = tr * k; o.g = tg * k; o.b = tb * k;
    o.h = n + speck * 2;
  }, { normalStrength: 2.2 });
}

export function metalPanel(key = 'metal', tint = '#8c949c', accent = null) {
  const noise = makeNoise(31);
  const [tr, tg, tb] = hexToRgb(tint);
  const acc = accent ? hexToRgb(accent) : null;
  return generate(`metal:${key}:${tint}:${accent}`, (u, v, x, y, o) => {
    const P = 256;
    const px = x % P, py = y % P;
    const edge = Math.min(px, py, P - 1 - px, P - 1 - py);
    const seam = edge < 3 ? 1 : 0;
    const bevel = Math.min(1, edge / 10);
    const n = fbm(noise, u, v, 16, 3);
    const brushed = fbm(noise, u * 0.05, v * 8, 16, 2);
    // rivets near corners
    let rivet = 0;
    for (const cx of [16, P - 16]) for (const cy of [16, P - 16]) {
      const dd = Math.hypot(px - cx, py - cy);
      if (dd < 6) rivet = Math.max(rivet, 1 - dd / 6);
    }
    let k = 0.75 + n * 0.2 + brushed * 0.12 + rivet * 0.3 - seam * 0.45;
    o.r = tr * k; o.g = tg * k; o.b = tb * k;
    if (acc && (py > P - 26 && py < P - 14) && (px > 40 && px < P - 40)) {
      const stripe = ((px + py) % 24) < 12;
      if (stripe) { o.r = acc[0] * 0.9; o.g = acc[1] * 0.9; o.b = acc[2] * 0.9; }
    }
    o.h = bevel * 0.7 + rivet * 0.9 + n * 0.1 - seam;
  }, { normalStrength: 3 });
}

export function tiles(key = 'tiles', tint = '#d8d2c8', grout = '#5a5650', tileSize = 128) {
  const noise = makeNoise(41);
  const [tr, tg, tb] = hexToRgb(tint);
  const [gr, gg, gb] = hexToRgb(grout);
  return generate(`tiles:${key}:${tint}:${grout}:${tileSize}`, (u, v, x, y, o) => {
    const px = x % tileSize, py = y % tileSize;
    const edge = Math.min(px, py, tileSize - 1 - px, tileSize - 1 - py);
    const g = edge < 3;
    const tileId = Math.floor(x / tileSize) * 7 + Math.floor(y / tileSize) * 13;
    const n = fbm(noise, u, v, 8, 4);
    const var1 = ((tileId * 9301 + 49297) % 233280) / 233280;
    const k = 0.86 + n * 0.16 + var1 * 0.08;
    if (g) { o.r = gr; o.g = gg; o.b = gb; o.h = 0; }
    else { o.r = tr * k; o.g = tg * k; o.b = tb * k; o.h = Math.min(1, edge / 5) * 0.8 + n * 0.1; }
  }, { normalStrength: 3 });
}

export function sandstone(key = 'sand', tint = '#d9a86c') {
  const noise = makeNoise(51);
  const [tr, tg, tb] = hexToRgb(tint);
  return generate(`sand:${key}:${tint}`, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 4, 5);
    const bands = Math.sin((v * 12 + n * 2.2) * Math.PI * 2) * 0.5 + 0.5;
    const blockY = y % 128, blockX = (x + (Math.floor(y / 128) % 2) * 128) % 256;
    const mortar = blockY < 3 || blockX < 3;
    const k = 0.8 + bands * 0.12 + n * 0.18 - (mortar ? 0.3 : 0);
    o.r = tr * k; o.g = tg * k; o.b = tb * k;
    o.h = (mortar ? 0 : 0.6) + bands * 0.2 + n * 0.2;
  }, { normalStrength: 2.5 });
}

export function ice(key = 'ice') {
  const noise = makeNoise(61);
  return generate(`ice:${key}`, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 4, 6);
    const c = fbm(noise, u + 3.1, v + 1.7, 8, 4);
    const crack = Math.abs(c - 0.5) < 0.012 ? 1 : 0;
    const k = 0.85 + n * 0.2;
    o.r = 190 * k + crack * 50; o.g = 225 * k + crack * 30; o.b = 250 * k;
    o.h = n * 0.5 - crack * 0.6;
  }, { normalStrength: 1.6 });
}

export function basalt(key = 'basalt') {
  const noise = makeNoise(71);
  return generate(`basalt:${key}`, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 4, 6, 0.6);
    const c = fbm(noise, u + 5.2, v + 2.3, 4, 5);
    const crack = Math.max(0, 1 - Math.abs(c - 0.5) * 40);
    const k = 0.18 + n * 0.25;
    o.r = 60 * k * 2.2; o.g = 52 * k * 2; o.b = 50 * k * 2;
    o.h = n - crack * 0.8;
    o.er = 255 * crack; o.eg = 90 * crack; o.eb = 10 * crack;
  }, { normalStrength: 3, emissive: true });
}

export function marble(key = 'marble', tint = '#f2efe9', vein = '#8c8478') {
  const noise = makeNoise(81);
  const [tr, tg, tb] = hexToRgb(tint);
  const [vr, vg, vb] = hexToRgb(vein);
  return generate(`marble:${key}:${tint}:${vein}`, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 4, 6);
    const t = Math.abs(Math.sin((u * 3 + v * 2 + n * 3.5) * Math.PI));
    const veinA = Math.pow(1 - t, 12) * 0.85;
    const k = 0.92 + n * 0.08;
    o.r = (tr * k) * (1 - veinA) + vr * veinA;
    o.g = (tg * k) * (1 - veinA) + vg * veinA;
    o.b = (tb * k) * (1 - veinA) + vb * veinA;
    const px = x % 256, py = y % 256;
    const edge = Math.min(px, py, 255 - px, 255 - py);
    o.h = Math.min(1, edge / 4) * 0.5 + n * 0.05;
  }, { normalStrength: 2 });
}

export function neonGrid(key = 'neon', base = '#0b0f1e', glow = '#00e5ff', cell = 64) {
  const noise = makeNoise(91);
  const [br, bg, bb] = hexToRgb(base);
  const [gr, gg, gb] = hexToRgb(glow);
  return generate(`neon:${key}:${base}:${glow}:${cell}`, (u, v, x, y, o) => {
    const px = x % cell, py = y % cell;
    const d = Math.min(px, py, cell - px, cell - py);
    const line = Math.max(0, 1 - d / 2.2);
    const big = (x % (cell * 4) < 3 || y % (cell * 4) < 3) ? 1 : 0;
    const n = fbm(noise, u, v, 8, 3);
    const k = 0.8 + n * 0.4;
    o.r = br * k + gr * line * 0.25; o.g = bg * k + gg * line * 0.25; o.b = bb * k + gb * line * 0.25;
    o.h = 0.5 - line * 0.3 + n * 0.1;
    const e = Math.max(line * 0.7, big * 1);
    o.er = gr * e; o.eg = gg * e; o.eb = gb * e;
  }, { normalStrength: 1.5, emissive: true });
}

export function hexTech(key = 'hex', base = '#1a2030', glow = '#4cc9ff') {
  const noise = makeNoise(101);
  const [br, bg, bb] = hexToRgb(base);
  const [gr, gg, gb] = hexToRgb(glow);
  return generate(`hex:${key}:${base}:${glow}`, (u, v, x, y, o) => {
    // hex grid (tileable for 512 with R chosen so pattern repeats: 8 hexes across)
    const R = 32;
    const w = Math.sqrt(3) * R;
    const qx = x / w, qy = y / (1.5 * R);
    let row = Math.floor(qy);
    let col = Math.floor(qx - (row & 1) * 0.5);
    let best = 1e9, second = 1e9;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const r = row + dr, c = col + dc;
        const cx = (c + (r & 1) * 0.5 + 0.5) * w, cy = r * 1.5 * R + R;
        const dd = Math.hypot(x - cx, y - cy);
        if (dd < best) { second = best; best = dd; } else if (dd < second) second = dd;
      }
    }
    const edge = second - best;
    const line = Math.max(0, 1 - edge / 3);
    const n = fbm(noise, u, v, 8, 3);
    const k = 0.7 + n * 0.5;
    o.r = br * k; o.g = bg * k; o.b = bb * k;
    o.h = Math.min(1, edge / 8) * 0.8;
    o.er = gr * line * 0.9; o.eg = gg * line * 0.9; o.eb = gb * line * 0.9;
  }, { normalStrength: 2.5, emissive: true });
}

export function hazard(key = 'hazard') {
  return generate(`hazard:${key}`, (u, v, x, y, o) => {
    const s = ((x + y) % 128) < 64;
    o.r = s ? 235 : 25; o.g = s ? 180 : 25; o.b = s ? 20 : 28;
    o.h = s ? 0.6 : 0.4;
  }, { w: 256, h: 256, normalStrength: 1 });
}

export function lava(key = 'lava') {
  const noise = makeNoise(111);
  return generate(`lava:${key}`, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 4, 6, 0.6);
    const w2 = fbm(noise, u + n * 0.3, v + n * 0.2, 4, 5);
    const hot = Math.pow(Math.max(0, w2 - 0.38) / 0.62, 1.5);
    const crust = 1 - hot;
    o.r = 30 + hot * 225; o.g = 10 + hot * 120; o.b = 8 + hot * 20;
    o.h = crust;
    o.er = 255 * hot; o.eg = 110 * hot * hot + 30 * hot; o.eb = 10 * hot;
  }, { normalStrength: 3, emissive: true });
}

export function toxic(key = 'toxic') {
  const noise = makeNoise(121);
  return generate(`toxic:${key}`, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 4, 5);
    const b = fbm(noise, u * 2 + 1.3, v * 2 + 0.4, 8, 3);
    const bubble = b > 0.66 ? (b - 0.66) * 3 : 0;
    o.r = 40 + n * 60; o.g = 160 + n * 90; o.b = 30 + n * 30;
    o.h = n + bubble;
    o.er = 60 * n + 120 * bubble; o.eg = 200 * n + 55 * bubble; o.eb = 20;
  }, { normalStrength: 2, emissive: true });
}

export function voidGrid(key = 'void', glow = '#b04cff') {
  const [gr, gg, gb] = hexToRgb(glow);
  return generate(`void:${key}:${glow}`, (u, v, x, y, o) => {
    const cell = 128;
    const px = x % cell, py = y % cell;
    const d = Math.min(px, py, cell - px, cell - py);
    const line = Math.max(0, 1 - d / 3);
    o.r = 6; o.g = 4; o.b = 14;
    o.h = 0.5;
    o.er = gr * line; o.eg = gg * line; o.eb = gb * line;
  }, { normalStrength: 1, emissive: true });
}

export function water(key = 'water', tint = '#1d6f9a') {
  const noise = makeNoise(131);
  const [tr, tg, tb] = hexToRgb(tint);
  return generate(`water:${key}:${tint}`, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 8, 5);
    const k = 0.7 + n * 0.5;
    o.r = tr * k; o.g = tg * k; o.b = tb * k;
    o.h = n;
  }, { normalStrength: 4 });
}

export function grass(key = 'grass', tint = '#5c9a3c') {
  const noise = makeNoise(141);
  const [tr, tg, tb] = hexToRgb(tint);
  return generate(`grass:${key}:${tint}`, (u, v, x, y, o) => {
    const n = fbm(noise, u, v, 8, 6, 0.6);
    const blades = fbm(noise, u * 4, v * 4, 64, 2);
    const k = 0.65 + n * 0.4 + blades * 0.2;
    o.r = tr * k; o.g = tg * k; o.b = tb * k;
    o.h = n * 0.5 + blades * 0.5;
  }, { normalStrength: 2 });
}

export function wood(key = 'wood', tint = '#9b6a3f') {
  const noise = makeNoise(151);
  const [tr, tg, tb] = hexToRgb(tint);
  return generate(`wood:${key}:${tint}`, (u, v, x, y, o) => {
    const plank = Math.floor(x / 64);
    const n = fbm(noise, u * 0.25 + plank * 0.13, v * 4, 4, 5);
    const ring = Math.sin((n * 18 + plank) * Math.PI) * 0.5 + 0.5;
    const seam = (x % 64) < 2 ? 1 : 0;
    const k = 0.7 + ring * 0.2 + n * 0.15 - seam * 0.4;
    o.r = tr * k; o.g = tg * k; o.b = tb * k;
    o.h = 0.5 + ring * 0.2 - seam;
  }, { normalStrength: 2 });
}

// Soft round sprite for particles
export function particleSprite() {
  const k = 'sprite:soft';
  if (cache.has(k)) return cache.get(k);
  const c = canvas(64, 64);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.8)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const t = finish(c, { repeat: false });
  cache.set(k, t);
  return t;
}

// Arrow strip for boosters (emissive, scrolls)
export function arrowStrip(color = '#00ffc8') {
  const k = `arrow:${color}`;
  if (cache.has(k)) return cache.get(k);
  const c = canvas(128, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 128, 256);
  ctx.strokeStyle = color;
  ctx.lineWidth = 16;
  ctx.lineJoin = 'round';
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  for (let i = 0; i < 2; i++) {
    const y = i * 128 + 96;
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.lineTo(64, y - 56);
    ctx.lineTo(108, y);
    ctx.stroke();
  }
  const t = finish(c);
  cache.set(k, t);
  return t;
}

// Text label texture for gates/signs
export function labelTexture(text, color = '#ffffff', glow = '#00e5ff', w = 1024, h = 256) {
  const k = `label:${text}:${color}:${glow}:${w}`;
  if (cache.has(k)) return cache.get(k);
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.font = `800 ${Math.floor(h * 0.7)}px "Barlow Condensed", Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = glow;
  ctx.shadowBlur = 28;
  ctx.fillStyle = color;
  ctx.fillText(text, w / 2, h / 2 + 4);
  ctx.shadowBlur = 0;
  ctx.fillText(text, w / 2, h / 2 + 4);
  const t = finish(c, { repeat: false });
  cache.set(k, t);
  return t;
}

export function clearTextureCache() {
  for (const v of cache.values()) {
    if (v.map) { v.map.dispose(); v.normalMap && v.normalMap.dispose(); v.emissiveMap && v.emissiveMap.dispose(); }
    else if (v.dispose) v.dispose();
  }
  cache.clear();
}

// ---------- downloaded CC0 photo textures (public/assets/tex) ----------
const photoCache = new Map();
let texLoader = null;
export function photoTexture(key) {
  if (photoCache.has(key)) return photoCache.get(key);
  texLoader = texLoader || new THREE.TextureLoader();
  const setup = (t, srgb) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAniso;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const res = {
    map: setup(texLoader.load(`assets/tex/${key}_c.jpg`), true),
    normalMap: setup(texLoader.load(`assets/tex/${key}_n.jpg`), false),
  };
  photoCache.set(key, res);
  return res;
}

// Designed bhop block top: solid colour, bevelled frame, inner line, centre mark.
export function blockTopTexture(color = '#f08a24', edge = '#3a2208', glow = null) {
  const k = `blocktop:${color}:${edge}:${glow}`;
  if (cache.has(k)) return cache.get(k);
  const S = 256;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, S, S);
  g.addColorStop(0, shadeHex(color, 1.12));
  g.addColorStop(1, shadeHex(color, 0.9));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  // speckle
  const rnd = mulberry32(7);
  for (let i = 0; i < 1400; i++) {
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(rnd() * S, rnd() * S, 2, 2);
  }
  // frame
  ctx.lineWidth = 16;
  ctx.strokeStyle = glow || edge;
  ctx.strokeRect(8, 8, S - 16, S - 16);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.strokeRect(18, 18, S - 36, S - 36);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, S - 80, S - 80);
  // centre mark
  ctx.strokeStyle = glow || 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(S / 2, S / 2 - 22); ctx.lineTo(S / 2 + 22, S / 2); ctx.lineTo(S / 2, S / 2 + 22); ctx.lineTo(S / 2 - 22, S / 2); ctx.closePath(); ctx.stroke();
  const map = finish(c, { repeat: false });
  let emissiveMap = null;
  if (glow) {
    const e = canvas(S, S);
    const ex = e.getContext('2d');
    ex.fillStyle = '#000'; ex.fillRect(0, 0, S, S);
    ex.lineWidth = 16; ex.strokeStyle = glow; ex.strokeRect(8, 8, S - 16, S - 16);
    ex.lineWidth = 5; ex.beginPath(); ex.moveTo(S / 2, S / 2 - 22); ex.lineTo(S / 2 + 22, S / 2); ex.lineTo(S / 2, S / 2 + 22); ex.lineTo(S / 2 - 22, S / 2); ex.closePath(); ex.stroke();
    emissiveMap = finish(e, { repeat: false });
  }
  const res = { map, emissiveMap };
  cache.set(k, res);
  return res;
}

export function blockSideTexture(color = '#f08a24', edge = '#3a2208') {
  const k = `blockside:${color}:${edge}`;
  if (cache.has(k)) return cache.get(k);
  const c = canvas(256, 64);
  const ctx = c.getContext('2d');
  ctx.fillStyle = shadeHex(color, 0.72);
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, 256, 8);
  ctx.fillRect(0, 56, 256, 8);
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  ctx.fillRect(0, 8, 256, 3);
  const res = { map: finish(c) };
  cache.set(k, res);
  return res;
}

export function arrowDecal(color = '#ffffff') {
  const k = `arrowdecal:${color}`;
  if (cache.has(k)) return cache.get(k);
  const c = canvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.85;
  for (let i = 0; i < 2; i++) {
    const y = 150 - i * 80;
    ctx.beginPath();
    ctx.moveTo(48, y + 40); ctx.lineTo(128, y - 30); ctx.lineTo(208, y + 40); ctx.lineTo(176, y + 40); ctx.lineTo(128, y); ctx.lineTo(80, y + 40);
    ctx.closePath(); ctx.fill();
  }
  const t = finish(c, { repeat: false });
  cache.set(k, t);
  return t;
}

function shadeHex(hex, k) {
  const [r, g, b] = hexToRgb(hex);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
