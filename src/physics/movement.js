// Source-engine style player movement (ground friction, acceleration,
// air-strafing with a 30u wishspeed cap, slide moves, step-ups, surf ramps).
// Units are Source "hammer units"; 1 tick = 1/100 s.

import { makeTrace } from './collision.js';

export const MOVE = {
  tickRate: 100,
  gravity: 800,
  accelerate: 6.5,
  airAccelerate: 220,
  airCap: 33,
  friction: 6.2,
  stopSpeed: 100,
  maxSpeed: 290,
  jumpImpulse: 318,
  boostLift: 1.15, // speed boosters also launch you in an arc (x jump impulse)
  fallGravity: 1.25, // descend faster than you rise: snappier, less floaty landings
  maxVelocity: 3500,
  stepSize: 18,
  minWalkNormal: 0.7,
  nonJumpVelocity: 140,
};

export const HULL_MINS = [-16, 0, -16];
export const HULL_MAXS = [16, 72, 16];
export const EYE_HEIGHT = 64;

const MAX_CLIP_PLANES = 5;

export class Player {
  constructor() {
    this.origin = [0, 0, 0];
    this.velocity = [0, 0, 0];
    this.onGround = false;
    this.groundBrush = null;
    this.groundNormal = [0, 1, 0];
    this.yaw = 0;   // radians, 0 = looking down -Z
    this.pitch = 0;
    this.jumpHeldLast = false;
    this.gravityScale = 1;
    this.surfing = false;
    this.events = []; // 'jump', 'land', 'step'
    this.lastLandSpeed = 0;
    this.airTicks = 0;
    this.groundTicks = 0;
  }

  reset(origin, yaw = 0) {
    this.origin = origin.slice();
    this.velocity = [0, 0, 0];
    this.onGround = false;
    this.groundBrush = null;
    this.yaw = yaw;
    this.pitch = 0;
    this.airTicks = 0;
    this.groundTicks = 0;
    this.surfing = false;
  }

  horizontalSpeed() {
    return Math.hypot(this.velocity[0], this.velocity[2]);
  }
}

const _tr = makeTrace();
const _tr2 = makeTrace();
const _end = [0, 0, 0];

function clipVelocity(inv, normal, out, overbounce) {
  const backoff = (inv[0] * normal[0] + inv[1] * normal[1] + inv[2] * normal[2]) * overbounce;
  out[0] = inv[0] - normal[0] * backoff;
  out[1] = inv[1] - normal[1] * backoff;
  out[2] = inv[2] - normal[2] * backoff;
  const adjust = out[0] * normal[0] + out[1] * normal[1] + out[2] * normal[2];
  if (adjust < 0) {
    out[0] -= normal[0] * adjust;
    out[1] -= normal[1] * adjust;
    out[2] -= normal[2] * adjust;
  }
}

export class Movement {
  constructor(world) {
    this.world = world;
    this.params = { ...MOVE };
  }

  traceHull(start, end, tr) {
    return this.world.trace(start, end, HULL_MINS, HULL_MAXS, tr);
  }

