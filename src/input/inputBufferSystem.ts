import { InputBuffer, PlayerController } from '../ecs/components';
import { playerQuery } from '../ecs/queries';
import type { Engine } from '../engine/engineTypes';
import { InputAction } from './inputBindings';

export function inputBufferSystem(engine: Engine, dt: number): void {
  const eids = playerQuery(engine.ecs);
  for (let i = 0; i < eids.length; i += 1) {
    const eid = eids[i]!;
    InputBuffer.actionMask[eid] = engine.input.actionMask;
    InputBuffer.pressedMask[eid] = engine.input.pressedMask;
    InputBuffer.releasedMask[eid] = engine.input.releasedMask;
    if (engine.input.pressedMask & InputAction.Jump) {
      InputBuffer.jumpBufferTimer[eid] = engine.feel.jumpBuffer;
    } else {
      InputBuffer.jumpBufferTimer[eid] = Math.max(0, InputBuffer.jumpBufferTimer[eid] - dt);
    }
    if (PlayerController.grounded[eid]) {
      InputBuffer.coyoteTimer[eid] = engine.feel.coyoteTime;
    } else {
      InputBuffer.coyoteTimer[eid] = Math.max(0, InputBuffer.coyoteTimer[eid] - dt);
    }
  }
}

export function shouldConsumeBufferedJump(eid: number): boolean {
  return InputBuffer.jumpBufferTimer[eid] > 0 && InputBuffer.coyoteTimer[eid] > 0;
}
