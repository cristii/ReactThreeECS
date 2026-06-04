import { describe, expect, it } from 'vitest';
import sandbox from '../../public/levels/sandbox_level.json';
import movementGym from '../../public/levels/movement_gym.json';
import { levelSchema } from '../levels/levelSchema';

describe('level schema', () => {
  it('validates sandbox level', () => {
    const parsed = levelSchema.parse(sandbox);
    expect(parsed.entities.some((e) => e.components.player)).toBe(true);
    expect(parsed.entities.length).toBeGreaterThanOrEqual(19);
  });

  it('validates movement gym', () => {
    const parsed = levelSchema.parse(movementGym);
    expect(parsed.scene.name).toBe('Movement Gym');
    expect(parsed.entities.some((e) => e.components.trigger === 'goal')).toBe(true);
  });
});
