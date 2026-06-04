# ReactThreeECS

ReactThreeECS means React Three Entity Component System. It is a browser-based 3D engine/runtime prototype using React, React Three Fiber, Three.js, bitECS, Rapier 3D WASM, Vite, and TypeScript.

## Run

```bash
npm install
npm run dev
npm run build
npm test
```

Open the Vite URL. The default sandbox level loads from `public/levels/sandbox_level.json`.

## Architecture

- React owns the app shell, HUD, and the React Three Fiber `Canvas`.
- bitECS owns simulation state through typed-array style components.
- Rapier owns rigid body physics and contact generation.
- Three instancing owns high-volume rendering; gameplay entities are not per-entity React components.
- Fixed-step systems run at 60 Hz with large frame deltas clamped to 0.1 seconds.

## Pipeline

System stages:

`PreFrame -> FixedInput -> FixedAI -> FixedGameplay -> FixedPhysicsPreSync -> FixedPhysicsStep -> FixedPhysicsPostSync -> FixedContacts -> FixedEvents -> FixedTransforms -> RenderPrepare -> RenderSync -> Debug -> PostFrame`

Each render frame advances the fixed accumulator zero or more times and exposes interpolation alpha to render systems.

## Level JSON

Levels contain `version`, `scene`, `assets`, `feelProfile`, `entities`, and optional `beats`. Entities have a stable `uid`, optional `archetype`, and a component bag. The Zod schema is in `src/levels/levelSchema.ts`.

## Debug Controls

- `WASD`: move
- `Space`: jump with coyote time and buffering
- `Shift`: run
- `E`: interact
- `Escape`: toggle debug panels
- `1`: sandbox level
- `2`: movement gym

## Roadmap

- richer character controller slopes and moving platforms
- editor-friendly level authoring
- material-pair feedback tuning
- animation and skeletal rendering bridge
- deterministic replay tooling
- more complete debug drawing and entity inspection
