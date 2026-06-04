import type { Camera } from 'three';
import { beginFrameStats } from './frameStats';
import { advanceFixedStep, FIXED_DT } from './fixedStep';
import type { Engine } from './engineTypes';
import type { SystemStage } from './systemStages';
import { snapshotInput } from '../input/inputState';
import { cameraSpringSystem } from '../feel/cameraSpringSystem';

const fixedStages: SystemStage[] = [
  'FixedInput',
  'FixedAI',
  'FixedGameplay',
  'FixedPhysicsPreSync',
  'FixedPhysicsStep',
  'FixedPhysicsPostSync',
  'FixedContacts',
  'FixedEvents',
  'FixedTransforms',
];

export function runEngineFrame(engine: Engine, frameDelta: number, camera?: Camera): void {
  beginFrameStats(engine.stats, frameDelta);
  snapshotInput(engine.input);
  runStage(engine, 'PreFrame', frameDelta);
  const steps = advanceFixedStep(engine.fixed, frameDelta, () => {
    for (let i = 0; i < fixedStages.length; i += 1) runStage(engine, fixedStages[i]!, FIXED_DT);
  });
  engine.stats.fixedSteps = steps;
  runStage(engine, 'RenderPrepare', frameDelta);
  cameraSpringSystem(engine, frameDelta, camera);
  runStage(engine, 'RenderSync', frameDelta);
  runStage(engine, 'Debug', frameDelta);
  runStage(engine, 'PostFrame', frameDelta);
  engine.stats.entityCount = countEntities(engine);
  engine.stats.rigidBodyCount = engine.physicsWorld.bodies.len();
  engine.frame += 1;
}

function runStage(engine: Engine, stage: SystemStage, dt: number): void {
  const systems = engine.systems.get(stage);
  if (!systems?.length) return;
  const start = performance.now();
  for (let i = 0; i < systems.length; i += 1) systems[i]!(engine, dt);
  const elapsed = performance.now() - start;
  engine.stats.systemTimings[stage] = (engine.stats.systemTimings[stage] ?? 0) + elapsed;
  engine.stats.totalWorkMs += elapsed;
}

function countEntities(engine: Engine): number {
  return engine.entityIds.size;
}
