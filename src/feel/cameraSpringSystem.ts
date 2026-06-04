import type { Camera } from 'three';
import { PlayerController, Transform, Velocity } from '../ecs/components';
import type { Engine } from '../engine/engineTypes';

const cameraVelocity = { x: 0, y: 0, z: 0 };
let impactKick = 0;

export function cameraSpringSystem(engine: Engine, dt: number, camera?: Camera): void {
  if (!camera || engine.player <= 0) return;
  for (let i = 0; i < engine.gameplayEvents.length; i += 1) {
    const event = engine.gameplayEvents[i]!;
    if (event.type === 'impact' || event.type === 'land') impactKick = Math.min(0.45, impactKick + event.strength * 0.02);
  }
  impactKick = Math.max(0, impactKick - dt * 2.5);
  const eid = engine.player;
  const lookahead = 0.25;
  const tx = Transform.positionX[eid] + Velocity.linearX[eid] * lookahead;
  const ty = Transform.positionY[eid] + 3.2 + impactKick;
  const tz = Transform.positionZ[eid] + 7 + Velocity.linearZ[eid] * lookahead;
  camera.position.x = damp(camera.position.x, tx, 'x', engine.feel.cameraSpring, engine.feel.cameraDamping, dt);
  camera.position.y = damp(camera.position.y, ty, 'y', engine.feel.cameraSpring, engine.feel.cameraDamping, dt);
  camera.position.z = damp(camera.position.z, tz, 'z', engine.feel.cameraSpring, engine.feel.cameraDamping, dt);
  camera.lookAt(Transform.positionX[eid], Transform.positionY[eid] + 0.7, Transform.positionZ[eid]);
  PlayerController.grounded[eid] = PlayerController.grounded[eid] ? 1 : 0;
}

function damp(current: number, target: number, axis: keyof typeof cameraVelocity, stiffness: number, damping: number, dt: number): number {
  const accel = (target - current) * stiffness - cameraVelocity[axis] * damping;
  cameraVelocity[axis] += accel * dt;
  return current + cameraVelocity[axis] * dt;
}
