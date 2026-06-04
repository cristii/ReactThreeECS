import { addComponent } from 'bitecs';
import type { Engine } from '../engine/engineTypes';
import {
  CameraTarget,
  Collider,
  InputBuffer,
  PhysicsBody,
  PlayerController,
  PreviousTransform,
  RenderLink,
  Transform,
  Velocity,
} from './components';
import { createEntity } from './world';
import { writeTransform } from '../math/transform';
import { createRigidBody, type BodyTypeName } from '../physics/rigidBodyFactory';
import { createCollider, type ShapeTypeName } from '../physics/colliderFactory';
import { CollisionLayer, allCollisionLayers } from '../physics/collisionGroups';
import { allocateInstance } from '../rendering/instancing';
import { MeshId } from '../rendering/meshRegistry';
import { MaterialId } from '../rendering/materialRegistry';
import type { LevelEntityData } from '../levels/levelSchema';

export function createLevelEntity(engine: Engine, entity: LevelEntityData): number {
  const eid = createEntity(engine.ecs);
  engine.entityIds.add(eid);
  const c = entity.components;
  addComponent(engine.ecs, eid, Transform);
  addComponent(engine.ecs, eid, PreviousTransform);
  addComponent(engine.ecs, eid, Velocity);
  writeTransform(eid, c.transform.position, c.transform.rotation ?? [0, 0, 0, 1], c.transform.scale ?? [1, 1, 1]);

  if (c.physics) {
    addComponent(engine.ecs, eid, PhysicsBody);
    const body = createRigidBody(engine, eid, c.physics.bodyType as BodyTypeName, c.physics.lockRotations);
    if (c.collider) {
      addComponent(engine.ecs, eid, Collider);
      const layer = c.collider.layer ? CollisionLayer[c.collider.layer] : defaultLayer(c.physics.bodyType, c.collider.sensor);
      createCollider(engine, eid, body, {
        shape: c.collider.shape as ShapeTypeName,
        size: c.collider.size,
        radius: c.collider.radius,
        halfHeight: c.collider.halfHeight,
        sensor: c.collider.sensor,
        materialId: c.collider.materialId,
        membership: layer,
        targetMask: allCollisionLayers,
      });
    }
  }

  if (c.render) {
    addComponent(engine.ecs, eid, RenderLink);
    const meshId = meshNameToId(c.render.mesh);
    RenderLink.meshId[eid] = meshId;
    RenderLink.materialId[eid] = c.render.materialId ?? MaterialId.Crate;
    RenderLink.instanceId[eid] = allocateInstance(engine, meshId);
    RenderLink.visible[eid] = c.render.visible === false ? 0 : 1;
    RenderLink.castShadow[eid] = 1;
    RenderLink.receiveShadow[eid] = 1;
  }

  if (c.player) {
    addComponent(engine.ecs, eid, PlayerController);
    addComponent(engine.ecs, eid, InputBuffer);
    addComponent(engine.ecs, eid, CameraTarget);
    PlayerController.maxSpeed[eid] = engine.feel.maxSpeed;
    PlayerController.acceleration[eid] = engine.feel.acceleration;
    PlayerController.airControl[eid] = engine.feel.airControl;
    CameraTarget.priority[eid] = 100;
    CameraTarget.lookaheadTime[eid] = 0.25;
    CameraTarget.spring[eid] = engine.feel.cameraSpring;
    CameraTarget.damping[eid] = engine.feel.cameraDamping;
    engine.player = eid;
  } else if (c.cameraTarget) {
    addComponent(engine.ecs, eid, CameraTarget);
  }

  return eid;
}

function meshNameToId(mesh: string | undefined): number {
  if (mesh === 'ball') return MeshId.Ball;
  if (mesh === 'capsule') return MeshId.Capsule;
  return MeshId.Cube;
}

function defaultLayer(bodyType: string, sensor?: boolean): number {
  if (sensor) return CollisionLayer.Sensor;
  if (bodyType === 'fixed') return CollisionLayer.Environment;
  return CollisionLayer.DynamicObject;
}
