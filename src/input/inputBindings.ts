export const InputAction = {
  MoveForward: 1 << 0,
  MoveBack: 1 << 1,
  MoveLeft: 1 << 2,
  MoveRight: 1 << 3,
  Jump: 1 << 4,
  Interact: 1 << 5,
  Run: 1 << 6,
  ToggleDebug: 1 << 7,
} as const;

export const keyToAction: Record<string, number | undefined> = {
  KeyW: InputAction.MoveForward,
  KeyS: InputAction.MoveBack,
  KeyA: InputAction.MoveLeft,
  KeyD: InputAction.MoveRight,
  Space: InputAction.Jump,
  KeyE: InputAction.Interact,
  ShiftLeft: InputAction.Run,
  ShiftRight: InputAction.Run,
  Escape: InputAction.ToggleDebug,
};
