import { keyToAction } from './inputBindings';

export interface InputState {
  actionMask: number;
  previousMask: number;
  pressedMask: number;
  releasedMask: number;
  debugVisible: boolean;
  pendingLevel?: string;
}

export function createInputState(): InputState {
  return { actionMask: 0, previousMask: 0, pressedMask: 0, releasedMask: 0, debugVisible: true };
}

export function attachInputListeners(input: InputState): () => void {
  const onKeyDown = (event: KeyboardEvent) => {
    const action = keyToAction[event.code];
    if (action) input.actionMask |= action;
    if (event.code === 'Digit1') input.pendingLevel = 'sandbox_level';
    if (event.code === 'Digit2') input.pendingLevel = 'movement_gym';
  };
  const onKeyUp = (event: KeyboardEvent) => {
    const action = keyToAction[event.code];
    if (action) input.actionMask &= ~action;
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  return () => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}

export function snapshotInput(input: InputState): void {
  input.pressedMask = input.actionMask & ~input.previousMask;
  input.releasedMask = ~input.actionMask & input.previousMask;
  input.previousMask = input.actionMask;
}
