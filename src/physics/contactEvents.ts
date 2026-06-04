import { Collider } from '../ecs/components';
import { colliderQuery } from '../ecs/queries';
import type { Engine } from '../engine/engineTypes';

export interface ContactEvent {
  a: number;
  b: number;
  pointX: number;
  pointY: number;
  pointZ: number;
  normalX: number;
  normalY: number;
  normalZ: number;
  impulse: number;
  relativeSpeed: number;
  materialA: number;
  materialB: number;
}

export function extractContactEventsSystem(engine: Engine): void {
  engine.contacts.length = 0;
  const world = engine.physicsWorld;
  const seen = new Set<string>();
  const eids = colliderQuery(engine.ecs);
  for (let i = 0; i < eids.length; i += 1) {
    const collider = world.getCollider(Collider.colliderHandle[eids[i]!]);
    if (!collider) continue;
    world.contactPairsWith(collider, (other) => {
      const collider1 = collider.handle;
      const collider2 = other.handle;
      const key = collider1 < collider2 ? `${collider1}:${collider2}` : `${collider2}:${collider1}`;
      if (seen.has(key)) return;
      seen.add(key);
    const a = engine.colliderToEntity.get(collider1) ?? -1;
    const b = engine.colliderToEntity.get(collider2) ?? -1;
    if (a < 0 || b < 0) return;
    engine.contacts.push({
      a,
      b,
      pointX: 0,
      pointY: 0,
      pointZ: 0,
      normalX: 0,
      normalY: 1,
      normalZ: 0,
      impulse: 0.1,
      relativeSpeed: 0,
      materialA: Collider.materialId[a] ?? 0,
      materialB: Collider.materialId[b] ?? 0,
    });
  });
  }
  engine.stats.contactCount = engine.contacts.length;
}

export function contactFeedbackSystem(engine: Engine): void {
  engine.gameplayEvents.length = 0;
  for (let i = 0; i < engine.contacts.length; i += 1) {
    const contact = engine.contacts[i]!;
    const strength = Math.max(0.1, contact.impulse);
    engine.gameplayEvents.push({ type: 'impact', a: contact.a, b: contact.b, strength });
    if (contact.a === engine.player || contact.b === engine.player) {
      engine.gameplayEvents.push({ type: 'land', a: contact.a, b: contact.b, strength });
    }
  }
}
