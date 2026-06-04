import type { LevelEntityData } from '../levels/levelSchema';

export function entityDisplayName(entity: LevelEntityData): string {
  return entity.archetype ? `${entity.uid} (${entity.archetype})` : entity.uid;
}
