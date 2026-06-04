import { InputBuffer, PlayerController } from '../../ecs/components';
import { playerQuery } from '../../ecs/queries';
import type { Engine } from '../../engine/engineTypes';
import { InputAction } from '../../input/inputBindings';

export function playerInputSystem(engine: Engine): void {
  const eids = playerQuery(engine.ecs);
  for (let i = 0; i < eids.length; i += 1) {
    const eid = eids[i]!;
    const mask = InputBuffer.actionMask[eid];
    PlayerController.moveX[eid] = (mask & InputAction.MoveRight ? 1 : 0) - (mask & InputAction.MoveLeft ? 1 : 0);
    PlayerController.moveZ[eid] = (mask & InputAction.MoveBack ? 1 : 0) - (mask & InputAction.MoveForward ? 1 : 0);
    PlayerController.maxSpeed[eid] = engine.feel.maxSpeed * (mask & InputAction.Run ? engine.feel.runMultiplier : 1);
    PlayerController.acceleration[eid] = engine.feel.acceleration;
    PlayerController.airControl[eid] = engine.feel.airControl;
  }
}
