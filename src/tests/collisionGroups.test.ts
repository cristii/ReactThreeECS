import { describe, expect, it } from 'vitest';
import { collisionGroup, CollisionLayer } from '../physics/collisionGroups';

describe('collision groups', () => {
  it('packs membership and target masks into Rapier format', () => {
    const group = collisionGroup(CollisionLayer.Player, CollisionLayer.Environment | CollisionLayer.DynamicObject);
    expect(group >>> 16).toBe(CollisionLayer.Player);
    expect(group & 0xffff).toBe(CollisionLayer.Environment | CollisionLayer.DynamicObject);
  });
});
