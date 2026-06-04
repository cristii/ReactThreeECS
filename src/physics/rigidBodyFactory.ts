import type * as RAPIER from '@dimforge/rapier3d';
import { PhysicsBody, Transform } from '../ecs/components';
import type { Engine } from '../engine/engineTypes';

export const BodyType = { Fixed: 0, Dynamic: 1, Kinematic: 2 } as const;
export type BodyTypeName = 'fixed' | 'dynamic' | 'kinematic';

export function bodyTypeId(type: BodyTypeName): number {
  return type === 'dynamic' ? BodyType.Dynamic : type === 'kinematic' ? BodyType.Kinematic : BodyType.Fixed;
}

export function createRigidBody(engine: Engine, eid: number, type: BodyTypeName, lockRotations = false): RAPIER.RigidBody {
  const r = engine.rapier;
  const desc =
    type === 'dynamic'
      ? r.RigidBodyDesc.dynamic()
      : type === 'kinematic'
        ? r.RigidBodyDesc.kinematicPositionBased()
        : r.RigidBodyDesc.fixed();

  desc.setTranslation(Transform.positionX[eid], Transform.positionY[eid], Transform.positionZ[eid]);
  desc.setRotation({
    x: Transform.rotationX[eid],
    y: Transform.rotationY[eid],
    z: Transform.rotationZ[eid],
    w: Transform.rotationW[eid],
  });
  if (lockRotations) desc.lockRotations();
  const body = engine.physicsWorld.createRigidBody(desc);
  PhysicsBody.rigidBodyHandle[eid] = body.handle;
  PhysicsBody.bodyType[eid] = bodyTypeId(type);
  PhysicsBody.mass[eid] = type === 'dynamic' ? 1 : 0;
  PhysicsBody.gravityScale[eid] = 1;
  PhysicsBody.lockRotations[eid] = lockRotations ? 1 : 0;
  engine.entityToBody.set(eid, body.handle);
  return body;
}