  // cmd: { forward: -1..1, side: -1..1, jump: bool, autoHop: bool }
  tick(p, cmd, dt) {
    const P = this.params;
    p.events.length = 0;
    if (p.ladderCooldown > 0) p.ladderCooldown--;
    if (cmd.ladder && !(p.ladderCooldown > 0)) { this.ladderMove(p, cmd, dt); return; }

    // Half gravity before the move (Source StartGravity)
    const g = P.gravity * p.gravityScale;
    const gNow = () => (p.velocity[1] < 0 ? g * P.fallGravity : g);
    if (!p.onGround) p.velocity[1] -= gNow() * 0.5 * dt;

    // Jump
    const jumpPressed = cmd.jump && (cmd.autoHop || !p.jumpHeldLast);
    if (jumpPressed && p.onGround) {
      // Hop-start: a jump taken below walking speed launches at walking speed in
      // the held direction (otherwise holding W+jump from a standstill would never
      // accelerate, since the ground is only touched for a single tick).
      const fx0 = -Math.sin(p.yaw), fz0 = -Math.cos(p.yaw), rx0 = Math.cos(p.yaw), rz0 = -Math.sin(p.yaw);
      let hx = fx0 * cmd.forward + rx0 * cmd.side, hz = fz0 * cmd.forward + rz0 * cmd.side;
      const hl = Math.hypot(hx, hz);
      const cur = Math.hypot(p.velocity[0], p.velocity[2]);
      const target = P.maxSpeed * 0.96;
      if (hl > 0.1 && cur < target) {
        hx /= hl; hz /= hl;
        p.velocity[0] += hx * (target - cur);
        p.velocity[2] += hz * (target - cur);
        const ns = Math.hypot(p.velocity[0], p.velocity[2]);
        if (ns > target) { p.velocity[0] *= target / ns; p.velocity[2] *= target / ns; }
      }
      p.velocity[1] = P.jumpImpulse;
      p.onGround = false;
      p.groundBrush = null;
      p.events.push('jump');
      // Source: jump happens before gravity; apply half-gravity now for symmetry
      p.velocity[1] -= g * 0.5 * dt;
    }
    p.jumpHeldLast = cmd.jump;

    // 20 ms landing grace: a slightly late hop keeps its speed (stopping is unaffected)
    if (p.onGround && p.groundTicks >= 3) this.friction(p, dt);

    this.checkVelocity(p);

    // Wish direction from yaw only
    const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw);
    // forward = (-sin(yaw), 0, -cos(yaw)), right = (cos(yaw), 0, -sin(yaw))
    const fx = -sy, fz = -cy;
    const rx = cy, rz = -sy;
    let fmove = cmd.forward * P.maxSpeed;
    let smove = cmd.side * P.maxSpeed;
    let wx = fx * fmove + rx * smove;
    let wz = fz * fmove + rz * smove;
    let wishspeed = Math.hypot(wx, wz);
    let wdx = 0, wdz = 0;
    if (wishspeed > 1e-4) { wdx = wx / wishspeed; wdz = wz / wishspeed; }
    if (wishspeed > P.maxSpeed) wishspeed = P.maxSpeed;

    if (p.onGround) {
      this.walkMove(p, wdx, wdz, wishspeed, dt);
    } else {
      this.airMove(p, wdx, wdz, wishspeed, dt);
    }

    const wasOnGround = p.onGround;
    this.categorizePosition(p);
    if (!wasOnGround && p.onGround) {
      p.lastLandSpeed = -p.velocity[1];
      p.events.push('land');
    }

    // Finish gravity
    if (!p.onGround) {
      p.velocity[1] -= gNow() * 0.5 * dt;
    } else {
      p.velocity[1] = 0;
    }
    this.checkVelocity(p);

