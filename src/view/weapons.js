// Procedural first-person models: knives and gloved hands.
// Knife local frame: grip centre at origin, blade along +Y, cutting edge +X,
// blade faces along Z. Units are roughly centimetres.
import * as THREE from 'three';

function remapUV(geo, scale = 1) {
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const sx = bb.max.x - bb.min.x || 1, sy = bb.max.y - bb.min.y || 1;
  const s = Math.max(sx, sy);
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    uv.setXY(i, ((p.getX(i) - bb.min.x) / s) * scale, ((p.getY(i) - bb.min.y) / s) * scale);
  }
  uv.needsUpdate = true;
  return geo;
}

function extrudeBlade(shape, depth = 0.3, bevel = 0.22) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: 0.1, bevelSize: bevel, bevelSegments: 2, curveSegments: 24,
  });
  geo.translate(0, 0, -depth / 2);
  remapUV(geo);
  geo.computeVertexNormals();
  return geo;
}

function capsule(r, len, sx = 1, sz = 1) {
  const g = new THREE.CapsuleGeometry(r, len, 6, 16);
  g.scale(sx, 1, sz);
  remapUV(g);
  return g;
}

function mesh(geo, mat) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = false;
  return m;
}

function gripRings(group, mat, y0, y1, n, r) {
  for (let i = 0; i < n; i++) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.18, 6, 20), mat);
    t.rotation.x = Math.PI / 2;
    t.position.y = y0 + (y1 - y0) * (i / (n - 1));
    group.add(t);
  }
}

