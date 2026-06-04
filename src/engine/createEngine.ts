import { createEcsWorld } from '../ecs/world';
import { createFixedStepState } from './fixedStep';
import { createFrameStats } from './frameStats';
import { systemStages, type SystemStage } from './systemStages';
import { createInputState } from '../input/inputState';
import { initRapier } from '../physics/rapierInit';
import { createPhysicsWorld } from '../physics/physicsWorld';
import { inputBufferSystem } from '../input/inputBufferSystem';
import { playerInputSystem } from '../gameplay/player/playerInputSystem';
import { characterMotorSystem } from '../gameplay/player/characterMotorSystem';
import { jumpSystem } from '../gameplay/player/jumpSystem';
import { savePreviousTransformSystem, syncKinematicToRapierSystem, syncRapierToEcsSystem, physicsStepSystem } from '../physics/physicsSync';
import { extractContactEventsSystem, contactFeedbackSystem } from '../physics/contactEvents';
import { renderSyncSystem } from '../rendering/renderSyncSystem';
import { visibilitySystem } from '../rendering/visibilitySystem';
import { defaultFeelProfile, type Engine, type SystemFn } from './engineTypes';

export async function createEngine(): Promise<Engine> {
  const rapier = await initRapier();
  const systems = new Map<SystemStage, SystemFn[]>();
  for (const stage of systemStages) systems.set(stage, []);
  const engine: Engine = {
    ecs: createEcsWorld(),
    rapier,
    physicsWorld: createPhysicsWorld(rapier, [0, -9.81, 0]),
    systems,
    fixed: createFixedStepState(),
    frame: 0,
    stats: createFrameStats(),
    input: createInputState(),
    contacts: [],
    gameplayEvents: [],
    entityIds: new Set(),
    entityToBody: new Map(),
    colliderToEntity: new Map(),
    render: { meshes: new Map(), dirtyMeshes: new Set(), nextInstanceId: new Map() },
    player: -1,
    gravity: [0, -9.81, 0],
    feel: defaultFeelProfile,
  };
  registerDefaultSystems(engine);
  return engine;
}

function registerDefaultSystems(engine: Engine): void {
  addSystem(engine, 'PreFrame', savePreviousTransformSystem);
  addSystem(engine, 'FixedInput', inputBufferSystem);
  addSystem(engine, 'FixedGameplay', playerInputSystem);
  addSystem(engine, 'FixedGameplay', characterMotorSystem);
  addSystem(engine, 'FixedGameplay', jumpSystem);
  addSystem(engine, 'FixedPhysicsPreSync', syncKinematicToRapierSystem);
  addSystem(engine, 'FixedPhysicsStep', physicsStepSystem);
  addSystem(engine, 'FixedPhysicsPostSync', syncRapierToEcsSystem);
  addSystem(engine, 'FixedContacts', extractContactEventsSystem);
  addSystem(engine, 'FixedEvents', contactFeedbackSystem);
  addSystem(engine, 'RenderPrepare', visibilitySystem);
  addSystem(engine, 'RenderSync', renderSyncSystem);
}

export function addSystem(engine: Engine, stage: SystemStage, system: SystemFn): void {
  engine.systems.get(stage)?.push(system);
}
