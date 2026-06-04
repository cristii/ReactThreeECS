import { Vector3 } from 'three';

export function projectOnPlane(out: Vector3, input: Vector3, normal: Vector3): Vector3 {
  return out.copy(input).addScaledVector(normal, -input.dot(normal));
}
