import type { Engine } from '../engine/engineTypes';
import { Transform } from '../ecs/components';

export function groundProbe(engine: Engine, eid: number): boolean {
  const ray = new engine.rapier.Ray(
    { x: Transform.positionX[eid], y: Transform.positionY[eid] - 0.45, z: Transform.positionZ[eid] },
    { x: 0, y: -1, z: 0 },
  );
  const hit = engine.physicsWorld.castRay(ray, 0.18, true);
  return !!hit;
}
