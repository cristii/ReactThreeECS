import type * as RAPIER from '@dimforge/rapier3d';
import { Collider } from '../ecs/components';
import type { Engine } from '../engine/engineTypes';
import { allCollisionLayers, collisionGroup, CollisionLayer } from './collisionGroups';

export const ShapeType = { Cuboid: 0, Ball: 1, Capsule: 2 } as const;
export type ShapeTypeName = 'cuboid' | 'ball' | 'capsule';

export interface ColliderSpec {
  shape: ShapeTypeName;
  size?: readonly [number, number, number];
  radius?: number;
  halfHeight?: number;
  sensor?: boolean;
  materialId?: number;
  membership?: number;
  targetMask?: number;
}

export function createCollider(engine: Engine, eid: number, body: RAPIER.RigidBody, spec: ColliderSpec): RAPIER.Collider {
  const r = engine.rapier;
  let desc: RAPIER.ColliderDesc;
  if (spec.shape === 'ball') {
    desc = r.ColliderDesc.ball(spec.radius ?? 0.5);
    Collider.shapeType[eid] = ShapeType.Ball;
  } else if (spec.shape === 'capsule') {
    desc = r.ColliderDesc.capsule(spec.halfHeight ?? 0.5, spec.radius ?? 0.35);
    Collider.shapeType[eid] = ShapeType.Capsule;
  } else {
    const size = spec.size ?? [1, 1, 1];
    desc = r.ColliderDesc.cuboid(size[0] * 0.5, size[1] * 0.5, size[2] * 0.5);
    Collider.shapeType[eid] = ShapeType.Cuboid;
  }

  if (spec.sensor) desc.setSensor(true);
  desc.setActiveEvents(r.ActiveEvents.COLLISION_EVENTS | r.ActiveEvents.CONTACT_FORCE_EVENTS);
  desc.setCollisionGroups(collisionGroup(spec.membership ?? CollisionLayer.DynamicObject, spec.targetMask ?? allCollisionLayers));
  const collider = engine.physicsWorld.createCollider(desc, body);
  Collider.colliderHandle[eid] = collider.handle;
  Collider.materialId[eid] = spec.materialId ?? 0;
  Collider.collisionGroup[eid] = collisionGroup(spec.membership ?? CollisionLayer.DynamicObject, spec.targetMask ?? allCollisionLayers);
  Collider.sensor[eid] = spec.sensor ? 1 : 0;
  engine.colliderToEntity.set(collider.handle, eid);
  return collider;
}
