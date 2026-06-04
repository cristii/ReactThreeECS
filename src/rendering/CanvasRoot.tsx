import { Canvas, useFrame } from '@react-three/fiber';
import { Grid, Sky } from '@react-three/drei';
import type { Engine } from '../engine/engineTypes';
import { runEngineFrame } from '../engine/engineLoop';
import { RenderHub } from './RenderHub';

function FrameDriver({ engine }: { engine: Engine }) {
  useFrame((state, delta) => {
    runEngineFrame(engine, delta, state.camera);
  });
  return null;
}

export function CanvasRoot({ engine }: { engine: Engine }) {
  return (
    <Canvas shadows camera={{ position: [0, 5, 8], fov: 55 }}>
      <color attach="background" args={['#16191d']} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[6, 10, 4]} intensity={1.2} castShadow />
      <Sky sunPosition={[100, 20, 100]} />
      <Grid args={[40, 40]} cellColor="#2e353b" sectionColor="#4b555f" position={[0, 0.01, 0]} />
      <RenderHub engine={engine} />
      <FrameDriver engine={engine} />
    </Canvas>
  );
}
