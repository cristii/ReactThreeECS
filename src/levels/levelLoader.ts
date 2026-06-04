import type { Engine } from '../engine/engineTypes';
import { mergeFeelProfile } from '../feel/feelConfig';
import { createPhysicsWorld } from '../physics/physicsWorld';
import { levelSchema, type LevelData } from './levelSchema';
import { spawnScene } from './sceneSpawner';
import { removeEntity } from 'bitecs';

export async function loadLevel(engine: Engine, levelName: string): Promise<LevelData> {
  const response = await fetch(`/levels/${levelName}.json`);
  if (!response.ok) throw new Error(`Failed to load level ${levelName}`);
  const raw = await response.json();
  const level = levelSchema.parse(raw);
  clearLevel(engine);
  engine.gravity = level.scene.gravity;
  engine.feel = mergeFeelProfile(level.feelProfile);
  engine.physicsWorld = createPhysicsWorld(engine.rapier, engine.gravity);
  spawnScene(engine, level);
  return level;
}

export function clearLevel(engine: Engine): void {
  engine.entityIds.forEach((eid) => removeEntity(engine.ecs, eid));
  engine.entityIds.clear();
  engine.entityToBody.clear();
  engine.colliderToEntity.clear();
  engine.contacts.length = 0;
  engine.gameplayEvents.length = 0;
  engine.player = -1;
  engine.render.meshes.forEach((mesh) => {
    mesh.count = 512;
  });
  engine.render.nextInstanceId.clear();
}
