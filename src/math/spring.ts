export function springStep(current: number, target: number, velocity: number, stiffness: number, damping: number, dt: number): [number, number] {
  const accel = (target - current) * stiffness - velocity * damping;
  const nextVelocity = velocity + accel * dt;
  return [current + nextVelocity * dt, nextVelocity];
}
