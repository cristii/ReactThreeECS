import type { Engine } from '../engine/engineTypes';

export function EntityInspector({ engine }: { engine: Engine }) {
  return <div>Player entity: {engine.player}</div>;
}
