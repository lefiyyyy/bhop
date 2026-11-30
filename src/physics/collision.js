// Convex brush collision (Quake/Source style). Pure JS, no three.js dependency
// so the physics can be unit-tested in Node.
//
// A brush is a convex volume described by planes (n, d): a point p is inside
// when dot(n, p) - d <= 0 for every plane. Axis-aligned boxes are moved through
// the world by expanding each plane by the box's support distance (Minkowski
// sum), then ray-casting the box origin against the expanded brush.

export const DIST_EPSILON = 0.03125;

let brushIdCounter = 1;

export class Brush {
  constructor(planes, opts = {}) {
    this.id = brushIdCounter++;
    this.planes = planes; // [{ n:[x,y,z], d }]
    this.min = opts.min || [-Infinity, -Infinity, -Infinity];
    this.max = opts.max || [Infinity, Infinity, Infinity];
    this.solid = opts.solid !== false;
    this.active = true;
    this.kind = opts.kind || 'solid'; // solid | fail | fragile | bouncy | ice
    this.material = opts.material || 'floor';
    this.data = opts.data || null; // gameplay payload (fragile timers, etc.)
    this.visualPlanes = opts.visualPlanes || planes; // planes used for rendering (no bevels)
    this.stamp = 0;
  }
}

function plane(nx, ny, nz, d) {
  return { n: [nx, ny, nz], d };
}

function addAxialBevels(planes, min, max) {
  const axes = [
    [1, 0, 0, max[0]], [-1, 0, 0, -min[0]],
    [0, 1, 0, max[1]], [0, -1, 0, -min[1]],
    [0, 0, 1, max[2]], [0, 0, -1, -min[2]],
  ];
  const out = planes.slice();
  for (const a of axes) {
    const exists = planes.some(p => Math.abs(p.n[0] - a[0]) < 1e-6 && Math.abs(p.n[1] - a[1]) < 1e-6 && Math.abs(p.n[2] - a[2]) < 1e-6);
    if (!exists) out.push(plane(a[0], a[1], a[2], a[3]));
  }
  return out;
}

export function boxBrush(min, max, opts = {}) {
  const planes = [
    plane(1, 0, 0, max[0]), plane(-1, 0, 0, -min[0]),
    plane(0, 1, 0, max[1]), plane(0, -1, 0, -min[1]),
    plane(0, 0, 1, max[2]), plane(0, 0, -1, -min[2]),
  ];
  return new Brush(planes, { ...opts, min: min.slice(), max: max.slice(), visualPlanes: planes });
}

// Extrude a convex 2D polygon (counter-clockwise, in the plane perpendicular to
// `axis`) between `from` and `to` along that axis.
//  axis 'z': polygon coords are (x, y); axis 'x': polygon coords are (z, y).
export function prismBrush(poly, axis, from, to, opts = {}) {
  const planes = [];
  const n = poly.length;
  // signed area to make sure the polygon is CCW
  let area = 0;
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    area += a[0] * b[1] - b[0] * a[1];
  }
  const pts = area < 0 ? poly.slice().reverse() : poly;
  const to3 = (u, v, w) => (axis === 'z' ? [u, v, w] : [w, v, u]);
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const ex = b[0] - a[0], ey = b[1] - a[1];
    // outward normal for CCW polygon: (ey, -ex)
    let nu = ey, nv = -ex;
    const len = Math.hypot(nu, nv);
    nu /= len; nv /= len;
    const n3 = to3(nu, nv, 0);
    const p3 = to3(a[0], a[1], 0);
    planes.push(plane(n3[0], n3[1], n3[2], n3[0] * p3[0] + n3[1] * p3[1] + n3[2] * p3[2]));
  }
  const lo = Math.min(from, to), hi = Math.max(from, to);
  if (axis === 'z') {
    planes.push(plane(0, 0, 1, hi), plane(0, 0, -1, -lo));
  } else {
    planes.push(plane(1, 0, 0, hi), plane(-1, 0, 0, -lo));
  }
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  for (const p of pts) {
    minU = Math.min(minU, p[0]); maxU = Math.max(maxU, p[0]);
    minV = Math.min(minV, p[1]); maxV = Math.max(maxV, p[1]);
  }
  const min = axis === 'z' ? [minU, minV, lo] : [lo, minV, minU];
  const max = axis === 'z' ? [maxU, maxV, hi] : [hi, maxV, maxU];
  const visual = planes.slice();
  const all = addAxialBevels(planes, min, max);
  return new Brush(all, { ...opts, min, max, visualPlanes: visual });
}

