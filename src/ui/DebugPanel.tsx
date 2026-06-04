import { InputBuffer, PlayerController } from '../ecs/components';
import type { Engine } from '../engine/engineTypes';

export function DebugPanel({ engine }: { engine: Engine }) {
  const player = engine.player;
  const grounded = player > 0 ? PlayerController.grounded[player] : 0;
  const jumpBuffer = player > 0 ? InputBuffer.jumpBufferTimer[player] : 0;
  const coyote = player > 0 ? InputBuffer.coyoteTimer[player] : 0;
  return (
    <section className="panel">
      <h2>Debug</h2>
      <dl>
        <dt>FPS</dt><dd>{engine.stats.fps.toFixed(0)}</dd>
        <dt>Frame</dt><dd>{engine.stats.frameMs.toFixed(2)} ms</dd>
        <dt>Fixed steps</dt><dd>{engine.stats.fixedSteps}</dd>
        <dt>Entities</dt><dd>{engine.stats.entityCount}</dd>
        <dt>Bodies</dt><dd>{engine.stats.rigidBodyCount}</dd>
        <dt>Contacts</dt><dd>{engine.stats.contactCount}</dd>
        <dt>Grounded</dt><dd>{grounded ? 'yes' : 'no'}</dd>
        <dt>Jump buffer</dt><dd>{jumpBuffer.toFixed(2)}</dd>
        <dt>Coyote</dt><dd>{coyote.toFixed(2)}</dd>
      </dl>
    </section>
  );
}
