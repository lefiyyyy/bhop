// Headless sanity tests for the movement code: node tests/physics.test.mjs
import { CollisionWorld, boxBrush, prismBrush, brushPolygons } from '../src/physics/collision.js';
import { Movement, Player, MOVE } from '../src/physics/movement.js';

let failures = 0;
function check(name, cond, info = '') {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name} ${info}`);
  if (!cond) failures++;
}

const DT = 1 / 100;

// 1. Standing on a floor
{
  const w = new CollisionWorld();
  w.add(boxBrush([-2000, -64, -2000], [2000, 0, 2000]));
  const m = new Movement(w);
  const p = new Player();
  p.reset([0, 40, 0]);
  for (let i = 0; i < 200; i++) m.tick(p, { forward: 0, side: 0, jump: false }, DT);
  check('falls onto floor', p.onGround && Math.abs(p.origin[1]) < 0.1, `y=${p.origin[1].toFixed(3)}`);

  for (let i = 0; i < 100; i++) m.tick(p, { forward: 1, side: 0, jump: false }, DT);
  const s = p.horizontalSpeed();
  check('ground speed reaches maxSpeed', s > MOVE.maxSpeed - 5 && s <= MOVE.maxSpeed + 0.01, `speed=${s.toFixed(2)}`);

  // jump height
  let maxY = 0, airT = 0;
  m.tick(p, { forward: 0, side: 0, jump: true }, DT);
  while (!p.onGround && airT < 300) {
    m.tick(p, { forward: 0, side: 0, jump: false }, DT);
    maxY = Math.max(maxY, p.origin[1]);
    airT++;
  }
  const apex = MOVE.jumpImpulse ** 2 / (2 * MOVE.gravity);
  check('jump height matches impulse', Math.abs(maxY - apex) < 3, `h=${maxY.toFixed(2)} expected ${apex.toFixed(1)} air ticks=${airT}`);
}

// 2. Bhop + strafe gains speed
{
  const w = new CollisionWorld();
  w.add(boxBrush([-200000, -64, -200000], [200000, 0, 200000]));
  const m = new Movement(w);
  const p = new Player();
  p.reset([0, 1, 0]);
  for (let i = 0; i < 100; i++) m.tick(p, { forward: 1, side: 0, jump: false }, DT);
  let dir = 1, ticks = 0;
  for (let t = 0; t < 1000; t++) {
    if (!p.onGround) {
      // optimal-ish strafe: wish dir perpendicular to velocity, alternate per jump
      const vx = p.velocity[0], vz = p.velocity[2];
      const velYaw = Math.atan2(-vx, -vz); // yaw where forward == velocity
      // with side=dir, wishdir = right*dir. right=(cos y,0,-sin y); want right*dir ⟂ v and turning toward dir
      p.yaw = velYaw + dir * 0.02; // view slightly behind velocity => wishdir ~perpendicular
      m.tick(p, { forward: 0, side: dir, jump: true, autoHop: true }, DT);
    } else {
      dir = -dir;
      m.tick(p, { forward: 0, side: dir, jump: true, autoHop: true }, DT);
    }
    ticks++;
  }
  const s = p.horizontalSpeed();
  check('bhop strafing gains speed', s > 600, `speed after 10s=${s.toFixed(1)}`);
}

// 3. Wall collision: running into wall stops
{
  const w = new CollisionWorld();
  w.add(boxBrush([-2000, -64, -2000], [2000, 0, 2000]));
  w.add(boxBrush([-500, 0, -300], [500, 200, -280]));
  const m = new Movement(w);
  const p = new Player();
  p.reset([0, 1, 0]);
  for (let i = 0; i < 300; i++) m.tick(p, { forward: 1, side: 0, jump: false }, DT);
  check('blocked by wall', p.origin[2] > -280 + 15 && p.origin[2] < -280 + 17.5, `z=${p.origin[2].toFixed(3)}`);
}

// 4. Step up 16 unit stair
{
  const w = new CollisionWorld();
  w.add(boxBrush([-2000, -64, -2000], [2000, 0, 2000]));
  w.add(boxBrush([-500, 0, -1000], [500, 16, -200]));
  const m = new Movement(w);
  const p = new Player();
  p.reset([0, 1, 0]);
  for (let i = 0; i < 200; i++) m.tick(p, { forward: 1, side: 0, jump: false }, DT);
  check('steps up 16u', p.origin[1] > 15.9 && p.origin[2] < -300, `y=${p.origin[1].toFixed(2)} z=${p.origin[2].toFixed(1)}`);
}

// 5. Surf ramp: player keeps speed sliding along ramp
{
  const w = new CollisionWorld();
  // ramp running along -Z, cross-section triangle in XY plane: base 512 wide, peak 400 high
  const ramp = prismBrush([[-300, 0], [300, 0], [0, 420]], 'x', 0, 0); // dummy
  const r = prismBrush([[0, 0], [600, 0], [300, 400]], 'z', -6000, 0);
  w.add(r);
  const polys = brushPolygons(r);
  check('ramp has 5 faces', polys.length === 5, `faces=${polys.length}`);
  const m = new Movement(w);
  const p = new Player();
  // place player on left slope, moving -Z at 800
  p.reset([60, 250, -100]);
  p.velocity = [0, 0, -800];
  p.yaw = 0;
  let minY = Infinity;
  for (let i = 0; i < 300; i++) {
    m.tick(p, { forward: 0, side: 1, jump: false }, DT); // strafe into ramp (right = +x)
    minY = Math.min(minY, p.origin[1]);
  }
  const s = p.horizontalSpeed();
  check('surf keeps speed', s > 700, `speed=${s.toFixed(1)} z=${p.origin[2].toFixed(0)} y=${p.origin[1].toFixed(1)} onGround=${p.onGround}`);
  check('surf not grounded', !p.onGround);
  void ramp;
}

// 6. Walk up a walkable slope (normal.y > 0.7)
{
  const w = new CollisionWorld();
  w.add(boxBrush([-2000, -64, -2000], [2000, 0, 2000]));
  // slope rising toward -Z: profile in ZY via axis 'x' poly coords (z, y)
  w.add(prismBrush([[-200, 0], [-600, 0], [-600, 200]], 'x', -300, 300));
  const m = new Movement(w);
  const p = new Player();
  p.reset([0, 1, 0]);
  for (let i = 0; i < 250; i++) m.tick(p, { forward: 1, side: 0, jump: false }, DT);
  check('walks up slope', p.origin[1] > 100, `y=${p.origin[1].toFixed(1)} z=${p.origin[2].toFixed(1)}`);
}

if (failures) {
  console.log(`\n${failures} test(s) failed`);
  process.exit(1);
} else {
  console.log('\nall physics tests passed');
}
