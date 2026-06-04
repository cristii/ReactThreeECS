export const FIXED_DT = 1 / 60;
export const MAX_FRAME_DELTA = 0.1;

export interface FixedStepState {
  accumulator: number;
  alpha: number;
}

export function createFixedStepState(): FixedStepState {
  return { accumulator: 0, alpha: 0 };
}

export function advanceFixedStep(
  state: FixedStepState,
  frameDelta: number,
  runStep: () => void,
): number {
  state.accumulator += Math.min(frameDelta, MAX_FRAME_DELTA);
  let steps = 0;
  while (state.accumulator >= FIXED_DT) {
    runStep();
    state.accumulator -= FIXED_DT;
    steps += 1;
  }
  state.alpha = state.accumulator / FIXED_DT;
  return steps;
}