    if (p.onGround) { p.groundTicks++; p.airTicks = 0; } else { p.airTicks++; p.groundTicks = 0; }
  }

  // Ladder movement: W + look up climbs, W + look down descends, jump pushes off.
  ladderMove(p, cmd, dt) {
    const L = cmd.ladder, n = L.normal;
    const jumpNew = cmd.jump && !p.jumpHeldLast;
    p.jumpHeldLast = cmd.jump;
    p.onLadder = true;
    if (jumpNew) {
      p.velocity[0] = n[0] * 270; p.velocity[1] = 160; p.velocity[2] = n[2] * 270;
      p.ladderCooldown = 30;
      p.onGround = false;
      p.onLadder = false;
      p.events.push('jump');
      this.tryPlayerMove(p, dt);
      return;
    }
    let vy = 0;
    if (cmd.forward !== 0) vy = cmd.forward * 210 * (p.pitch < -0.4 ? -1 : 1);
    const rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    let vx = rx * cmd.side * 130, vz = rz * cmd.side * 130;
    const dn = vx * n[0] + vz * n[2];
    vx -= n[0] * dn; vz -= n[2] * dn;
    vx -= n[0] * 30; vz -= n[2] * 30; // hug the ladder
    if (vy > 0 && p.origin[1] > L.top - 40) { vx -= n[0] * 220; vz -= n[2] * 220; vy = Math.max(vy, 160); }
    p.velocity[0] = vx; p.velocity[1] = vy; p.velocity[2] = vz;
    this.tryPlayerMove(p, dt);
    this.categorizePosition(p);
    if (p.onGround && vy <= 0) p.velocity[1] = 0;
  }

  checkVelocity(p) {
    const m = this.params.maxVelocity;
    for (let i = 0; i < 3; i++) {
      if (p.velocity[i] > m) p.velocity[i] = m;
      else if (p.velocity[i] < -m) p.velocity[i] = -m;
    }
  }

  friction(p, dt) {
    const P = this.params;
    const v = p.velocity;
    const speed = Math.hypot(v[0], v[1], v[2]);
    if (speed < 0.1) return;
    let fric = P.friction;
    if (p.groundBrush && p.groundBrush.kind === 'ice') fric *= 0.08;
    const control = speed < P.stopSpeed ? P.stopSpeed : speed;
    const drop = control * fric * dt;
    let newspeed = speed - drop;
    if (newspeed < 0) newspeed = 0;
    newspeed /= speed;
    v[0] *= newspeed; v[1] *= newspeed; v[2] *= newspeed;
  }

  accelerate(p, wdx, wdz, wishspeed, accel, dt) {
    const v = p.velocity;
    const current = v[0] * wdx + v[2] * wdz;
    const add = wishspeed - current;
    if (add <= 0) return;
    let accelspeed = accel * dt * wishspeed;
    if (accelspeed > add) accelspeed = add;
    v[0] += accelspeed * wdx;
    v[2] += accelspeed * wdz;
  }

  airAccelerate(p, wdx, wdz, wishspeed, accel, dt) {
    const v = p.velocity;
    let wishspd = wishspeed;
    if (wishspd > this.params.airCap) wishspd = this.params.airCap;
    const current = v[0] * wdx + v[2] * wdz;
    const add = wishspd - current;
    if (add <= 0) return;
    let accelspeed = accel * wishspeed * dt;
    if (accelspeed > add) accelspeed = add;
    v[0] += accelspeed * wdx;
    v[2] += accelspeed * wdz;
  }

  walkMove(p, wdx, wdz, wishspeed, dt) {
    const v = p.velocity;
    v[1] = 0;
    let accel = this.params.accelerate;
    if (p.groundBrush && p.groundBrush.kind === 'ice') accel *= 0.15;
    this.accelerate(p, wdx, wdz, wishspeed, accel, dt);
    v[1] = 0;
    const spd = Math.hypot(v[0], v[2]);
    if (spd < 1) { v[0] = 0; v[2] = 0; return; }

    // First try moving straight to destination
    _end[0] = p.origin[0] + v[0] * dt;
    _end[1] = p.origin[1];
    _end[2] = p.origin[2] + v[2] * dt;
    const tr = this.traceHull(p.origin, _end, _tr);
    if (tr.fraction === 1) {
      p.origin[0] = tr.endpos[0]; p.origin[1] = tr.endpos[1]; p.origin[2] = tr.endpos[2];
      this.stayOnGround(p);
      return;
    }
    this.stepMove(p, dt);
    this.stayOnGround(p);
  }

  airMove(p, wdx, wdz, wishspeed, dt) {
    this.airAccelerate(p, wdx, wdz, wishspeed, this.params.airAccelerate, dt);
    this.tryPlayerMove(p, dt);
  }

  stepMove(p, dt) {
    const P = this.params;
    const pos = p.origin.slice();
    const vel = p.velocity.slice();

    // Slide move without stepping
    this.tryPlayerMove(p, dt);
    const downPos = p.origin.slice();
    const downVel = p.velocity.slice();

    // Reset, step up
    p.origin[0] = pos[0]; p.origin[1] = pos[1]; p.origin[2] = pos[2];
    p.velocity[0] = vel[0]; p.velocity[1] = vel[1]; p.velocity[2] = vel[2];
    _end[0] = p.origin[0]; _end[1] = p.origin[1] + P.stepSize; _end[2] = p.origin[2];
    let tr = this.traceHull(p.origin, _end, _tr);
    if (!tr.startsolid && !tr.allsolid) {
      p.origin[0] = tr.endpos[0]; p.origin[1] = tr.endpos[1]; p.origin[2] = tr.endpos[2];
    }
    this.tryPlayerMove(p, dt);

    // Step down
    _end[0] = p.origin[0]; _end[1] = p.origin[1] - P.stepSize; _end[2] = p.origin[2];
    tr = this.traceHull(p.origin, _end, _tr);
    if (tr.fraction < 1 && tr.normal[1] < P.minWalkNormal) {
      p.origin[0] = downPos[0]; p.origin[1] = downPos[1]; p.origin[2] = downPos[2];
      p.velocity[0] = downVel[0]; p.velocity[1] = downVel[1]; p.velocity[2] = downVel[2];
      return;
    }
    if (!tr.startsolid && !tr.allsolid) {
      p.origin[0] = tr.endpos[0]; p.origin[1] = tr.endpos[1]; p.origin[2] = tr.endpos[2];
    }
    const upPos = p.origin;
    const downDist = (downPos[0] - pos[0]) ** 2 + (downPos[2] - pos[2]) ** 2;
    const upDist = (upPos[0] - pos[0]) ** 2 + (upPos[2] - pos[2]) ** 2;
    if (downDist > upDist) {
      p.origin[0] = downPos[0]; p.origin[1] = downPos[1]; p.origin[2] = downPos[2];
      p.velocity[0] = downVel[0]; p.velocity[1] = downVel[1]; p.velocity[2] = downVel[2];
    } else {
      p.velocity[1] = downVel[1];
      if (upPos[1] - pos[1] > 1) p.events.push('step');
    }
  }

  stayOnGround(p) {
    const P = this.params;
    const start = [p.origin[0], p.origin[1] + 2, p.origin[2]];
    const end = [p.origin[0], p.origin[1] - P.stepSize, p.origin[2]];
    let tr = this.traceHull(p.origin, start, _tr2);
    start[0] = tr.endpos[0]; start[1] = tr.endpos[1]; start[2] = tr.endpos[2];
    tr = this.traceHull(start, end, _tr2);
    if (tr.fraction > 0 && tr.fraction < 1 && !tr.startsolid && tr.normal[1] >= P.minWalkNormal) {
      const dy = Math.abs(p.origin[1] - tr.endpos[1]);
      if (dy > 0.5) {
        p.origin[0] = tr.endpos[0]; p.origin[1] = tr.endpos[1]; p.origin[2] = tr.endpos[2];
      }
    }
  }

  tryPlayerMove(p, dt) {
    const v = p.velocity;
    const original = v.slice();
    const primal = v.slice();
    const planes = [];
    const newVel = [0, 0, 0];
    let timeLeft = dt;
    let allFraction = 0;
    let blocked = 0;
    p.surfing = false;

    for (let bump = 0; bump < 4; bump++) {
      if (v[0] === 0 && v[1] === 0 && v[2] === 0) break;
      _end[0] = p.origin[0] + v[0] * timeLeft;
      _end[1] = p.origin[1] + v[1] * timeLeft;
      _end[2] = p.origin[2] + v[2] * timeLeft;
      const tr = this.traceHull(p.origin, _end, _tr);
      allFraction += tr.fraction;
      if (tr.allsolid) {
        v[0] = v[1] = v[2] = 0;
        return 4;
      }
      if (tr.fraction > 0) {
        p.origin[0] = tr.endpos[0]; p.origin[1] = tr.endpos[1]; p.origin[2] = tr.endpos[2];
        original[0] = v[0]; original[1] = v[1]; original[2] = v[2];
        planes.length = 0;
      }
      if (tr.fraction === 1) break;

      const n = tr.normal;
      if (n[1] > 0.7) blocked |= 1;
      if (n[1] === 0) blocked |= 2;
      if (n[1] > 0.05 && n[1] < this.params.minWalkNormal) { p.surfing = true; p.surfNormal = [n[0], n[1], n[2]]; p.surfBrush = tr.brush; }
      if (tr.brush && tr.brush.kind === 'bouncy' && n[1] > 0.7 && v[1] < -200) {
        // bounce pad handled by game layer through events
        p.events.push('bounce');
      }

      timeLeft -= timeLeft * tr.fraction;
      if (planes.length >= MAX_CLIP_PLANES) { v[0] = v[1] = v[2] = 0; break; }
      // Same plane hit twice (epsilon issue on non-axial planes): nudge out
      // along the normal instead of treating it as a crease (prevents rampbugs).
      let same = false;
      for (let k = 0; k < planes.length; k++) {
        if (n[0] * planes[k][0] + n[1] * planes[k][1] + n[2] * planes[k][2] > 0.99) { same = true; break; }
      }
      if (same) {
        v[0] += n[0]; v[1] += n[1]; v[2] += n[2];
        continue;
      }
      planes.push([n[0], n[1], n[2]]);

      if (planes.length === 1 && !p.onGround) {
        clipVelocity(original, planes[0], newVel, 1);
        v[0] = original[0] = newVel[0];
        v[1] = original[1] = newVel[1];
        v[2] = original[2] = newVel[2];
      } else {
        let i;
        for (i = 0; i < planes.length; i++) {
          clipVelocity(original, planes[i], v, 1);
          let j;
          for (j = 0; j < planes.length; j++) {
            if (j !== i) {
              if (v[0] * planes[j][0] + v[1] * planes[j][1] + v[2] * planes[j][2] < -1e-4) break;
            }
          }
          if (j === planes.length) break;
        }
        if (i === planes.length) {
          if (planes.length !== 2) { v[0] = v[1] = v[2] = 0; break; }
          const a = planes[0], b = planes[1];
          let dx = a[1] * b[2] - a[2] * b[1], dy = a[2] * b[0] - a[0] * b[2], dz = a[0] * b[1] - a[1] * b[0];
          const l = Math.hypot(dx, dy, dz) || 1;
          dx /= l; dy /= l; dz /= l;
          const d = dx * v[0] + dy * v[1] + dz * v[2];
          v[0] = dx * d; v[1] = dy * d; v[2] = dz * d;
        }
        const d = v[0] * primal[0] + v[1] * primal[1] + v[2] * primal[2];
        if (d <= 0) { v[0] = v[1] = v[2] = 0; break; }
      }
    }
    if (allFraction === 0) { v[0] = v[1] = v[2] = 0; }
    return blocked;
  }

  categorizePosition(p) {
    const P = this.params;
    _end[0] = p.origin[0]; _end[1] = p.origin[1] - 2; _end[2] = p.origin[2];
    if (p.velocity[1] > P.nonJumpVelocity) {
      p.onGround = false;
      p.groundBrush = null;
      return;
    }
    const tr = this.traceHull(p.origin, _end, _tr);
    if (tr.fraction === 1 || tr.normal[1] < P.minWalkNormal) {
      p.onGround = false;
      p.groundBrush = null;
      if (tr.fraction < 1 && tr.normal[1] > 0.05) { p.surfing = true; p.surfNormal = [tr.normal[0], tr.normal[1], tr.normal[2]]; p.surfBrush = tr.brush; }
    } else {
      p.onGround = true;
      p.groundBrush = tr.brush;
      p.groundNormal[0] = tr.normal[0]; p.groundNormal[1] = tr.normal[1]; p.groundNormal[2] = tr.normal[2];
      if (!tr.startsolid && tr.fraction > 0) {
        p.origin[0] = tr.endpos[0]; p.origin[1] = tr.endpos[1]; p.origin[2] = tr.endpos[2];
      }
    }
  }
}

