import type * as RAPIER from '@dimforge/rapier3d';

export function createPhysicsWorld(rapier: typeof RAPIER, gravity: readonly [number, number, number]): RAPIER.World {
  return new rapier.World({ x: gravity[0], y: gravity[1], z: gravity[2] });
}
