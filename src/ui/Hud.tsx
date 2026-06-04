import { useEffect, useState } from 'react';
import type { Engine } from '../engine/engineTypes';
import { DebugPanel } from './DebugPanel';
import { ProfilerPanel } from './ProfilerPanel';

export function Hud({ engine }: { engine: Engine }) {
  const [, setTick] = useState(0);
  useEffect(() => {
    let id = 0;
    const loop = () => {
      setTick((v) => (v + 1) % 100000);
      id = window.setTimeout(loop, 100);
    };
    loop();
    return () => window.clearTimeout(id);
  }, []);
  if (!engine.input.debugVisible) return null;
  return (
    <div className="hud">
      <DebugPanel engine={engine} />
      <ProfilerPanel engine={engine} />
    </div>
  );
}