// Air time of a launch with vertical speed v (rise at g, fall at g * fallGravity).
export function airTime(v, gravityScale = 1) {
  const g = MOVE.gravity * gravityScale;
  return (v / g) * (1 + 1 / Math.sqrt(MOVE.fallGravity));
}

// Surf assist: lean into the ramp face by strafing perpendicular to the flight
// (the way surfers gain speed), only while sinking faster than the ridge
// descends, so the rider holds a steady line and keeps accelerating.
// Returns { forward, side } in the player's yaw frame, or null when not surfing.
export function surfAssist(p) {
  if (p.onGround || !p.surfing || !p.surfNormal || p.surfNormal[1] >= MOVE.minWalkNormal) return null;
  const n = p.surfNormal, v = p.velocity;
  const hs = Math.hypot(v[0], v[2]) || 1, ux = v[0] / hs, uz = v[2] / hs;
  let wx = -n[0], wz = -n[2];
  const d = wx * ux + wz * uz;
  wx -= d * ux; wz -= d * uz;
  const wl = Math.hypot(wx, wz);
  if (wl < 1e-4) return null;
  wx /= wl; wz /= wl;
  const b = p.surfBrush;
  const slope = (b && b.rampSlope != null) ? b.rampSlope : 0.13;
  let k = Math.max(0, Math.min(1, (-slope * hs - v[1]) / 40));
  if (b && b.rideDist && b.ridge) {
    // hold the rider line: push harder when drifting down the face, ease off near the ridge
    const [A, B] = b.ridge, ax = B[0] - A[0], az = B[2] - A[2], al = Math.hypot(ax, az) || 1;
    const dist = Math.abs(((p.origin[0] - A[0]) * az - (p.origin[2] - A[2]) * ax) / al);
    k = Math.max(0, Math.min(1, 0.5 + (dist - b.rideDist) / 70 + (-slope * hs - v[1]) / 90));
  }
  const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw);
  return { forward: (wx * -sy + wz * -cy) * k, side: (wx * cy + wz * -sy) * k };
}

