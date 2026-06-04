import { useEffect } from 'react';
import { Group } from 'three';
import { useThree } from '@react-three/fiber';
import type { Engine } from '../engine/engineTypes';
import { ensureInstancedMesh } from './instancing';
import { MeshId } from './meshRegistry';

export function RenderHub({ engine }: { engine: Engine }) {
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const root = new Group();
    root.name = 'ReactThreeECS RenderHub';
    engine.render.root = root;
    scene.add(root);
    ensureInstancedMesh(engine, MeshId.Cube);
    ensureInstancedMesh(engine, MeshId.Ball);
    ensureInstancedMesh(engine, MeshId.Capsule);
    return () => {
      scene.remove(root);
      engine.render.root = undefined;
    };
  }, [engine, scene]);
  return null;
}
