// Autopilot that plays every bhop course with the real movement code to prove
// the courses are completable. node tests/bot.test.mjs [mapId]
import { CollisionWorld, boxBrush, brushForBlock, rampBrushFromPoints } from '../src/physics/collision.js';
import { Movement, Player, MOVE, airTime, surfAssist, aimLaunch, launchAlong } from '../src/physics/movement.js';
import { MAPS, SURF_MAPS, TUTORIAL, buildCourse, dailyDef } from '../src/world/maps.js';

const DT = 0.01;
const only = process.argv[2];

function inZone(o, z) {
  return o[0] + 16 > z.min[0] && o[0] - 16 < z.max[0] && o[2] + 16 > z.min[2] && o[2] - 16 < z.max[2] && o[1] + 72 > z.min[1] - 2 && o[1] < z.max[1];
}
const angNorm = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
const yawOf = (dx, dz) => Math.atan2(-dx, -dz);

function runMap(def, maxSeconds = 300) {
  const d = buildCourse(def);
  const w = new CollisionWorld();
  const fragile = [];
  for (const b of d.blocks) {
    const br = brushForBlock(b, { kind: b.kind });
    br.center = [(b.min[0] + b.max[0]) / 2, b.max[1], (b.min[2] + b.max[2]) / 2];
    br.isPlatform = !!(b.platform || b.landing);
    br.landing = !!b.landing;
    w.add(br);
    if (b.kind === 'fragile') fragile.push({ br, t: -1 });
  }
  for (const r of d.ramps) w.add(rampBrushFromPoints(r.pts, { rideDist: r.rideDist }));
  for (const sd of d.solids || []) w.add(boxBrush(sd.min, sd.max));
  const ladders = d.ladders || [];
  const mv = new Movement(w);
  const p = new Player();
  p.gravityScale = d.gravity || 1;
  p.reset(d.spawn.pos, d.spawn.yaw);
  let target = 1, cp = 0, cpSpawn = d.spawn, cpPathIdx = 0, fails = 0, started = false, startTick = 0;
  const pathIdxOfCp = d.checkpoints.map(c => {
    const cx = (c.min[0] + c.max[0]) / 2, cz = (c.min[2] + c.max[2]) / 2;
    let best = 0, bd = Infinity;
    d.path.forEach((pt, i) => { const dd = (pt[0] - cx) ** 2 + (pt[2] - cz) ** 2; if (dd < bd) { bd = dd; best = i; } });
    return best;
  });
  let flip = 1, inSurf = false, launched = false, launchCool = 0, lastSurfTick = -999;
  let boostHold = 0;
  let maxSpeed = 0;
  for (let tick = 0; tick < maxSeconds * 100; tick++) {
    // riding a surf ramp: its entry point is reached, aim for what comes after it
    if (p.surfing && d.path[target] && d.path[target].ramp != null && Math.hypot(d.path[target][0] - p.origin[0], d.path[target][2] - p.origin[2]) < 450) target++;
    const tgt = d.path[Math.min(target, d.path.length - 1)];
    const dx = tgt[0] - p.origin[0], dz = tgt[2] - p.origin[2];
    const dist = Math.hypot(dx, dz);
    const want = yawOf(dx, dz);
    const sp = p.horizontalSpeed();
    maxSpeed = Math.max(maxSpeed, sp);
    let forward = 0, side = 0;
    const surfing = p.surfing && p.surfNormal && !p.onGround;
    if (surfing) inSurf = true;
    if (p.onGround) inSurf = false;
    if (p.onGround) launched = false;
    if (launched) {
      // thrown by a ring / gate: the arc is aimed, just ride it
      p.yaw = yawOf(p.velocity[0], p.velocity[2]);
    } else if (!surfing && !p.onGround && tgt.ramp != null && d.path[target - 1] && d.path[target - 1].ramp == null) {
      // jumping onto the first ramp of a section: straight, hands off (like the builder's riders)
      p.yaw = yawOf(p.velocity[0], p.velocity[2]);
    } else if (inSurf && !surfing) {
      // between ramps and off the last one: let go and fly, like a player (and the builder's simulation)
      p.yaw = yawOf(p.velocity[0], p.velocity[2]);
    } else if (surfing) {
      // look along the flight and lean into the face, exactly like the game's assist
      p.yaw = yawOf(p.velocity[0], p.velocity[2]);
      const a = surfAssist(p);
      if (a) { forward = a.forward; side = a.side; }
    } else if (boostHold > 0) { boostHold--; forward = 1; }
    else if (p.onGround || sp < 60) {
      p.yaw = want; forward = 1;
    } else {
      // time until we come down to the target platform's top
      const g = MOVE.gravity * p.gravityScale, gf = g * MOVE.fallGravity;
      const vy = p.velocity[1];
      const dh = p.origin[1] - tgt[1];
      let tl;
      if (vy > 0) { const hA = dh + vy * vy / (2 * g); tl = vy / g + (hA > 0 ? Math.sqrt(2 * hA / gf) : 0); }
      else { const disc = vy * vy + 2 * gf * dh; tl = disc > 0 ? (vy + Math.sqrt(disc)) / gf : 0.05; }
      tl = Math.max(0.05, tl);
      const rx = dx * 1.06 / Math.max(0.05, tl), rz = dz * 1.06 / Math.max(0.05, tl);
      const reqSp = Math.hypot(rx, rz);
      const velYaw = yawOf(p.velocity[0], p.velocity[2]);
      const reqYaw = yawOf(rx, rz);
      const diff = angNorm(reqYaw - velYaw);
      if (Math.abs(diff) > 0.03) {
        // turn toward the required direction with a perpendicular strafe
        side = diff > 0 ? -1 : 1; p.yaw = velYaw;
      } else if (reqSp > sp + 8) {
        side = flip; flip = -flip; p.yaw = velYaw; // gain speed
      } else if (reqSp < sp * 0.85 && tgt.ramp == null) {
        p.yaw = velYaw; forward = -0.1; // light air brake
      }
    }
    let ladder = null;
    for (const l of ladders) {
      const o0 = p.origin;
      if (o0[0] + 18 > l.min[0] && o0[0] - 18 < l.max[0] && o0[2] + 18 > l.min[2] && o0[2] - 18 < l.max[2] && o0[1] + 72 > l.min[1] && o0[1] < l.max[1] + 8) ladder = l;
    }
    if (ladder) { forward = 1; side = 0; p.pitch = 0.5; p.yaw = want; }
    // like a human: on big platforms, stop hopping for a moment to bleed excess speed
    let jump = !ladder && !surfing;
    if (p.onGround && p.groundBrush && p.groundBrush.isPlatform) {
      const nt = d.path[Math.min(target, d.path.length - 1)];
      const air = airTime(MOVE.jumpImpulse, p.gravityScale);
      const need = Math.hypot(nt[0] - p.origin[0], nt[2] - p.origin[2]) / air + 30;
      const dist = Math.hypot(nt[0] - p.origin[0], nt[2] - p.origin[2]);
      if (sp > need * 1.15 && sp > 300) { jump = false; forward = 0; }
      else if (dist > Math.max(sp, MOVE.maxSpeed) * air * 0.9 + 30) { jump = false; } // run up to the edge first
      // ...but never run off it: hop at the lip
      const gb = p.groundBrush, ax = p.origin[0] + p.velocity[0] * 0.08, az = p.origin[2] + p.velocity[2] * 0.08;
      if (!jump && gb.landing && (ax < gb.min[0] || ax > gb.max[0] || az < gb.min[2] || az > gb.max[2])) { jump = true; forward = 1; }
    }
    mv.tick(p, { forward, side, jump, autoHop: true, ladder }, DT);
    if (p.onGround && p.groundBrush && p.groundBrush.landing) { const hs = p.horizontalSpeed(); if (hs > 450) { const k = Math.max(450, hs * 0.55) / hs; p.velocity[0] *= k; p.velocity[2] *= k; } }
    if (process.env.TRACE && tick < +process.env.TRACE && tick >= +(process.env.FROM||0) && tick % (+process.env.EVERY||5) === 0) console.log(tick, p.velocity.map(Math.round).join('/'), p.origin.map(Math.round).join(','), 'v', Math.round(sp), 'g', p.onGround, 'tgt', target, tgt.map(Math.round).join(','), 'f', forward, 's', side, 'yaw', p.yaw.toFixed(2));
    // fragile simulation
    for (const f of fragile) {
      if (f.t < 0 && p.onGround && p.groundBrush === f.br) f.t = 0;
      if (f.t >= 0) { f.t += DT; if (f.t > 0.42) f.br.active = false; if (f.t > 0.42 + 3.6) { f.br.active = true; f.t = -1; } }
    }
    // reached platform?
    if (p.onGround && p.groundBrush && p.groundBrush.center) {
      const c = p.groundBrush.center;
      for (let k = target; k < Math.min(d.path.length, target + 3); k++) {
        const t = d.path[k];
        if (Math.abs(t[0] - c[0]) < 1 && Math.abs(t[2] - c[2]) < 1) { target = k + 1; break; }
      }
    }
    // boosters & jump pads (same rules as the game)
    const o = p.origin;
    for (const b of d.boosters) {
      if (o[0] > b.min[0] - 16 && o[0] < b.max[0] + 16 && o[2] > b.min[2] - 16 && o[2] < b.max[2] + 16 && o[1] >= b.min[1] - 2 && o[1] < b.max[1]) {
        const along = p.velocity[0] * b.dir[0] + p.velocity[2] * b.dir[2];
        if (along < b.power - 5) { const latX = p.velocity[0] - b.dir[0] * along, latZ = p.velocity[2] - b.dir[2] * along; p.velocity[0] = b.dir[0] * b.power + latX * 0.25; p.velocity[2] = b.dir[2] * b.power + latZ * 0.25; p.velocity[1] = Math.max(p.velocity[1], MOVE.jumpImpulse * MOVE.boostLift); p.onGround = false; boostHold = 90; p.yaw = Math.atan2(-b.dir[0], -b.dir[2]);
          const kb = d.path.findIndex(pt => Math.abs(pt[0] - b.pos[0]) < 1 && Math.abs(pt[2] - b.pos[2]) < 1); if (kb >= target - 1) target = kb + 1; }
      }
    }
    launchCool = Math.max(0, launchCool - DT);
    if (p.surfing) lastSurfTick = tick;
    for (const L of d.launchers || []) {
      if (L.needJump && (!process.env.GATEJUMP || p.surfing || tick - lastSurfTick > 80)) continue; // the bot rides gates off naturally (GATEJUMP=1: it presses jump)
      const cy = o[1] + 36;
      if (!launchCool && o[0] > L.min[0] && o[0] < L.max[0] && o[2] > L.min[2] && o[2] < L.max[2] && cy > L.min[1] && cy < L.max[1]) {
        if (L.runA) launchAlong(p, L.runA, L.runB); else aimLaunch(p, L.target, L.apex);
        launched = true; launchCool = 0.7; inSurf = false;
        const k = d.path.findIndex(pt => Math.abs(pt[0] - L.target[0]) < 2 && Math.abs(pt[2] - L.target[2]) < 2);
        if (k >= target) target = k;
        break;
      }
    }
    for (const pd of d.pads) {
      if (o[0] > pd.min[0] - 10 && o[0] < pd.max[0] + 10 && o[2] > pd.min[2] - 10 && o[2] < pd.max[2] + 10 && o[1] >= pd.min[1] - 2 && o[1] < pd.max[1] && p.velocity[1] < pd.power * 0.8) {
        p.velocity[1] = pd.power; p.onGround = false;
        const k = d.path.findIndex(pt => Math.abs(pt[0] - pd.pos[0]) < 1 && Math.abs(pt[2] - pd.pos[2]) < 1);
        if (k >= target - 1) target = k + 1;
      }
    }
    if (!started && d.zones.start && !inZone(p.origin, d.zones.start)) { started = true; startTick = tick; }
    for (const c of d.checkpoints) {
      if (c.index > cp && inZone(p.origin, c)) { cp = c.index; cpSpawn = { pos: c.spawn, yaw: c.yaw }; cpPathIdx = pathIdxOfCp[c.index]; }
    }
    if (d.zones.end && inZone(p.origin, d.zones.end)) {
      return { ok: true, time: (tick - startTick) / 100, fails, maxSpeed: Math.round(maxSpeed), gold: d.medals.gold / 1000, author: d.medals.author / 1000 };
    }
    const sec = d.checkpoints[cp] ? d.checkpoints[cp].section : 0;
    const killY = Math.max(d.failY + 8, d.killBelow[sec] ?? -Infinity);
    if (p.origin[1] < killY) {
      if (process.env.TRACE) console.log('FAIL at tick', tick, 'target', target);
      fails++; if (process.env.BOTDBG) console.log("fail at", p.origin.map(Math.round), "target", target, "pt", d.path[target] && d.path[target].map(Math.round), "kill", killY);
      p.reset(cpSpawn.pos, cpSpawn.yaw);
      inSurf = false; launched = false;
      target = cpPathIdx + 1;
      for (const f of fragile) { f.br.active = true; f.t = -1; }
      if (fails > 60) break;
    }
  }
  return { ok: false, fails, target, of: d.path.length, cp, maxSpeed: Math.round(maxSpeed) };
}

