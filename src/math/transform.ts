import { Matrix4, Quaternion, Vector3 } from 'three';
import { Transform } from '../ecs/components';

const p = new Vector3();
const q = new Quaternion();
const s = new Vector3();

export function writeTransform(
  eid: number,
  position: readonly [number, number, number],
  rotation: readonly [number, number, number, number] = [0, 0, 0, 1],
  scale: readonly [number, number, number] = [1, 1, 1],
): void {
  Transform.positionX[eid] = position[0];
  Transform.positionY[eid] = position[1];
  Transform.positionZ[eid] = position[2];
  Transform.rotationX[eid] = rotation[0];
  Transform.rotationY[eid] = rotation[1];
  Transform.rotationZ[eid] = rotation[2];
  Transform.rotationW[eid] = rotation[3];
  Transform.scaleX[eid] = scale[0];
  Transform.scaleY[eid] = scale[1];
  Transform.scaleZ[eid] = scale[2];
}

export function composeTransformMatrix(eid: number, matrix: Matrix4): Matrix4 {
  p.set(Transform.positionX[eid], Transform.positionY[eid], Transform.positionZ[eid]);
  q.set(Transform.rotationX[eid], Transform.rotationY[eid], Transform.rotationZ[eid], Transform.rotationW[eid]);
  s.set(Transform.scaleX[eid], Transform.scaleY[eid], Transform.scaleZ[eid]);
  return matrix.compose(p, q, s);
}