// Aimed launch (rings, surf end gates): a ballistic arc from where the player
// is to `target`, peaking at `apexY`. Rise at g, fall at g * fallGravity.
export function aimLaunch(p, target, apexY) {
  const g = MOVE.gravity * (p.gravityScale || 1), gf = g * MOVE.fallGravity;
  const o = p.origin;
  const apex = Math.max(apexY, o[1] + 60, target[1] + 60);
  const vy = Math.sqrt(2 * g * (apex - o[1]));
  const T = vy / g + Math.sqrt(2 * (apex - target[1]) / gf);
  p.velocity[0] = (target[0] - o[0]) / T;
  p.velocity[1] = vy;
  p.velocity[2] = (target[2] - o[2]) / T;
  p.onGround = false;
  p.groundBrush = null;
  return T;
}

// Surf gate launch that KEEPS your speed: fly along the runway A->B, landing
// about 1.5 s ahead (within the runway), arc solved for that flight time.
export function launchAlong(p, A, B, keep = 1.05) {
  const g = MOVE.gravity * (p.gravityScale || 1), gf = g * MOVE.fallGravity, o = p.origin;
  const hs = Math.hypot(p.velocity[0], p.velocity[2]);
  const ax = B[0] - A[0], az = B[2] - A[2], L = Math.hypot(ax, az) || 1, ux = ax / L, uz = az / L;
  const s0 = (o[0] - A[0]) * ux + (o[2] - A[2]) * uz;
  const s = Math.min(L - 220, Math.max(260, s0 + Math.max(hs, 500) * 1.5));
  const T0 = [A[0] + ux * s, A[1], A[2] + uz * s];
  const dx = T0[0] - o[0], dz = T0[2] - o[2], dist = Math.hypot(dx, dz) || 1;
  const vh = Math.max(hs * keep, 320);
  const T = dist / vh, dy = T0[1] - o[1];
  const yAt = (vy) => {
    if (vy <= 0) return vy * T - gf * T * T / 2;
    const ta = vy / g;
    return T <= ta ? vy * T - g * T * T / 2 : vy * vy / (2 * g) - gf * (T - ta) ** 2 / 2;
  };
  let lo = -3000, hi = 5000;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (yAt(m) < dy) lo = m; else hi = m; }
  p.velocity[0] = dx / dist * vh; p.velocity[1] = (lo + hi) / 2; p.velocity[2] = dz / dist * vh;
  p.onGround = false; p.groundBrush = null;
  return T;
}
