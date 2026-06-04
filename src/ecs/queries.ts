import { query, type World } from 'bitecs';
import {
  CameraTarget,
  Collider,
  InputBuffer,
  PhysicsBody,
  PlayerController,
  PreviousTransform,
  RenderLink,
  Transform,
  Velocity,
} from './components';

export const transformQuery = (world: World) => query(world, [Transform]);
export const physicsQuery = (world: World) => query(world, [Transform, PhysicsBody]);
export const colliderQuery = (world: World) => query(world, [Collider]);
export const renderQuery = (world: World) => query(world, [Transform, RenderLink]);
export const playerQuery = (world: World) => query(world, [Transform, Velocity, PhysicsBody, PlayerController, InputBuffer]);
export const previousTransformQuery = (world: World) => query(world, [Transform, PreviousTransform]);
export const cameraTargetQuery = (world: World) => query(world, [Transform, Velocity, CameraTarget]);
