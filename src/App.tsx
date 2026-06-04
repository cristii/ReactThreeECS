import { useEffect } from 'react';
import { CanvasRoot } from './rendering/CanvasRoot';
import { ReactThreeECSProvider, useEngine } from './engine/ReactThreeECSProvider';
import { Hud } from './ui/Hud';
import { loadLevel } from './levels/levelLoader';
import './style.css';

function Game() {
  const engine = useEngine();
  useEffect(() => {
    let active = true;
    const id = window.setInterval(() => {
      if (!active) return;
      if (engine.input.pressedMask & (1 << 7)) engine.input.debugVisible = !engine.input.debugVisible;
      if (engine.input.pendingLevel) {
        const level = engine.input.pendingLevel;
        engine.input.pendingLevel = undefined;
        void loadLevel(engine, level);
      }
    }, 50);
    return () => {
      active = false;
      window.clearInterval(id);
    };
  }, [engine]);
  return (
    <main>
      <CanvasRoot engine={engine} />
      <Hud engine={engine} />
    </main>
  );
}

export default function App() {
  return (
    <ReactThreeECSProvider>
      <Game />
    </ReactThreeECSProvider>
  );
}
