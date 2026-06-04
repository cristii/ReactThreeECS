import { addComponent, addEntity, createWorld } from 'bitecs';
import { describe, expect, it } from 'vitest';
import { InputBuffer, PhysicsBody, PlayerController, Transform, Velocity } from '../ecs/components';
import { inputBufferSystem, shouldConsumeBufferedJump } from '../input/inputBufferSystem';
import { createInputState } from '../input/inputState';
import { InputAction } from '../input/inputBindings';
import { createFrameStats } from '../engine/frameStats';
import { createFixedStepState } from '../engine/fixedStep';
import { defaultFeelProfile, type Engine } from '../engine/engineTypes';

describe('input buffer', () => {
  it('stores jump presses and consumes with coyote time', () => {
    const world = createWorld();
    const eid = addEntity(world);
    addComponent(world, eid, Transform);
    addComponent(world, eid, Velocity);
    addComponent(world, eid, PhysicsBody);
    addComponent(world, eid, PlayerController);
    addComponent(world, eid, InputBuffer);
    PlayerController.grounded[eid] = 1;
    const input = createInputState();
    input.actionMask = InputAction.Jump;
    input.pressedMask = InputAction.Jump;
    const engine = {
      ecs: world,
      input,
      feel: defaultFeelProfile,
      stats: createFrameStats(),
      fixed: createFixedStepState(),
      systems: new Map(),
      frame: 0,
      contacts: [],
      gameplayEvents: [],
      entityIds: new Set([eid]),
      entityToBody: new Map(),
      colliderToEntity: new Map(),
      render: { meshes: new Map(), dirtyMeshes: new Set(), nextInstanceId: new Map() },
      player: eid,
      gravity: [0, -9.81, 0],
    } as unknown as Engine;
    inputBufferSystem(engine, 1 / 60);
    expect(InputBuffer.jumpBufferTimer[eid]).toBeGreaterThan(0);
    expect(InputBuffer.coyoteTimer[eid]).toBeGreaterThan(0);
    expect(shouldConsumeBufferedJump(eid)).toBe(true);
  });
});