// geometry sanity: no block may sit inside the flight space of a non-neighbouring block
function overlaps(def) {
  const d = buildCourse(def);
  const issues = [];
  const B = d.blocks;
  for (let i = 0; i < B.length; i++) {
    for (let j = i + 2; j < B.length; j++) {
      const a = B[i], b = B[j];
      const gx = Math.max(a.min[0], b.min[0]) - Math.min(a.max[0], b.max[0]);
      const gz = Math.max(a.min[2], b.min[2]) - Math.min(a.max[2], b.max[2]);
      const dy = Math.abs(a.max[1] - b.max[1]);
      if (gx < 40 && gz < 40 && dy > 1 && dy < 700) issues.push(`blocks ${i}/${j} stacked (dy ${Math.round(dy)})`);
      else if (gx < -5 && gz < -5 && dy <= 1) issues.push(`blocks ${i}/${j} intersect`);
    }
  }
  return issues;
}

const defs = [TUTORIAL, ...MAPS, ...SURF_MAPS, dailyDef()].filter(d => !only || d.id === only);
let bad = 0;
for (const def of defs) {
  const ov = overlaps(def);
  if (ov.length) { bad++; console.log(`${def.id.padEnd(18)} GEOMETRY ${ov.slice(0, 4).join('; ')}`); }
  const r = runMap(def);
  if (!r.ok) bad++;
  console.log(`${def.id.padEnd(18)} ${r.ok ? 'OK  ' : 'FAIL'} ${JSON.stringify(r)}`);
}
console.log(bad ? `\n${bad} course(s) not completed by the bot` : '\nall courses completed');
