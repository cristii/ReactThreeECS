import * as RAPIER from '@dimforge/rapier3d';

let ready: Promise<typeof RAPIER> | undefined;

export function initRapier(): Promise<typeof RAPIER> {
  ready ??= Promise.resolve(RAPIER);
  return ready;
}
