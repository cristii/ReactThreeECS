import { InstancedMesh, Object3D } from 'three';
import type { Engine } from '../engine/engineTypes';
import { createGeometry } from './meshRegistry';
import { createMaterial } from './materialRegistry';

const hidden = new Object3D();
hidden.position.set(0, -9999, 0);
hidden.updateMatrix();

export function ensureInstancedMesh(engine: Engine, meshId: number, capacity = 512): InstancedMesh {
  let mesh = engine.render.meshes.get(meshId);
  if (!mesh) {
    mesh = new InstancedMesh(createGeometry(meshId), createMaterial(meshId), capacity);
    mesh.frustumCulled = false;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    for (let i = 0; i < capacity; i += 1) mesh.setMatrixAt(i, hidden.matrix);
    engine.render.meshes.set(meshId, mesh);
    engine.render.root?.add(mesh);
  }
  return mesh;
}

export function allocateInstance(engine: Engine, meshId: number): number {
  const next = engine.render.nextInstanceId.get(meshId) ?? 0;
  engine.render.nextInstanceId.set(meshId, next + 1);
  ensureInstancedMesh(engine, meshId);
  return next;
}
