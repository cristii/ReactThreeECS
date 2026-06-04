import { PhysicsBody, PlayerController, Velocity } from '../../ecs/components';
import { playerQuery } from '../../ecs/queries';
import type { Engine } from '../../engine/engineTypes';
import { groundProbe } from '../../physics/probes';

export function characterMotorSystem(engine: Engine, dt: number): void {
  const eids = playerQuery(engine.ecs);
  for (let i = 0; i < eids.length; i += 1) {
    const eid = eids[i]!;
    const body = engine.physicsWorld.getRigidBody(PhysicsBody.rigidBodyHandle[eid]);
    if (!body) continue;
    const grounded = groundProbe(engine, eid);
    PlayerController.grounded[eid] = grounded ? 1 : 0;
    const control = grounded ? 1 : PlayerController.airControl[eid];
    let mx = PlayerController.moveX[eid];
    let mz = PlayerController.moveZ[eid];
    const len = Math.hypot(mx, mz);
    if (len > 1) {
      mx /= len;
      mz /= len;
    }
    const v = body.linvel();
    const targetX = mx * PlayerController.maxSpeed[eid];
    const targetZ = mz * PlayerController.maxSpeed[eid];
    const accel = PlayerController.acceleration[eid] * control * dt;
    const nextX = moveToward(v.x, targetX, accel);
    const nextZ = moveToward(v.z, targetZ, accel);
    body.setLinvel({ x: nextX, y: v.y, z: nextZ }, true);
    Velocity.linearX[eid] = nextX;
    Velocity.linearY[eid] = v.y;
    Velocity.linearZ[eid] = nextZ;
  }
}

function moveToward(current: number, target: number, maxDelta: number): number {
  const delta = target - current;
  if (Math.abs(delta) <= maxDelta) return target;
  return current + Math.sign(delta) * maxDelta;
}