// Surf ramp (sheared triangular prism) from its 6 corner points.
export function rampBrushFromPoints(P, opts = {}) {
  const faces = [
    [P.L0, P.T0, P.T1, P.L1],
    [P.R0, P.R1, P.T1, P.T0],
    [P.L0, P.L1, P.R1, P.R0],
    [P.L0, P.R0, P.T0],
    [P.L1, P.T1, P.R1],
  ];
  const all = [P.L0, P.R0, P.T0, P.L1, P.R1, P.T1];
  const cen = [0, 0, 0];
  for (const p of all) { cen[0] += p[0] / 6; cen[1] += p[1] / 6; cen[2] += p[2] / 6; }
  const planes = faces.map(f => {
    const a = f[0], b = f[1], c = f[2];
    let n = cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]);
    const l = Math.hypot(n[0], n[1], n[2]);
    n = [n[0] / l, n[1] / l, n[2] / l];
    let d = dot3(n, a);
    if (dot3(n, cen) - d > 0) { n = [-n[0], -n[1], -n[2]]; d = -d; }
    return { n, d };
  });
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (const p of all) for (let i = 0; i < 3; i++) { min[i] = Math.min(min[i], p[i]); max[i] = Math.max(max[i], p[i]); }
  const withBevels = addAxialBevels(planes, min, max);
  const brush = new Brush(withBevels, { ...opts, min, max, visualPlanes: planes });
  // ridge descent per unit of run (the surf assist follows it)
  const run = Math.hypot(P.T1[0] - P.T0[0], P.T1[2] - P.T0[2]) || 1;
  brush.rampSlope = Math.abs(P.T0[1] - P.T1[1]) / run;
  brush.ridge = [P.T0, P.T1];
  if (opts.rideDist) brush.rideDist = opts.rideDist; // where riders should sit, from the ridge
  return brush;
}

// Build convex polygons (one per visual plane) for rendering.
export function brushPolygons(brush) {
  const planes = brush.visualPlanes;
  const polys = [];
  for (let i = 0; i < planes.length; i++) {
    const p = planes[i];
    const n = p.n;
    // basis
    let up = Math.abs(n[1]) < 0.99 ? [0, 1, 0] : [1, 0, 0];
    let u = cross(up, n); u = norm(u);
    let v = cross(n, u);
    const c = [n[0] * p.d, n[1] * p.d, n[2] * p.d];
    const S = 65536;
    let poly = [
      add3(c, add3(scale3(u, -S), scale3(v, -S))),
      add3(c, add3(scale3(u, S), scale3(v, -S))),
      add3(c, add3(scale3(u, S), scale3(v, S))),
      add3(c, add3(scale3(u, -S), scale3(v, S))),
    ];
    // ensure winding CCW around n: cross(u, v) should equal n
    for (let j = 0; j < planes.length && poly.length >= 3; j++) {
      if (j === i) continue;
      poly = clipPoly(poly, planes[j]);
    }
    if (poly.length >= 3 && polyArea(poly, n) > 0.01) polys.push({ verts: poly, normal: n.slice(), planeIndex: i });
  }
  return polys;
}

function clipPoly(poly, pl) {
  const out = [];
  const n = pl.n;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const da = dot3(n, a) - pl.d, db = dot3(n, b) - pl.d;
    const ain = da <= 1e-4, bin = db <= 1e-4;
    if (ain) out.push(a);
    if (ain !== bin) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
    }
  }
  return out;
}

function polyArea(poly, n) {
  let s = [0, 0, 0];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    s = add3(s, cross(a, b));
  }
  return Math.abs(dot3(s, n)) * 0.5;
}

