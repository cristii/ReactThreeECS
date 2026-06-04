import { systemStages } from '../engine/systemStages';
import type { Engine } from '../engine/engineTypes';

export function ProfilerPanel({ engine }: { engine: Engine }) {
  return (
    <section className="panel profiler">
      <h2>Profiler</h2>
      <dl>
        <dt>Total</dt><dd>{engine.stats.totalWorkMs.toFixed(2)} ms</dd>
        {systemStages.map((stage) => (
          <FragmentRow key={stage} name={stage} value={engine.stats.systemTimings[stage] ?? 0} />
        ))}
      </dl>
    </section>
  );
}

function FragmentRow({ name, value }: { name: string; value: number }) {
  return (
    <>
      <dt>{name}</dt>
      <dd>{value.toFixed(2)} ms</dd>
    </>
  );
}
