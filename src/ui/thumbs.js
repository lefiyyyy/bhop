// Painted map thumbnails (canvas 2D) in each theme's palette.
import { THEMES } from '../world/themes.js';
import { mulberry32, hashString } from '../core/rng.js';

const cache = new Map();

function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, ((n >> 16) & 255) * k)), g = Math.min(255, Math.max(0, ((n >> 8) & 255) * k)), b = Math.min(255, Math.max(0, (n & 255) * k));
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

export function mapThumb(id, themeId, surf = false) {
  const key = id + themeId;
  if (cache.has(key)) return cache.get(key);
  const th = THEMES[themeId];
  const W = 400, H = 180;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const rnd = mulberry32(hashString(id));
  // sky
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, th.sky.top);
  g.addColorStop(0.62, th.sky.horizon);
  g.addColorStop(1, th.sky.bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // stars
  if (th.sky.stars > 0) {
    for (let i = 0; i < 80 * th.sky.stars; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.3 + rnd() * 0.7})`;
      ctx.fillRect(rnd() * W, rnd() * H * 0.6, 1.4, 1.4);
    }
  }
  // sun
  const sx = W * (0.25 + rnd() * 0.5), sy = H * (0.25 + (1 - th.sky.sunDir[1]) * 0.25);
  const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 90);
  sg.addColorStop(0, th.sky.sun);
  sg.addColorStop(0.12, th.sky.sun);
  sg.addColorStop(0.2, 'rgba(255,255,255,0.25)');
  sg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, W, H);
  if (th.sky.planet) {
    ctx.fillStyle = '#d9874a';
    ctx.beginPath(); ctx.arc(W * 0.2, H * 0.3, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.arc(W * 0.2 - 12, H * 0.3 + 6, 34, 0, Math.PI * 2); ctx.fill();
  }
  // distant silhouettes
  ctx.fillStyle = shade(th.fog.color, 0.75);
  for (let i = 0; i < 14; i++) {
    const x = rnd() * W, w = 10 + rnd() * 30, h = 20 + rnd() * 70;
    ctx.globalAlpha = 0.5;
    ctx.fillRect(x, H * 0.62 - h, w, h + 80);
  }
  ctx.globalAlpha = 1;
  // fail floor
  const fg = ctx.createLinearGradient(0, H * 0.7, 0, H);
  fg.addColorStop(0, shade(th.failColor, 0.5));
  fg.addColorStop(1, shade(th.failColor, th.fail === 'lava' || th.fail === 'toxic' ? 1.1 : 0.8));
  ctx.fillStyle = fg;
  ctx.fillRect(0, H * 0.74, W, H);
  // fog band
  const fog = ctx.createLinearGradient(0, H * 0.5, 0, H * 0.8);
  fog.addColorStop(0, 'rgba(0,0,0,0)');
  fog.addColorStop(0.5, th.fog.color + '99');
  fog.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = fog;
  ctx.fillRect(0, H * 0.5, W, H * 0.3);
  const topCol = th.top.base || (th.top.tex === 'ice' ? '#cdeaff' : th.top.tex === 'basalt' ? '#3a302c' : '#9aa');
  const sideCol = th.side.base || '#556';
  if (surf) {
    // ramps
    for (let i = 0; i < 4; i++) {
      const cx = W * (0.15 + i * 0.25) + rnd() * 20, base = H * (0.55 + i * 0.08), h = 50 - i * 6, w = 46 - i * 5;
      ctx.fillStyle = shade(sideCol, 1.1);
      ctx.beginPath(); ctx.moveTo(cx - w, base); ctx.lineTo(cx, base - h); ctx.lineTo(cx + w * 0.2, base - h + 4); ctx.lineTo(cx - w * 0.6, base + 8); ctx.fill();
      ctx.fillStyle = shade(sideCol, 0.6);
      ctx.beginPath(); ctx.moveTo(cx, base - h); ctx.lineTo(cx + w, base); ctx.lineTo(cx + w * 0.5, base + 8); ctx.lineTo(cx + w * 0.2, base - h + 4); ctx.fill();
      ctx.strokeStyle = th.trim; ctx.lineWidth = 2; ctx.shadowColor = th.trim; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.moveTo(cx, base - h); ctx.lineTo(cx + w * 0.2, base - h + 4); ctx.stroke();
      ctx.shadowBlur = 0;
    }
  } else {
    // floating blocks in perspective
    const blocks = [];
    for (let i = 0; i < 9; i++) {
      const depth = 1 - i / 9;
      blocks.push({ x: W * 0.5 + Math.sin(i * 0.9 + rnd()) * W * 0.32 * depth, y: H * 0.5 + depth * H * 0.32, s: 12 + depth * 42, d: depth });
    }
    blocks.sort((a, b) => a.d - b.d);
    for (const b of blocks) {
      const s = b.s, x = b.x, y = b.y;
      ctx.fillStyle = shade(sideCol, 0.75);
      ctx.fillRect(x - s, y, s * 2, s * 0.5);
      ctx.fillStyle = shade(topCol, 0.95 + b.d * 0.15);
      ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x - s * 0.7, y - s * 0.32); ctx.lineTo(x + s * 0.7, y - s * 0.32); ctx.lineTo(x + s, y); ctx.fill();
      ctx.strokeStyle = th.trim; ctx.lineWidth = 1.5; ctx.shadowColor = th.trim; ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.moveTo(x - s, y + 2); ctx.lineTo(x + s, y + 2); ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }
  // vignette
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.7);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
  const url = c.toDataURL('image/jpeg', 0.82);
  cache.set(key, url);
  return url;
}
