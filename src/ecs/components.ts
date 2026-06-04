const CAPACITY = 8192;

export const Transform = {
  positionX: new Float32Array(CAPACITY),
  positionY: new Float32Array(CAPACITY),
  positionZ: new Float32Array(CAPACITY),
  rotationX: new Float32Array(CAPACITY),
  rotationY: new Float32Array(CAPACITY),
  rotationZ: new Float32Array(CAPACITY),
  rotationW: new Float32Array(CAPACITY),
  scaleX: new Float32Array(CAPACITY),
  scaleY: new Float32Array(CAPACITY),
  scaleZ: new Float32Array(CAPACITY),
};

export const PreviousTransform = {
  positionX: new Float32Array(CAPACITY),
  positionY: new Float32Array(CAPACITY),
  positionZ: new Float32Array(CAPACITY),
  rotationX: new Float32Array(CAPACITY),
  rotationY: new Float32Array(CAPACITY),
  rotationZ: new Float32Array(CAPACITY),
  rotationW: new Float32Array(CAPACITY),
};

export const Velocity = {
  linearX: new Float32Array(CAPACITY),
  linearY: new Float32Array(CAPACITY),
  linearZ: new Float32Array(CAPACITY),
  angularX: new Float32Array(CAPACITY),
  angularY: new Float32Array(CAPACITY),
  angularZ: new Float32Array(CAPACITY),
};

export const PhysicsBody = {
  rigidBodyHandle: new Int32Array(CAPACITY),
  bodyType: new Uint8Array(CAPACITY),
  mass: new Float32Array(CAPACITY),
  gravityScale: new Float32Array(CAPACITY),
  lockRotations: new Uint8Array(CAPACITY),
};

export const Collider = {
  colliderHandle: new Int32Array(CAPACITY),
  shapeType: new Uint8Array(CAPACITY),
  materialId: new Uint16Array(CAPACITY),
  collisionGroup: new Uint32Array(CAPACITY),
  sensor: new Uint8Array(CAPACITY),
};

export const RenderLink = {
  meshId: new Uint16Array(CAPACITY),
  materialId: new Uint16Array(CAPACITY),
  instanceId: new Int32Array(CAPACITY),
  visible: new Uint8Array(CAPACITY),
  castShadow: new Uint8Array(CAPACITY),
  receiveShadow: new Uint8Array(CAPACITY),
};

export const InputBuffer = {
  actionMask: new Uint32Array(CAPACITY),
  pressedMask: new Uint32Array(CAPACITY),
  releasedMask: new Uint32Array(CAPACITY),
  jumpBufferTimer: new Float32Array(CAPACITY),
  coyoteTimer: new Float32Array(CAPACITY),
};

export const PlayerController = {
  moveX: new Float32Array(CAPACITY),
  moveZ: new Float32Array(CAPACITY),
  grounded: new Uint8Array(CAPACITY),
  jumpRequested: new Uint8Array(CAPACITY),
  maxSpeed: new Float32Array(CAPACITY),
  acceleration: new Float32Array(CAPACITY),
  airControl: new Float32Array(CAPACITY),
};

export const CameraTarget = {
  priority: new Int16Array(CAPACITY),
  lookaheadTime: new Float32Array(CAPACITY),
  spring: new Float32Array(CAPACITY),
  damping: new Float32Array(CAPACITY),
};

export const Lifetime = {
  remaining: new Float32Array(CAPACITY),
};
