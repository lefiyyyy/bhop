// Surf autopilot: rides every surf map with the real movement code.
import { CollisionWorld, boxBrush, rampBrushFromPoints } from '../src/physics/collision.js';
import { Movement, Player } from '../src/physics/movement.js';
import { SURF_MAPS, buildCourse } from '../src/world/maps.js';

const DT = 0.01;
const yawOf = (dx, dz) => Math.atan2(-dx, -dz);
const angNorm = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
function inZone(o, z) { return o[0] + 16 > z.min[0] && o[0] - 16 < z.max[0] && o[2] + 16 > z.min[2] && o[2] - 16 < z.max[2] && o[1] + 72 > z.min[1] - 2 && o[1] < z.max[1]; }

let bad = 0;
for (const def of SURF_MAPS) {
  const d = buildCourse(def);
  const w = new CollisionWorld();
  for (const b of d.blocks) w.add(boxBrush(b.min, b.max));
  for (const r of d.ramps) w.add(rampBrushFromPoints(r.pts));
  const mv = new Movement(w);
  const p = new Player();
  p.reset(d.spawn.pos, d.spawn.yaw);
  let cp = 0, spawn = d.spawn, fails = 0, ok = false, maxSp = 0, t = 0, target = 1;
  for (t = 0; t < 300 * 100; t++) {
    const tg = d.path[Math.min(target, d.path.length - 1)];
    // advance target once we pass it along the course heading
    const hx = -Math.sin(spawn.yaw), hz = -Math.cos(spawn.yaw);
    if ((p.origin[0] - tg[0]) * hx + (p.origin[2] - tg[2]) * hz > 0 && target < d.path.length - 1) target++;
    let forward = 0, side = 0;
    const sp = p.horizontalSpeed();
    maxSp = Math.max(maxSp, sp);
    if (p.onGround) { p.yaw = yawOf(tg[0] - p.origin[0], tg[2] - p.origin[2]); forward = 1; }
    else if (p.surfing && p.surfNormal) {
      // ride the ramp: look along the course, strafe into the ramp face
      p.yaw = spawn.yaw;
      const rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
      const into = -(p.surfNormal[0] * rx + p.surfNormal[2] * rz);
      side = into > 0 ? 1 : -1;
    } else {
      // airborne: steer toward the next ramp line
      const want = yawOf(tg[0] - p.origin[0], tg[2] - p.origin[2]);
      const vy = yawOf(p.velocity[0], p.velocity[2]);
      const diff = angNorm(want - vy);
      if (sp < 50) { p.yaw = want; forward = 1; }
      else if (Math.abs(diff) > 0.02) { p.yaw = vy; side = diff > 0 ? -1 : 1; }
    }
    mv.tick(p, { forward, side, jump: false, autoHop: false }, DT);
    const o = p.origin;
    for (const b of d.boosters) {
      if (o[0] > b.min[0] - 16 && o[0] < b.max[0] + 16 && o[2] > b.min[2] - 16 && o[2] < b.max[2] + 16 && o[1] >= b.min[1] - 2 && o[1] < b.max[1]) {
        const along = p.velocity[0] * b.dir[0] + p.velocity[2] * b.dir[2];
        if (along < b.power - 5) { p.velocity[0] += b.dir[0] * (b.power - along); p.velocity[2] += b.dir[2] * (b.power - along); }
      }
    }
    for (const c of d.checkpoints) if (c.index > cp && inZone(o, c)) { cp = c.index; spawn = { pos: c.spawn, yaw: c.yaw }; }
    if (d.zones.end && inZone(o, d.zones.end)) { ok = true; break; }
    const sec = d.checkpoints[cp].section;
    const killY = Math.max(d.failY + 8, d.killBelow[sec] ?? -Infinity);
    if (o[1] < killY) {
      fails++;
      p.reset(spawn.pos, spawn.yaw);
      target = d.path.findIndex(pt => (pt[0] - spawn.pos[0]) * -Math.sin(spawn.yaw) + (pt[2] - spawn.pos[2]) * -Math.cos(spawn.yaw) > 0);
      if (target < 0) target = d.path.length - 1;
      if (fails > 40) break;
    }
  }
  if (!ok) bad++;
  console.log(`${def.id} ${ok ? 'OK  ' : 'FAIL'} time ${(t / 100).toFixed(1)}s fails ${fails} cp ${cp}/${d.checkpoints.length - 1} maxSpeed ${Math.round(maxSp)} gold ${(d.medals.gold / 1000).toFixed(1)}s`);
}
console.log(bad ? `${bad} surf map(s) not completed` : 'all surf maps completed');
