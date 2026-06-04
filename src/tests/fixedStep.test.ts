import { describe, expect, it } from 'vitest';
import { advanceFixedStep, createFixedStepState, FIXED_DT } from '../engine/fixedStep';

describe('fixed step', () => {
  it('runs zero or more fixed steps and exposes alpha', () => {
    const state = createFixedStepState();
    let count = 0;
    expect(advanceFixedStep(state, FIXED_DT * 0.5, () => count++)).toBe(0);
    expect(state.alpha).toBeCloseTo(0.5);
    expect(advanceFixedStep(state, FIXED_DT * 1.5, () => count++)).toBe(2);
    expect(count).toBe(2);
    expect(state.alpha).toBeCloseTo(0);
  });

  it('clamps large frame delta', () => {
    const state = createFixedStepState();
    let count = 0;
    advanceFixedStep(state, 1, () => count++);
    expect(count).toBe(6);
  });
});
