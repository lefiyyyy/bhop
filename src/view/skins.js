// Skin texture + material factory. Each skin pattern is painted procedurally
// on a canvas; animated skins update their material every frame.
import * as THREE from 'three';
import { SKINS } from './items.js';
import { mulberry32 } from '../core/rng.js';

const W = 512, H = 512;
const texCache = new Map();

function cnv(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

function noiseField(seed, cells = 8) {
  const r = mulberry32(seed);
  const g = [];
  for (let i = 0; i < (cells + 1) * (cells + 1); i++) g.push(r());
  return (u, v) => {
    const x = u * cells, y = v * cells;
    const xi = Math.floor(x) % cells, yi = Math.floor(y) % cells;
    const xf = x - Math.floor(x), yf = y - Math.floor(y);
    const a = g[yi * (cells + 1) + xi], b = g[yi * (cells + 1) + xi + 1], c = g[(yi + 1) * (cells + 1) + xi], d = g[(yi + 1) * (cells + 1) + xi + 1];
    const s = xf * xf * (3 - 2 * xf), t = yf * yf * (3 - 2 * yf);
    return a + (b - a) * s + (c - a) * t + (a - b - c + d) * s * t;
  };
}

function fbmField(seed, base = 4, oct = 5) {
  const fields = [];
  for (let o = 0; o < oct; o++) fields.push(noiseField(seed + o * 101, base << o));
  return (u, v) => {
    let s = 0, a = 0.5, n = 0;
    for (let o = 0; o < oct; o++) { s += fields[o](u, v) * a; n += a; a *= 0.5; }
    return s / n;
  };
}

function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

function pixels(fn, seed = 1, emissive = false) {
  const c = cnv(), ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  let ec = null, eimg = null;
  if (emissive) { ec = cnv(); eimg = ec.getContext('2d').createImageData(W, H); }
  const o = { c: [0, 0, 0], e: [0, 0, 0] };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    o.e[0] = o.e[1] = o.e[2] = 0;
    fn(x / W, y / H, o, x, y);
    const i = (y * W + x) * 4;
    img.data[i] = o.c[0]; img.data[i + 1] = o.c[1]; img.data[i + 2] = o.c[2]; img.data[i + 3] = 255;
    if (eimg) { eimg.data[i] = o.e[0]; eimg.data[i + 1] = o.e[1]; eimg.data[i + 2] = o.e[2]; eimg.data[i + 3] = 255; }
  }
  ctx.putImageData(img, 0, 0);
  if (eimg) ec.getContext('2d').putImageData(eimg, 0, 0);
  return { map: c, emissive: ec };
}

