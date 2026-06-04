import type { GameplayEvent } from '../engine/engineTypes';

export function strongestImpact(events: GameplayEvent[]): number {
  let value = 0;
  for (let i = 0; i < events.length; i += 1) {
    if (events[i]!.type === 'impact') value = Math.max(value, events[i]!.strength);
  }
  return value;
}
