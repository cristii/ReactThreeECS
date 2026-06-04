import type { World } from 'bitecs';
import type * as RAPIER from '@dimforge/rapier3d';
import type { Group, InstancedMesh, Object3D } from 'three';
import type { SystemStage } from './systemStages';
import type { FrameStats } from './frameStats';
import type { FixedStepState } from './fixedStep';
import type { InputState } from '../input/inputState';
import type { ContactEvent } from '../physics/contactEvents';

export type SystemFn = (engine: Engine, dt: number) => void;

export interface RenderRuntime {
  root?: Group;
  cameraTarget?: Object3D;
  meshes: Map<number, InstancedMesh>;
  dirtyMeshes: Set<number>;
  nextInstanceId: Map<number, number>;
}

export interface Engine {
  ecs: World;
  rapier: typeof RAPIER;
  physicsWorld: RAPIER.World;
  systems: Map<SystemStage, SystemFn[]>;
  fixed: FixedStepState;
  frame: number;
  stats: FrameStats;
  input: InputState;
  contacts: ContactEvent[];
  gameplayEvents: GameplayEvent[];
  entityIds: Set<number>;
  entityToBody: Map<number, number>;
  colliderToEntity: Map<number, number>;
  render: RenderRuntime;
  player: number;
  gravity: [number, number, number];
  feel: FeelProfile;
}

export interface GameplayEvent {
  type: 'impact' | 'land' | 'trigger-enter' | 'trigger-exit';
  a: number;
  b: number;
  strength: number;
}

export interface FeelProfile {
  maxSpeed: number;
  runMultiplier: number;
  acceleration: number;
  airControl: number;
  jumpVelocity: number;
  coyoteTime: number;
  jumpBuffer: number;
  cameraSpring: number;
  cameraDamping: number;
}

export const defaultFeelProfile: FeelProfile = {
  maxSpeed: 6,
  runMultiplier: 1.45,
  acceleration: 26,
  airControl: 0.35,
  jumpVelocity: 7.5,
  coyoteTime: 0.12,
  jumpBuffer: 0.14,
  cameraSpring: 42,
  cameraDamping: 9,
};