const BUILDERS = {
  // flip knife: folding drop-point blade on a pivot (handles[0] = blade)
  flip(m) {
    const g = new THREE.Group();
    const bladeGroup = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-1.2, 0);
    s.lineTo(-1.3, 9.6);
    s.quadraticCurveTo(-0.7, 13.6, 0.5, 15.2);
    s.quadraticCurveTo(1.95, 10.6, 1.55, 0);
    s.closePath();
    bladeGroup.add(mesh(extrudeBlade(s, 0.3, 0.18), m.blade));
    const tab = mesh(new THREE.BoxGeometry(1.1, 1.0, 0.35), m.accent);
    tab.position.set(-1.75, 0.7, 0);
    bladeGroup.add(tab);
    g.add(bladeGroup);
    const handle = mesh(capsule(1.05, 8.2, 1.3, 0.72), m.handle);
    handle.position.y = -4.9;
    g.add(handle);
    const pivot = mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.0, 16), m.accent);
    pivot.rotation.x = Math.PI / 2;
    pivot.position.y = -0.3;
    g.add(pivot);
    const spine = mesh(new THREE.BoxGeometry(0.45, 8.4, 1.0), m.accent);
    spine.position.set(-1.3, -4.9, 0);
    g.add(spine);
    return { group: g, tipY: 15.2, tipX: 0.5, gripRadius: 1.25, handles: [bladeGroup, new THREE.Object3D()], folding: true };
  },

  // gut knife: hooked spine notch and a rounded belly
  gut(m) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-1.3, 0);
    s.lineTo(-1.4, 7.0);
    s.lineTo(-0.9, 7.5);
    s.quadraticCurveTo(-0.1, 7.9, -0.45, 9.1);
    s.lineTo(-1.65, 9.7);
    s.quadraticCurveTo(-1.3, 12.8, 0.3, 13.6);
    s.quadraticCurveTo(2.3, 9.6, 1.65, 0);
    s.closePath();
    g.add(mesh(extrudeBlade(s, 0.34, 0.2), m.blade));
    const guard = mesh(new THREE.BoxGeometry(3.6, 0.6, 1.5), m.accent);
    guard.position.y = -0.3;
    g.add(guard);
    const handle = mesh(capsule(1.15, 7.4, 1.15, 0.85), m.handle);
    handle.position.y = -4.6;
    g.add(handle);
    gripRings(g, m.accent, -7.2, -2.4, 4, 1.3);
    return { group: g, tipY: 13.6, tipX: 0.3, gripRadius: 1.3 };
  },

  // huntsman: big clip-point survival blade with a sawback spine
  huntsman(m) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-1.6, 0);
    s.lineTo(-1.75, 12.0);
    s.lineTo(-0.5, 15.0);
    s.quadraticCurveTo(0.2, 17.6, 0.6, 19.2);
    s.quadraticCurveTo(2.4, 13.4, 1.95, 0);
    s.closePath();
    g.add(mesh(extrudeBlade(s, 0.4, 0.22), m.blade));
    for (let i = 0; i < 7; i++) {
      const tooth = mesh(new THREE.ConeGeometry(0.38, 0.9, 4), m.blade);
      tooth.rotation.z = Math.PI / 2;
      tooth.position.set(-2.05, 3.2 + i * 1.2, 0);
      g.add(tooth);
    }
    const guard = mesh(new THREE.BoxGeometry(5.6, 0.8, 2.0), m.accent);
    guard.position.y = -0.4;
    g.add(guard);
    const handle = mesh(capsule(1.3, 8.2, 1.1, 0.9), m.handle);
    handle.position.y = -5.4;
    g.add(handle);
    gripRings(g, m.accent, -8.4, -2.6, 4, 1.42);
    const pommel = mesh(new THREE.CylinderGeometry(1.0, 1.45, 1.3, 16), m.accent);
    pommel.position.y = -10.6;
    g.add(pommel);
    return { group: g, tipY: 19.2, tipX: 0.6, gripRadius: 1.4 };
  },

  tactical(m) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-1.35, 0);
    s.lineTo(-1.45, 11.5);
    s.quadraticCurveTo(-1.0, 15.2, 0.25, 17.2);
    s.quadraticCurveTo(1.8, 12.5, 1.65, 7.5);
    s.lineTo(1.55, 0);
    s.closePath();
    const blade = mesh(extrudeBlade(s), m.blade);
    g.add(blade);
    const guard = mesh(new THREE.BoxGeometry(4.4, 0.7, 1.7), m.accent);
    g.add(guard);
    const handle = mesh(capsule(1.2, 8.5, 1.15, 0.8), m.handle);
    handle.position.y = -5.4;
    g.add(handle);
    gripRings(g, m.accent, -2.2, -8.6, 4, 1.18);
    const pommel = mesh(new THREE.CylinderGeometry(1.1, 1.3, 1.0, 16), m.accent);
    pommel.position.y = -10.6;
    g.add(pommel);
    return { group: g, tipY: 17.2, tipX: 0.25, gripRadius: 1.3 };
  },
  // karambit: crescent claw blade, finger ring at the pommel
  talon(m) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-1.3, 0);
    s.bezierCurveTo(-2.7, 5.6, -0.6, 11.2, 5.0, 12.2);
    s.bezierCurveTo(2.2, 9.6, 1.2, 5.2, 1.55, 0);
    s.closePath();
    const blade = mesh(extrudeBlade(s, 0.32, 0.2), m.blade);
    blade.rotation.z = 0.18;
    g.add(blade);
    const handle = mesh(capsule(1.15, 6.8, 1.1, 0.8), m.handle);
    handle.position.set(0.45, -4.1, 0);
    handle.rotation.z = 0.14;
    g.add(handle);
    gripRings(g, m.accent, -6.4, -2.0, 3, 1.25);
    const ring = mesh(new THREE.TorusGeometry(1.9, 0.55, 12, 32), m.accent);
    ring.position.set(1.0, -9.8, 0);
    g.add(ring);
    const bolster = mesh(new THREE.CylinderGeometry(1.35, 1.25, 0.8, 16), m.accent);
    bolster.position.y = -0.2;
    g.add(bolster);
    return { group: g, tipY: 12.2, tipX: 5.0, gripRadius: 1.25, ringAt: new THREE.Vector3(1.0, -9.8, 0) };
  },

  balisong(m) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-1.1, 0.2);
    s.lineTo(-1.1, 9.0);
    s.lineTo(0.3, 11.2);
    s.lineTo(1.25, 8.6);
    s.lineTo(1.25, 0.2);
    s.closePath();
    const bladeGroup = new THREE.Group();
    const blade = mesh(extrudeBlade(s, 0.28, 0.18), m.blade);
    bladeGroup.add(blade);
    const tang = mesh(new THREE.BoxGeometry(2.4, 1.2, 0.3), m.accent);
    bladeGroup.add(tang);
    g.add(bladeGroup);
    const handles = [];
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.55, 0, side * 0.55);
      const h = new THREE.Group();
      const body = mesh(new THREE.BoxGeometry(1.25, 11, 0.75), m.handle);
      body.position.y = -5.5;
      h.add(body);
      const inlay = mesh(new THREE.BoxGeometry(0.7, 9.5, 0.8), m.blade);
      inlay.position.y = -5.5;
      h.add(inlay);
      const pin = mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.0, 10), m.accent);
      pin.rotation.x = Math.PI / 2;
      h.add(pin);
      if (side === 1) {
        const latch = mesh(new THREE.BoxGeometry(0.4, 2.2, 0.4), m.accent);
        latch.position.set(0, -11.2, 0);
        h.add(latch);
      }
      pivot.add(h);
      g.add(pivot);
      handles.push(pivot);
    }
    return { group: g, tipY: 11.2, tipX: 0.3, gripRadius: 1.2, handles, bladeGroup };
  },
  bayonet(m) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-1.3, 0);
    s.lineTo(-1.3, 15.2);
    s.lineTo(0.1, 19.6);
    s.lineTo(1.55, 15.2);
    s.lineTo(1.55, 0);
    s.closePath();
    g.add(mesh(extrudeBlade(s, 0.34, 0.24), m.blade));
    const fuller = mesh(new THREE.BoxGeometry(0.35, 12, 0.5), m.handle);
    fuller.position.set(-0.4, 7.5, 0);
    g.add(fuller);
    const guard = mesh(new THREE.BoxGeometry(6.8, 0.9, 1.7), m.accent);
    g.add(guard);
    const loop = mesh(new THREE.TorusGeometry(1.1, 0.3, 8, 20), m.accent);
    loop.position.set(-3.6, 0, 0);
    loop.rotation.x = Math.PI / 2;
    g.add(loop);
    const handle = mesh(new THREE.CylinderGeometry(1.15, 1.3, 10, 18), m.handle);
    handle.position.y = -5.4;
    g.add(handle);
    gripRings(g, m.handle, -1.5, -9.5, 7, 1.28);
    const pommel = mesh(new THREE.SphereGeometry(1.45, 16, 10), m.accent);
    pommel.position.y = -10.8;
    pommel.scale.set(1, 0.7, 1);
    g.add(pommel);
    return { group: g, tipY: 19.6, tipX: 0.1, gripRadius: 1.3 };
  },
  kukri(m) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-1.2, 0);
    s.quadraticCurveTo(-1.9, 8.5, 2.0, 16.2);
    s.quadraticCurveTo(4.6, 10.5, 2.3, 5.2);
    s.quadraticCurveTo(1.6, 2.4, 1.5, 0);
    s.closePath();
    g.add(mesh(extrudeBlade(s, 0.4, 0.26), m.blade));
    const bolster = mesh(new THREE.BoxGeometry(3.4, 0.9, 1.9), m.accent);
    g.add(bolster);
    const handle = mesh(capsule(1.3, 8, 1.1, 0.85), m.handle);
    handle.position.y = -5.2;
    g.add(handle);
    const butt = mesh(new THREE.SphereGeometry(1.7, 16, 10), m.accent);
    butt.scale.set(1.2, 0.6, 0.9);
    butt.position.y = -10.2;
    g.add(butt);
    return { group: g, tipY: 16.2, tipX: 2.0, gripRadius: 1.35 };
  },
  cleaver(m) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-1.0, 0);
    s.lineTo(-1.0, 14.2);
    s.lineTo(5.4, 14.6);
    s.lineTo(5.6, 1.8);
    s.quadraticCurveTo(3.2, 0, 1.4, 0);
    s.closePath();
    const hole = new THREE.Path();
    hole.absarc(3.9, 12.7, 0.7, 0, Math.PI * 2, true);
    s.holes.push(hole);
    g.add(mesh(extrudeBlade(s, 0.34, 0.2), m.blade));
    const handle = mesh(capsule(1.2, 8.5, 1.15, 0.8), m.handle);
    handle.position.y = -5.4;
    g.add(handle);
    for (let i = 0; i < 3; i++) {
      const rivet = mesh(new THREE.CylinderGeometry(0.35, 0.35, 2.0, 10), m.accent);
      rivet.rotation.x = Math.PI / 2;
      rivet.position.set(0, -2.5 - i * 3, 0);
      g.add(rivet);
    }
    return { group: g, tipY: 14.6, tipX: 5.4, gripRadius: 1.3 };
  },
  kunai(m) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.quadraticCurveTo(-2.4, 3.2, 0, 11);
    s.quadraticCurveTo(2.4, 3.2, 0, 0);
    s.closePath();
    const blade = mesh(extrudeBlade(s, 0.5, 0.35), m.blade);
    blade.position.y = 0.4;
    g.add(blade);
    const guard = mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.6, 14), m.accent);
    g.add(guard);
    const handle = mesh(new THREE.CylinderGeometry(0.75, 0.8, 9, 14), m.handle);
    handle.position.y = -4.8;
    g.add(handle);
    // wrap
    const pts = [];
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const a = t * Math.PI * 2 * 9;
      pts.push(new THREE.Vector3(Math.cos(a) * 0.86, -0.6 - t * 8.4, Math.sin(a) * 0.86));
    }
    const wrap = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.16, 5, false), m.blade);
    g.add(wrap);
    const ring = mesh(new THREE.TorusGeometry(1.7, 0.4, 10, 28), m.accent);
    ring.position.y = -11;
    g.add(ring);
    return { group: g, tipY: 11.4, tipX: 0, gripRadius: 0.9, ringAt: new THREE.Vector3(0, -11, 0) };
  },
};

