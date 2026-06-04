import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Engine } from './engineTypes';
import { createEngine } from './createEngine';
import { attachInputListeners } from '../input/inputState';
import { loadLevel } from '../levels/levelLoader';

const EngineContext = createContext<Engine | null>(null);

export function ReactThreeECSProvider({ children }: { children: ReactNode }) {
  const [engine, setEngine] = useState<Engine | null>(null);
  const value = useMemo(() => engine, [engine]);

  useEffect(() => {
    let cancelled = false;
    let cleanupInput: (() => void) | undefined;
    createEngine().then(async (created) => {
      if (cancelled) return;
      cleanupInput = attachInputListeners(created.input);
      await loadLevel(created, 'sandbox_level');
      setEngine(created);
    });
    return () => {
      cancelled = true;
      cleanupInput?.();
    };
  }, []);

  if (!value) {
    return <div className="loading">Loading Rapier WASM...</div>;
  }

  return <EngineContext.Provider value={value}>{children}</EngineContext.Provider>;
}

export function useEngine(): Engine {
  const engine = useContext(EngineContext);
  if (!engine) throw new Error('useEngine must be used inside ReactThreeECSProvider');
  return engine;
}
