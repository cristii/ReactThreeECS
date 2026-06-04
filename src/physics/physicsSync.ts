import { hasComponent } from 'bitecs';
import { PhysicsBody, PreviousTransform, Transform, Velocity } from '../ecs/components';
import { physicsQuery } from '../ecs/queries';
import type { Engine } from '../engine/engineTypes';
import { BodyType } from './rigidBodyFactory';

export function savePreviousTransformSystem(engine: Engine): void {
  const eids = physicsQuery(engine.ecs);
  for (let i = 0; i < eids.length; i += 1) {
    const eid = eids[i]!;
    if (!hasComponent(engine.ecs, eid, PreviousTransform)) continue;
    PreviousTransform.positionX[eid] = Transform.positionX[eid];
    PreviousTransform.positionY[eid] = Transform.positionY[eid];
    PreviousTransform.positionZ[eid] = Transform.positionZ[eid];
    PreviousTransform.rotationX[eid] = Transform.rotationX[eid];
    PreviousTransform.rotationY[eid] = Transform.rotationY[eid];
    PreviousTransform.rotationZ[eid] = Transform.rotationZ[eid];
    PreviousTransform.rotationW[eid] = Transform.rotationW[eid];
  }
}

export function syncKinematicToRapierSystem(engine: Engine): void {
  const eids = physicsQuery(engine.ecs);
  for (let i = 0; i < eids.length; i += 1) {
    const eid = eids[i]!;
    if (PhysicsBody.bodyType[eid] !== BodyType.Kinematic) continue;
    const body = engine.physicsWorld.getRigidBody(PhysicsBody.rigidBodyHandle[eid]);
    body?.setNextKinematicTranslation({ x: Transform.positionX[eid], y: Transform.positionY[eid], z: Transform.positionZ[eid] });
  }
}

export function syncRapierToEcsSystem(engine: Engine): void {
  const eids = physicsQuery(engine.ecs);
  for (let i = 0; i < eids.length; i += 1) {
    const eid = eids[i]!;
    const body = engine.physicsWorld.getRigidBody(PhysicsBody.rigidBodyHandle[eid]);
    if (!body) continue;
    const t = body.translation();
    const r = body.rotation();
    Transform.positionX[eid] = t.x;
    Transform.positionY[eid] = t.y;
    Transform.positionZ[eid] = t.z;
    Transform.rotationX[eid] = r.x;
    Transform.rotationY[eid] = r.y;
    Transform.rotationZ[eid] = r.z;
    Transform.rotationW[eid] = r.w;
    const v = body.linvel();
    Velocity.linearX[eid] = v.x;
    Velocity.linearY[eid] = v.y;
    Velocity.linearZ[eid] = v.z;
    const av = body.angvel();
    Velocity.angularX[eid] = av.x;
    Velocity.angularY[eid] = av.y;
    Velocity.angularZ[eid] = av.z;
  }
}

export function physicsStepSystem(engine: Engine): void {
  engine.physicsWorld.step();
}
