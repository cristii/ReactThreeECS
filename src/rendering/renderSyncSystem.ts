import { RenderLink } from '../ecs/components';
import { renderQuery } from '../ecs/queries';
import type { Engine } from '../engine/engineTypes';
import { composeTransformMatrix } from '../math/transform';
import { tempMat4A } from '../math/temp';
import { ensureInstancedMesh } from './instancing';

export function renderSyncSystem(engine: Engine): void {
  const eids = renderQuery(engine.ecs);
  for (let i = 0; i < eids.length; i += 1) {
    const eid = eids[i]!;
    if (!RenderLink.visible[eid]) continue;
    const meshId = RenderLink.meshId[eid];
    const mesh = ensureInstancedMesh(engine, meshId);
    composeTransformMatrix(eid, tempMat4A);
    mesh.setMatrixAt(RenderLink.instanceId[eid], tempMat4A);
    engine.render.dirtyMeshes.add(meshId);
  }
  engine.render.dirtyMeshes.forEach((meshId) => {
    const mesh = engine.render.meshes.get(meshId);
    if (mesh) mesh.instanceMatrix.needsUpdate = true;
  });
  engine.render.dirtyMeshes.clear();
}