const PATTERNS = {
  steel(c) {
    const f = fbmField(3, 2, 4);
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o) => {
      const brushed = f(u * 0.1, v * 3) * 0.6 + f(u, v) * 0.4;
      o.c = mix(b, a, 0.6 + brushed * 0.5);
    });
  },
  solid(c) {
    const f = fbmField(5, 4, 3);
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o) => { o.c = mix(a, b, f(u, v) * 0.6); });
  },
  camo(c, seed = 11) {
    const f1 = fbmField(seed, 3, 4), f2 = fbmField(seed + 50, 3, 4), f3 = fbmField(seed + 90, 4, 3);
    const cols = c.map(rgb);
    return pixels((u, v, o) => {
      const a = f1(u, v), b = f2(u, v), d = f3(u, v);
      let col = cols[0];
      if (a > 0.55) col = cols[1];
      if (b > 0.58) col = cols[2];
      if (d > 0.62) col = cols[3];
      o.c = col;
    });
  },
  carbon(c) {
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o, x, y) => {
      const cell = 16;
      const cx = Math.floor(x / cell), cy = Math.floor(y / cell);
      const lx = (x % cell) / cell, ly = (y % cell) / cell;
      const horiz = (cx + cy) % 2 === 0;
      const t = horiz ? Math.sin(ly * Math.PI) : Math.sin(lx * Math.PI);
      o.c = mix(a, b, t * 0.8);
    });
  },
  digital(c) {
    const cols = c.map(rgb);
    const r = mulberry32(77);
    const grid = [];
    for (let i = 0; i < 64 * 64; i++) grid.push(r());
    const f = fbmField(21, 3, 3);
    return pixels((u, v, o, x, y) => {
      const gx = Math.floor(x / 8) % 64, gy = Math.floor(y / 8) % 64;
      const n = f(gx / 64, gy / 64) * 0.7 + grid[gy * 64 + gx] * 0.3;
      o.c = n < 0.38 ? cols[2] : n < 0.5 ? cols[0] : n < 0.62 ? cols[1] : cols[3];
    });
  },
  rust(c) {
    const f = fbmField(31, 4, 6), g = fbmField(37, 8, 4);
    const cols = c.map(rgb);
    return pixels((u, v, o) => {
      const n = f(u, v), m = g(u, v);
      o.c = n > 0.56 ? mix(cols[0], cols[1], m) : n > 0.5 ? cols[2] : mix(cols[3], cols[2], m * 0.5);
    });
  },
  stripes(c) {
    const f = fbmField(41, 3, 4);
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o) => {
      const s = Math.sin((u * 7 + f(u, v) * 2.2) * Math.PI * 2);
      o.c = s > 0.35 ? b : a;
    });
  },
  hazard(c) {
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o, x, y) => { o.c = ((x + y) % 96) < 48 ? a : b; });
  },
  damascus(c) {
    const f = fbmField(51, 3, 5);
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o) => {
      const w = Math.sin((v * 24 + f(u, v) * 10 + u * 4) * Math.PI);
      o.c = mix(b, a, 0.5 + w * 0.5);
    });
  },
  waves(c) {
    const f = fbmField(61, 3, 5);
    const cols = c.map(rgb);
    return pixels((u, v, o) => {
      const n = f(u, v);
      const w = Math.sin((u * 6 + n * 4) * Math.PI * 2 + v * 8) * 0.5 + 0.5;
      const base = mix(cols[0], cols[1], n);
      o.c = mix(base, cols[2], Math.pow(w, 8) * 0.8);
    });
  },
  marble(c) {
    const f = fbmField(71, 3, 6);
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o) => {
      const t = Math.abs(Math.sin((u * 3 + v * 2 + f(u, v) * 4) * Math.PI));
      o.c = mix(a, b, Math.pow(1 - t, 6));
    });
  },
  blobs(c) {
    const cols = c.map(rgb);
    const f1 = fbmField(81, 3, 3), f2 = fbmField(83, 3, 3);
    return pixels((u, v, o) => {
      const a = f1(u, v), b = f2(u, v);
      o.c = a > 0.55 ? cols[0] : b > 0.52 ? cols[1] : cols[2];
    });
  },
  fade(c) {
    const cols = c.map(rgb);
    const f = fbmField(91, 2, 3);
    return pixels((u, v, o) => {
      const t = Math.min(1, Math.max(0, v * 1.1 + (f(u, v) - 0.5) * 0.3));
      o.c = t < 0.5 ? mix(cols[0], cols[1], t * 2) : mix(cols[1], cols[2], (t - 0.5) * 2);
    });
  },
  circuit(c) {
    const base = rgb(c[0]), glow = rgb(c[1]);
    const cv = cnv(), ctx = cv.getContext('2d');
    ctx.fillStyle = c[0]; ctx.fillRect(0, 0, W, H);
    const ec = cnv(), ex = ec.getContext('2d');
    ex.fillStyle = '#000'; ex.fillRect(0, 0, W, H);
    const r = mulberry32(5);
    for (const g of [ctx, ex]) { g.strokeStyle = c[1]; g.lineWidth = 4; g.fillStyle = c[1]; }
    const lines = [];
    for (let i = 0; i < 70; i++) {
      let x = Math.floor(r() * 32) * 16, y = Math.floor(r() * 32) * 16;
      const pts = [[x, y]];
      for (let s = 0; s < 6; s++) {
        const dir = Math.floor(r() * 4);
        const len = (1 + Math.floor(r() * 4)) * 16;
        if (dir === 0) x += len; else if (dir === 1) x -= len; else if (dir === 2) y += len; else y -= len;
        pts.push([x, y]);
      }
      lines.push(pts);
    }
    for (const g of [ctx, ex]) {
      for (const pts of lines) {
        g.beginPath();
        g.moveTo(pts[0][0], pts[0][1]);
        for (const p of pts) g.lineTo(p[0], p[1]);
        g.stroke();
        const e = pts[pts.length - 1];
        g.beginPath(); g.arc(e[0], e[1], 6, 0, Math.PI * 2); g.fill();
      }
    }
    void base; void glow;
    return { map: cv, emissive: ec };
  },
  slime(c) {
    const f = fbmField(101, 3, 5);
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o) => {
      const n = f(u, v);
      const t = n > 0.52 ? Math.min(1, (n - 0.52) * 8) : 0;
      o.c = mix(a, b, t);
      o.e = [b[0] * t, b[1] * t, b[2] * t];
    }, 1, true);
  },
  veins(c) {
    const f = fbmField(111, 3, 6);
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o) => {
      const t = Math.pow(1 - Math.abs(f(u, v) - 0.5) * 2, 18);
      o.c = mix(a, b, t);
      o.e = [b[0] * t, b[1] * t, b[2] * t];
    }, 1, true);
  },
  crystal(c) {
    const cols = c.map(rgb);
    const r = mulberry32(121);
    const pts = [];
    for (let i = 0; i < 40; i++) pts.push([r(), r(), r()]);
    return pixels((u, v, o) => {
      let d1 = 9, d2 = 9, id = 0;
      for (let i = 0; i < pts.length; i++) {
        let dx = Math.abs(u - pts[i][0]); dx = Math.min(dx, 1 - dx);
        let dy = Math.abs(v - pts[i][1]); dy = Math.min(dy, 1 - dy);
        const d = dx * dx + dy * dy;
        if (d < d1) { d2 = d1; d1 = d; id = i; } else if (d < d2) d2 = d;
      }
      const edge = Math.sqrt(d2) - Math.sqrt(d1);
      const base = mix(cols[0], cols[1], pts[id][2] * 0.6);
      o.c = edge < 0.008 ? cols[2] : base;
    });
  },
  chrome(c) {
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o) => {
      const t = Math.sin(v * Math.PI * 3 + u * 2) * 0.5 + 0.5;
      o.c = mix(b, a, 0.4 + t * 0.6);
    });
  },
  galaxy(c) {
    const cols = c.map(rgb);
    const f = fbmField(131, 3, 6), g = fbmField(137, 4, 5);
    const r = mulberry32(139);
    const stars = new Set();
    for (let i = 0; i < 900; i++) stars.add(Math.floor(r() * W) + Math.floor(r() * H) * W);
    return pixels((u, v, o, x, y) => {
      const n = f(u, v), m = g(u, v);
      let col = mix(cols[0], cols[1], Math.pow(Math.max(0, n - 0.4) * 1.7, 2));
      col = mix(col, cols[2], Math.pow(Math.max(0, m - 0.45) * 1.8, 2));
      const st = stars.has(y * W + x) ? 255 : 0;
      o.c = [Math.min(255, col[0] + st), Math.min(255, col[1] + st), Math.min(255, col[2] + st)];
      o.e = [col[0] * 0.6 + st, col[1] * 0.6 + st, col[2] * 0.6 + st];
    }, 1, true);
  },
  scales(c) {
    const a = rgb(c[0]), b = rgb(c[1]);
    return pixels((u, v, o, x, y) => {
      const s = 32;
      const row = Math.floor(y / (s * 0.75));
      const ox = (row % 2) * s / 2;
      const cx = Math.floor((x + ox) / s) * s - ox + s / 2;
      const cy = row * s * 0.75;
      const d = Math.hypot(x - cx, (y - cy) * 1.2) / (s * 0.62);
      const edge = d > 0.85 ? 1 : 0;
      const t = Math.min(1, d);
      o.c = edge ? b : mix(b, a, t * 0.9 + 0.1);
      const e = edge ? 1 : Math.pow(1 - t, 3) * 0.4;
      o.e = [b[0] * e, b[1] * e, b[2] * e];
    }, 1, true);
  },
  lava(c) {
    const cols = c.map(rgb);
    const f = fbmField(141, 3, 6);
    return pixels((u, v, o) => {
      const n = f(u, v);
      const hot = Math.pow(Math.max(0, n - 0.45) / 0.55, 1.3);
      o.c = hot > 0.05 ? mix(cols[1], cols[2], hot) : cols[0];
      o.e = hot > 0.05 ? mix(cols[1], cols[2], hot).map(x => x * Math.min(1, hot * 3)) : [0, 0, 0];
    }, 1, true);
  },
  petals(c) {
    const cols = c.map(rgb);
    const cv = cnv(), ctx = cv.getContext('2d');
    ctx.fillStyle = c[0]; ctx.fillRect(0, 0, W, H);
    const r = mulberry32(151);
    for (let i = 0; i < 90; i++) {
      const x = r() * W, y = r() * H, s = 10 + r() * 22, a = r() * Math.PI;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      for (let p = 0; p < 5; p++) {
        ctx.rotate(Math.PI * 2 / 5);
        ctx.fillStyle = r() < 0.5 ? c[1] : '#ffc0da';
        ctx.beginPath(); ctx.ellipse(0, s * 0.6, s * 0.35, s * 0.6, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = c[2]; ctx.beginPath(); ctx.arc(0, 0, s * 0.18, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    void cols;
    return { map: cv };
  },
  holo(c) {
    const f = fbmField(161, 3, 4);
    return pixels((u, v, o) => {
      const t = (u * 2 + v * 3 + f(u, v)) % 1;
      const h = t * 6;
      const k = 200 + 55 * Math.sin(h);
      o.c = [k, 210 + 45 * Math.sin(h + 2), 230 + 25 * Math.sin(h + 4)];
    });
  },
  void(c) {
    const cols = c.map(rgb);
    const f = fbmField(171, 3, 6);
    return pixels((u, v, o) => {
      const dx = u - 0.5, dy = v - 0.5;
      const ang = Math.atan2(dy, dx), rad = Math.hypot(dx, dy);
      const sw = Math.sin(ang * 3 + rad * 30 + f(u, v) * 6);
      const t = Math.pow(Math.max(0, sw), 6) * (1 - rad);
      const col = mix(cols[0], mix(cols[1], cols[2], f(u, v)), t);
      o.c = col;
      o.e = col.map(x => x * 1.2);
    }, 1, true);
  },
  lightning(c) {
    const cv = cnv(), ctx = cv.getContext('2d');
    ctx.fillStyle = c[0]; ctx.fillRect(0, 0, W, H);
    const ec = cnv(), ex = ec.getContext('2d');
    ex.fillStyle = '#000'; ex.fillRect(0, 0, W, H);
    const r = mulberry32(181);
    for (const g of [ctx, ex]) {
      const rr = mulberry32(183);
      for (let b = 0; b < 16; b++) {
        let x = rr() * W, y = 0;
        g.strokeStyle = b % 3 === 0 ? c[2] : c[1];
        g.lineWidth = 1.5 + rr() * 3;
        g.shadowColor = c[1]; g.shadowBlur = 10;
        g.beginPath(); g.moveTo(x, y);
        while (y < H) { x += (rr() - 0.5) * 50; y += 10 + rr() * 30; g.lineTo(x, y); }
        g.stroke();
      }
    }
    void r;
    return { map: cv, emissive: ec };
  },
  glitch(c) {
    const cv = cnv(), ctx = cv.getContext('2d');
    ctx.fillStyle = c[0]; ctx.fillRect(0, 0, W, H);
    const ec = cnv(), ex = ec.getContext('2d');
    ex.fillStyle = '#000'; ex.fillRect(0, 0, W, H);
    const r = mulberry32(191);
    for (let i = 0; i < 140; i++) {
      const y = r() * H, h = 2 + r() * 14, x = r() * W, w = 20 + r() * 220;
      const col = r() < 0.45 ? c[1] : r() < 0.85 ? c[2] : '#ffffff';
      for (const g of [ctx, ex]) { g.fillStyle = col; g.globalAlpha = 0.5 + r() * 0.5; g.fillRect(x, y, w, h); }
    }
    ctx.globalAlpha = 1; ex.globalAlpha = 1;
    return { map: cv, emissive: ec };
  },
  prism() {
    return pixels((u, v, o) => {
      const t = (u + v) * 2;
      o.c = [180 + 75 * Math.sin(t * 6.28), 180 + 75 * Math.sin(t * 6.28 + 2.1), 180 + 75 * Math.sin(t * 6.28 + 4.2)];
      o.e = o.c.map(x => x * 0.3);
    }, 1, true);
  },
  aurora(c) {
    const cols = c.map(rgb);
    const f = fbmField(201, 3, 5);
    return pixels((u, v, o) => {
      const n = f(u, v);
      const band = Math.pow(Math.max(0, Math.sin((v * 3 + n * 2) * Math.PI * 2)), 4);
      const col = mix(cols[1], cols[2], u);
      o.c = mix(cols[0], col, band);
      o.e = o.c.map(x => x * band);
    }, 1, true);
  },
};

function skinTextures(skinId) {
  if (texCache.has(skinId)) return texCache.get(skinId);
  const s = SKINS[skinId];
  const gen = PATTERNS[s.p] || PATTERNS.steel;
  const res = gen(s.c);
  const map = new THREE.CanvasTexture(res.map);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  let emissive = null;
  if (res.emissive) {
    emissive = new THREE.CanvasTexture(res.emissive);
    emissive.colorSpace = THREE.SRGBColorSpace;
    emissive.wrapS = emissive.wrapT = THREE.RepeatWrapping;
  }
  const out = { map, emissive, canvas: res.map };
  texCache.set(skinId, out);
  return out;
}

export function skinSwatchURL(skinId) {
  const t = skinTextures(skinId);
  try { return t.canvas.toDataURL('image/jpeg', 0.7); } catch (e) { return ''; }
}

// ---- animated finish shaders (injected into the standard PBR material) ----
const FX_NOISE = `
float fxHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fxNoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(fxHash(i), fxHash(i+vec2(1,0)), u.x), mix(fxHash(i+vec2(0,1)), fxHash(i+vec2(1,1)), u.x), u.y); }
float fxFbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += fxNoise(p)*a; p *= 2.1; a *= 0.5; } return s; }
`;
const FX_BODY = {
  flow: 'float f = sin(fxUv.y*14.0 - uFxTime*4.0 + sin(fxUv.x*7.0 + uFxTime)*1.2); f = smoothstep(0.55, 1.0, f); totalEmissiveRadiance += mix(uFxA, uFxB, fxUv.y) * f * 2.6 + uFxA * fr * 0.9;',
  scan: 'float d = abs(fract(fxUv.y*0.8 - uFxTime*0.5) - 0.5); float b = smoothstep(0.05, 0.0, d); totalEmissiveRadiance += mix(uFxA, uFxB, b) * (b * 4.0 + fr * 0.8);',
  pulse: 'float p = 0.5 + 0.5*sin(uFxTime*4.0 + fxUv.y*6.0); totalEmissiveRadiance += mix(uFxA, uFxB, p) * (fr * 2.2 * p + p * 0.5);',
  sparkle: 'vec2 g = floor(fxUv*70.0); float h = fxHash(g); float tw = step(0.965, h) * pow(0.5 + 0.5*sin(uFxTime*5.0 + h*60.0), 10.0); totalEmissiveRadiance += uFxB * tw * 9.0 + uFxA * fr * 1.1;',
  fire: 'float n = fxFbm(fxUv*vec2(5.0, 9.0) - vec2(0.0, uFxTime*1.8)); float f = smoothstep(0.42, 0.85, n * (1.25 - fxUv.y*0.4)); totalEmissiveRadiance += mix(uFxA, uFxB, f*f) * f * 3.4 + uFxA * fr * 0.6;',
  rainbow: 'vec3 hc = 0.5 + 0.5*cos(6.2831*(fxUv.y*1.6 + uFxTime*0.35 + vec3(0.0, 0.33, 0.67))); totalEmissiveRadiance += hc * (0.45 + fr * 1.8);',
  electric: 'float a = abs(sin(fxUv.y*38.0 + sin(fxUv.x*25.0 + uFxTime*22.0)*2.2)); float gate = step(0.45, fxHash(vec2(floor(uFxTime*14.0), 3.0))); float bolt = smoothstep(0.09, 0.0, a) * gate; totalEmissiveRadiance += uFxA * bolt * 6.0 + uFxB * fr * 1.2;',
  glitch: 'float row = floor(fxUv.y*34.0); float r = fxHash(vec2(row, floor(uFxTime*11.0))); float on = step(0.82, r); totalEmissiveRadiance += mix(uFxA, uFxB, step(0.5, fract(r*7.0))) * on * 3.0 + uFxA * fr * 0.5;',
  void: 'vec2 c = fxUv - 0.5; float sw = sin(atan(c.y, c.x)*5.0 + uFxTime*2.5 + length(c)*24.0); totalEmissiveRadiance += uFxA * pow(fr, 1.4) * 3.2 + uFxB * smoothstep(0.75, 1.0, sw) * 1.8;',
};

const fxTime = { value: 0 };

function applyFx(mat, type, a, b) {
  if (!FX_BODY[type]) return;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uFxTime = fxTime;
    shader.uniforms.uFxA = { value: new THREE.Color(a || '#ffffff') };
    shader.uniforms.uFxB = { value: new THREE.Color(b || '#ffffff') };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uFxTime; uniform vec3 uFxA; uniform vec3 uFxB;\n' + FX_NOISE)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        #ifdef USE_MAP
          vec2 fxUv = vMapUv;
        #else
          vec2 fxUv = vec2(0.5);
        #endif
        float fr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
        ${FX_BODY[type]}`);
  };
  mat.customProgramCacheKey = () => `fx-${type}-${a}-${b}`;
}

// Build the materials for one skinned weapon. Returns { blade, handle, accent, update(t) }
export function makeSkinMaterials(skinId, part = 'knife') {
  const s = SKINS[skinId] || SKINS.factory;
  const tex = skinTextures(skinId);
  const blade = new THREE.MeshPhysicalMaterial({
    map: tex.map,
    metalness: s.metal ?? 0.8,
    roughness: s.rough ?? 0.3,
    clearcoat: s.clearcoat ?? 0.3,
    clearcoatRoughness: 0.1,
    envMapIntensity: 0.55,
  });
  if (tex.emissive || s.glow) {
    blade.emissiveMap = tex.emissive || tex.map;
    blade.emissive = new THREE.Color(0xffffff);
    blade.emissiveIntensity = s.glow ?? 1;
  }
  if (s.irid) {
    blade.iridescence = 1;
    blade.iridescenceIOR = 1.6;
    blade.iridescenceThicknessRange = [200, 900];
  }
  const handleColor = new THREE.Color(s.c[s.c.length > 2 ? 2 : 1]).multiplyScalar(0.45);
  const handle = new THREE.MeshStandardMaterial({ color: handleColor, roughness: 0.6, metalness: 0.2, envMapIntensity: 0.7 });
  if (part === 'gloves') {
    // leather/fabric glove: skin pattern multiplied to a believable tone
    handle.map = tex.map;
    handle.color.set(skinId === 'factory' ? 0x3a3f46 : 0x9a9a9a);
    handle.roughness = 0.78;
    handle.metalness = 0.05;
    if (s.glow && tex.emissive) { handle.emissiveMap = tex.emissive; handle.emissive = new THREE.Color(0xffffff); handle.emissiveIntensity = s.glow * 0.6; }
  }
  const accent = new THREE.MeshStandardMaterial({ color: new THREE.Color(s.c[0]).lerp(new THREE.Color('#d0d4d8'), 0.5), metalness: 1, roughness: 0.25 });
  if (s.fx && part === 'knife') applyFx(blade, s.fx, s.fxA, s.fxB);
  const glowColor = new THREE.Color(s.fxA || s.c[1] || '#ffffff');
  const anim = s.anim;
  const baseGlow = s.glow ?? 1;
  const update = (t) => {
    fxTime.value = t;
    if (!anim) return;
    switch (anim) {
      case 'scroll':
        tex.map.offset.y = -t * 0.08;
        if (blade.emissiveMap) blade.emissiveMap.offset.y = -t * 0.08;
        break;
      case 'hue': {
        const c = new THREE.Color().setHSL((t * 0.15) % 1, 0.6, 0.75);
        blade.color.copy(c);
        break;
      }
      case 'rainbow': {
        const c = new THREE.Color().setHSL((t * 0.25) % 1, 0.85, 0.62);
        blade.color.copy(c);
        if (blade.emissive) blade.emissive.copy(c);
        break;
      }
      case 'pulse':
        blade.emissiveIntensity = baseGlow * (0.6 + 0.5 * Math.sin(t * 3));
        break;
      case 'flicker':
        blade.emissiveIntensity = baseGlow * (Math.random() < 0.08 ? 0.2 : 0.8 + Math.random() * 0.4);
        break;
      case 'glitch':
        tex.map.offset.x = Math.random() < 0.1 ? (Math.random() - 0.5) * 0.2 : 0;
        if (blade.emissiveMap) blade.emissiveMap.offset.x = tex.map.offset.x;
        blade.emissiveIntensity = baseGlow * (0.7 + Math.random() * 0.6);
        break;
      default: break;
    }
  };
  return { blade, handle, accent, glowColor, update, def: s };
}
