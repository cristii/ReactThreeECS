import { InputBuffer, PhysicsBody, PlayerController } from '../../ecs/components';
import { playerQuery } from '../../ecs/queries';
import type { Engine } from '../../engine/engineTypes';
import { shouldConsumeBufferedJump } from '../../input/inputBufferSystem';

export function jumpSystem(engine: Engine): void {
  const eids = playerQuery(engine.ecs);
  for (let i = 0; i < eids.length; i += 1) {
    const eid = eids[i]!;
    PlayerController.jumpRequested[eid] = 0;
    if (!shouldConsumeBufferedJump(eid)) continue;
    const body = engine.physicsWorld.getRigidBody(PhysicsBody.rigidBodyHandle[eid]);
    if (!body) continue;
    const v = body.linvel();
    body.setLinvel({ x: v.x, y: engine.feel.jumpVelocity, z: v.z }, true);
    InputBuffer.jumpBufferTimer[eid] = 0;
    InputBuffer.coyoteTimer[eid] = 0;
    PlayerController.jumpRequested[eid] = 1;
    PlayerController.grounded[eid] = 0;
  }
}