export function buildKnife(type, mats) {
  const b = (BUILDERS[type] || BUILDERS.tactical)(mats);
  const tip = new THREE.Object3D();
  tip.position.set(b.tipX, b.tipY, 0);
  b.group.add(tip);
  b.tip = tip;
  b.type = type;
  return b;
}

// Gloved hand gripping a handle along the Y axis (fist around origin).
export function buildHand(gloveMat, sleeveMat, gripRadius = 1.3) {
  const hand = new THREE.Group();
  const fingerR = 0.82;
  const ringR = gripRadius + fingerR * 0.9;
  for (let i = 0; i < 4; i++) {
    const arcLen = Math.PI * 1.32;
    const f = new THREE.Mesh(new THREE.TorusGeometry(ringR, fingerR * (i === 3 ? 0.82 : 1), 8, 18, arcLen), gloveMat);
    f.rotation.x = Math.PI / 2;
    // gap (palm) faces -Z
    f.rotation.z = -Math.PI / 2 + (Math.PI * 2 - arcLen) / 2 + Math.PI;
    f.position.y = -1.6 - i * 1.95;
    // fingertip knuckle cap
    const tipCap = new THREE.Mesh(new THREE.SphereGeometry(fingerR * 0.98, 10, 8), gloveMat);
    tipCap.position.set(Math.cos(arcLen) * ringR, Math.sin(arcLen) * ringR, 0);
    f.add(tipCap);
    hand.add(f);
  }
  // palm
  const palm = new THREE.Mesh(new THREE.CapsuleGeometry(2.0, 4.6, 6, 14), gloveMat);
  palm.scale.set(1.25, 1, 0.62);
  palm.position.set(-0.6, -5.0, -2.25);
  hand.add(palm);
  // knuckle ridge
  const knuckles = new THREE.Mesh(new THREE.CapsuleGeometry(1.15, 6.0, 6, 12), gloveMat);
  knuckles.position.set(1.9, -4.6, -0.6);
  knuckles.rotation.z = 0.05;
  hand.add(knuckles);
  // thumb
  const thumb1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.95, 2.6, 6, 12), gloveMat);
  thumb1.position.set(-1.6, -0.9, -1.2);
  thumb1.rotation.set(0.6, 0, 0.9);
  hand.add(thumb1);
  const thumb2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.88, 2.0, 6, 12), gloveMat);
  thumb2.position.set(-0.6, -0.2, 0.9);
  thumb2.rotation.set(1.3, 0, 0.6);
  hand.add(thumb2);
  // wrist + forearm
  const arm = new THREE.Group();
  arm.position.set(-0.4, -6.5, -3.2);
  arm.rotation.x = -1.15;
  const wrist = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.3, 5, 18), gloveMat);
  wrist.position.y = -2;
  wrist.scale.set(1.15, 1, 0.85);
  arm.add(wrist);
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.55, 8, 24), sleeveMat);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.y = -4.4;
  cuff.scale.set(1.12, 0.85, 1);
  arm.add(cuff);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.4, 26, 20), sleeveMat);
  sleeve.position.y = -17.5;
  sleeve.scale.set(1.1, 1, 0.95);
  arm.add(sleeve);
  // sleeve detail band
  const band = new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.1, 1.4, 20), new THREE.MeshStandardMaterial({ color: 0x111418, roughness: 0.6 }));
  band.position.y = -9;
  band.scale.set(1.1, 1, 0.95);
  arm.add(band);
  hand.add(arm);
  return hand;
}

export function sleeveMaterial() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2b323b';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},${Math.random() * 0.06})`;
    ctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  for (let y = 0; y < 128; y += 4) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(128, y + 2); ctx.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 3);
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, metalness: 0.05 });
}
