import { addEntity, createWorld } from 'bitecs';
import type { World } from 'bitecs';

export function createEcsWorld(): World {
  return createWorld();
}

export function createEntity(world: World): number {
  return addEntity(world);
}
