import { createLevelEntity } from '../ecs/entityFactory';
import type { Engine } from '../engine/engineTypes';
import type { LevelData } from './levelSchema';

export function spawnScene(engine: Engine, level: LevelData): void {
  for (let i = 0; i < level.entities.length; i += 1) {
    createLevelEntity(engine, level.entities[i]!);
  }
}
