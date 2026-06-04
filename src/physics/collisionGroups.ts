export const CollisionLayer = {
  Player: 1 << 0,
  Environment: 1 << 1,
  DynamicObject: 1 << 2,
  Enemy: 1 << 3,
  Sensor: 1 << 4,
  Projectile: 1 << 5,
} as const;

export type CollisionLayerName = keyof typeof CollisionLayer;

export function collisionGroup(membership: number, targetMask: number): number {
  return ((membership & 0xffff) << 16) | (targetMask & 0xffff);
}

export const allCollisionLayers =
  CollisionLayer.Player |
  CollisionLayer.Environment |
  CollisionLayer.DynamicObject |
  CollisionLayer.Enemy |
  CollisionLayer.Sensor |
  CollisionLayer.Projectile;
