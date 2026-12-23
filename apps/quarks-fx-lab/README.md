# Cypress Command — Effects lab

Orbit a made-up commercial property and trigger `three.quarks` particle presets: leased confetti, a maintenance flare, walkway fireflies, chimney smoke, and fountain mist.

```bash
cd apps/quarks-fx-lab
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173).

Node 22 or newer. This app uses npm and `package-lock.json`.

## What you can do

| Control | What it changes |
| --- | --- |
| Preset list | Selects which sliders you are editing |
| Toggle | Starts or stops a looping layer |
| Replay | Fires the one-shot **Leased!** confetti burst |
| Emission / size / lifetime / color | Rewrites the live `ParticleSystem` generators |
| Export JSON | Shows, copies, or downloads the current lab configuration |
| Import JSON | Loads a previously exported lab preset |

The scene uses `BatchedParticleRenderer` (the `three.quarks` 0.18 alias of `BatchedRenderer`) and calls `update(delta)` in the animation loop.

The property is fiction: Marlow Yard, 12 Cypress Lane, Port Meridian. Tenants (Hearthline Studio, Pell & Co., Vesper Bindery, Oak & Rye) are made up.

## When WebGL is missing

The page keeps the controls and JSON tools, and the stage says WebGL is unavailable.

The engine is [Alchemist0823/three.quarks](https://github.com/Alchemist0823/three.quarks), MIT. Docs: [quick start](https://github.com/Alchemist0823/three.quarks#quick-start), [particle system](https://docs.quarks.art/docs/core-components/particle-system).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite on http://127.0.0.1:5173 |
| `npm test` | Preset defaults, JSON round-trip, and sample copy |
| `npm run build` | Typecheck and production build |
| `npm run lint` | oxlint |

## Stack

Vite + React + TypeScript, Three.js, `three.quarks` 0.18, shadcn/ui (radix-nova), Tailwind v4.
