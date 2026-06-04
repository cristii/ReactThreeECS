import { BoxGeometry, CapsuleGeometry, SphereGeometry } from 'three';

export const MeshId = { Cube: 1, Ball: 2, Capsule: 3 } as const;

export function createGeometry(meshId: number) {
  if (meshId === MeshId.Ball) return new SphereGeometry(0.5, 24, 16);
  if (meshId === MeshId.Capsule) return new CapsuleGeometry(0.35, 0.9, 8, 16);
  return new BoxGeometry(1, 1, 1);
}