export function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
export function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function add3(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function scale3(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

// ---------------------------------------------------------------------------
// World: broadphase grid + box traces
// ---------------------------------------------------------------------------

const CELL = 256;

export class CollisionWorld {
  constructor() {
    this.brushes = [];
    this.grid = new Map();
    this.stamp = 1;
  }

  clear() {
    this.brushes.length = 0;
    this.grid.clear();
  }

  _key(ix, iz) { return ix * 73856093 ^ iz * 19349663; }

  add(brush) {
    this.brushes.push(brush);
    const x0 = Math.floor(brush.min[0] / CELL), x1 = Math.floor(brush.max[0] / CELL);
    const z0 = Math.floor(brush.min[2] / CELL), z1 = Math.floor(brush.max[2] / CELL);
    brush._cells = [];
    for (let ix = x0; ix <= x1; ix++) {
      for (let iz = z0; iz <= z1; iz++) {
        const k = this._key(ix, iz);
        let list = this.grid.get(k);
        if (!list) { list = []; this.grid.set(k, list); }
        list.push(brush);
        brush._cells.push(k);
      }
    }
    return brush;
  }

  remove(brush) {
    const i = this.brushes.indexOf(brush);
    if (i >= 0) this.brushes.splice(i, 1);
    if (brush._cells) {
      for (const k of brush._cells) {
        const list = this.grid.get(k);
        if (!list) continue;
        const j = list.indexOf(brush);
        if (j >= 0) list.splice(j, 1);
        if (list.length === 0) this.grid.delete(k);
      }
    }
  }

  // Gather candidate brushes overlapping the AABB [min,max].
  query(min, max, out) {
    out.length = 0;
    const stamp = ++this.stamp;
    const x0 = Math.floor(min[0] / CELL), x1 = Math.floor(max[0] / CELL);
    const z0 = Math.floor(min[2] / CELL), z1 = Math.floor(max[2] / CELL);
    for (let ix = x0; ix <= x1; ix++) {
      for (let iz = z0; iz <= z1; iz++) {
        const list = this.grid.get(this._key(ix, iz));
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const b = list[i];
          if (b.stamp === stamp) continue;
          b.stamp = stamp;
          if (b.max[0] < min[0] || b.min[0] > max[0] || b.max[1] < min[1] || b.min[1] > max[1] || b.max[2] < min[2] || b.min[2] > max[2]) continue;
          out.push(b);
        }
      }
    }
    return out;
  }

  // Trace an AABB (mins/maxs relative to origin) from start to end.
  trace(start, end, mins, maxs, tr) {
    tr = tr || makeTrace();
    tr.fraction = 1;
    tr.startsolid = false;
    tr.allsolid = false;
    tr.brush = null;
    tr.normal[0] = 0; tr.normal[1] = 0; tr.normal[2] = 0;
    const qmin = _qmin, qmax = _qmax;
    for (let i = 0; i < 3; i++) {
      qmin[i] = Math.min(start[i], end[i]) + mins[i] - 1;
      qmax[i] = Math.max(start[i], end[i]) + maxs[i] + 1;
    }
    const cands = this.query(qmin, qmax, _cands);
    for (let i = 0; i < cands.length; i++) {
      const b = cands[i];
      if (!b.active || !b.solid) continue;
      clipBoxToBrush(start, end, mins, maxs, b, tr);
      if (tr.allsolid) break;
    }
    const f = tr.fraction;
    tr.endpos[0] = start[0] + (end[0] - start[0]) * f;
    tr.endpos[1] = start[1] + (end[1] - start[1]) * f;
    tr.endpos[2] = start[2] + (end[2] - start[2]) * f;
    return tr;
  }

  // Returns the first brush of a given kind overlapping the box (used for triggers like fail brushes).
  overlapKind(origin, mins, maxs, kind) {
    for (let i = 0; i < 3; i++) {
      _qmin[i] = origin[i] + mins[i];
      _qmax[i] = origin[i] + maxs[i];
    }
    const cands = this.query(_qmin, _qmax, _cands);
    for (const b of cands) {
      if (b.kind === kind && b.active) return b;
    }
    return null;
  }
}

const _qmin = [0, 0, 0], _qmax = [0, 0, 0], _cands = [];

export function makeTrace() {
  return { fraction: 1, endpos: [0, 0, 0], normal: [0, 0, 0], brush: null, startsolid: false, allsolid: false };
}

function clipBoxToBrush(start, end, mins, maxs, brush, tr) {
  let enterFrac = -1, leaveFrac = 1;
  let clipPlane = null;
  let getout = false, startout = false;
  const planes = brush.planes;
  for (let i = 0; i < planes.length; i++) {
    const p = planes[i];
    const n = p.n;
    // support offset of the box towards -n
    const ofs = n[0] * (n[0] < 0 ? maxs[0] : mins[0]) + n[1] * (n[1] < 0 ? maxs[1] : mins[1]) + n[2] * (n[2] < 0 ? maxs[2] : mins[2]);
    const dist = p.d - ofs;
    const d1 = n[0] * start[0] + n[1] * start[1] + n[2] * start[2] - dist;
    const d2 = n[0] * end[0] + n[1] * end[1] + n[2] * end[2] - dist;
    if (d2 > 0) getout = true;
    if (d1 > 0) startout = true;
    // completely in front of face, no intersection
    if (d1 > 0 && (d2 >= DIST_EPSILON || d2 >= d1)) return;
    if (d1 <= 0 && d2 <= 0) continue;
    if (d1 > d2) {
      let f = (d1 - DIST_EPSILON) / (d1 - d2);
      if (f < 0) f = 0;
      if (f > enterFrac) { enterFrac = f; clipPlane = p; }
    } else {
      let f = (d1 + DIST_EPSILON) / (d1 - d2);
      if (f > 1) f = 1;
      if (f < leaveFrac) leaveFrac = f;
    }
  }
  if (!startout) {
    tr.startsolid = true;
    if (!getout) tr.allsolid = true;
    tr.fraction = 0;
    tr.brush = brush;
    return;
  }
  if (enterFrac < leaveFrac) {
    if (enterFrac > -1 && enterFrac < tr.fraction) {
      if (enterFrac < 0) enterFrac = 0;
      tr.fraction = enterFrac;
      tr.normal[0] = clipPlane.n[0]; tr.normal[1] = clipPlane.n[1]; tr.normal[2] = clipPlane.n[2];
      tr.brush = brush;
    }
  }
}

// Upright convex prism (hexagon / round pillar top) from a regular polygon in XZ.
export function pillarBrush(cx, cz, radius, sides, y0, y1, rot = 0, opts = {}) {
  const planes = [];
  for (let i = 0; i < sides; i++) {
    const a = rot + (i + 0.5) * (Math.PI * 2 / sides);
    const nx = Math.cos(a), nz = Math.sin(a);
    const apothem = radius * Math.cos(Math.PI / sides);
    planes.push(plane(nx, 0, nz, nx * cx + nz * cz + apothem));
  }
  planes.push(plane(0, 1, 0, y1), plane(0, -1, 0, -y0));
  const min = [cx - radius, y0, cz - radius], max = [cx + radius, y1, cz + radius];
  return new Brush(addAxialBevels(planes, min, max), { ...opts, min, max, visualPlanes: planes });
}

// Collision brush for an authored block (box, or hex/round pillar caps).
export function brushForBlock(blk, opts = {}) {
  if (blk.shape === 'diamond') {
    // a square turned 45°: corners point along the axes
    const cx = (blk.min[0] + blk.max[0]) / 2, cz = (blk.min[2] + blk.max[2]) / 2;
    const r = Math.min(blk.max[0] - blk.min[0], blk.max[2] - blk.min[2]) / 2 * 1.25;
    return pillarBrush(cx, cz, r, 4, blk.min[1], blk.max[1], 0, opts);
  }
  if (blk.shape === 'hex' || blk.shape === 'round') {
    const cx = (blk.min[0] + blk.max[0]) / 2, cz = (blk.min[2] + blk.max[2]) / 2;
    const r = Math.min(blk.max[0] - blk.min[0], blk.max[2] - blk.min[2]) / 2;
    const sides = blk.shape === 'hex' ? 6 : 12;
    // circumradius so the polygon's inscribed circle matches the authored size
    // vertex angles match the rendered CylinderGeometry (hex corners at 0°, 60°, ...)
    return pillarBrush(cx, cz, r / Math.cos(Math.PI / sides), sides, blk.min[1], blk.max[1], 0, opts);
  }
  return boxBrush(blk.min, blk.max, opts);
}
