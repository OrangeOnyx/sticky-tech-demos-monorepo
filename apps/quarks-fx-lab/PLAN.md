# PLAN — quarks-fx-lab

## Goal

A single-user Cypress Command effects lab: orbit a made-up commercial property in Three.js and trigger, tune, and export `three.quarks` particle presets.

## Single-user MVP

- Vite + React + TypeScript under `apps/quarks-fx-lab/` only
- `npm install && npm run dev` and `npm run build`. npm and `package-lock.json` only. No Bun, pnpm, yarn, or `bunfig.toml`
- One screen. Stylized 3D sample scene (invented building, roof and chimney, parking lot, walkway), orbit camera, and a control rail
- Five `three.quarks` presets, batched through `BatchedParticleRenderer` (the 0.18 alias of `BatchedRenderer`) and updated with `update(delta)` in the animation loop:
  1. **Leased!** confetti burst — one-shot trigger and replay
  2. **Maintenance-alert flare** — looping beacon sparks
  3. **Walkway fireflies** — looping ambient motes
  4. **Chimney / rooftop vent smoke** — looping plume
  5. **Fountain mist** — looping welcome shimmer at the entry
- Toggle presets on or off, replay bursts, and live sliders for emission rate, color, particle size, and lifetime. Slider changes rewrite the matching generators on the live `ParticleSystem`
- **Export JSON** shows the current lab configuration, copies it, and downloads it. **Import JSON** loads a previously exported lab preset when the payload is valid
- Sample copy only: invented building, tenants, and figures. Branding is Cypress Command
- README leads with npm. Credit [Alchemist0823/three.quarks](https://github.com/Alchemist0823/three.quarks) (MIT)

## Explicitly out of scope

- Files outside `apps/quarks-fx-lab/`
- A new GitHub repository
- Real listing, tenant, rent, OTB, or Atlas data
- API keys, secrets, or a backend
- Unity Shuriken import, the quarks visual editor, WebGPU `three.quarks/webgpu`, and `quarks.r3f`
- Auth, persistence, hosting
- Orange Ocean branding

## Outcome-oriented tasks

1. Commit this plan
2. Scaffold Vite + React + TS with npm, matching sibling apps (`shaders-hero-lab`, `hyperframes-player`)
3. Preset model + JSON round-trip, with node tests on defaults, slider mapping, and import validation
4. One screen: Three.js scene, orbit controls, five presets on a `BatchedParticleRenderer`, control rail, export/import
5. README. `npm test`, `npm run lint`, and `npm run build` pass
6. One PR to main with screenshots of different presets and a short video of switching presets, tuning a slider, and exporting JSON

## Stack

- **Vite + React + TypeScript** — one screen, same shape as the other npm demos. No API server
- **Three.js + OrbitControls** — WebGL scene and camera. Official examples import path
- **`three.quarks` 0.18** — MIT particle systems. `BatchedParticleRenderer` batches draw calls; `ParticleSystem` owns emission, size, color, and lifetime
- **shadcn/ui (radix-nova) + Tailwind v4** — minimal chrome, same preset as sibling apps
- **node:test** — preset JSON and slider mapping only. No browser test runner
- **oxlint** — same lint script as sibling apps

## Verification

- `npm test` covers preset defaults, JSON export/import, rejected payloads, and that sample copy never uses real property or Orange Ocean strings
- `npm run lint` and `npm run build` (`tsc --noEmit && vite build`) pass
- In the browser: orbit the scene, switch presets, replay confetti, move a slider, export JSON, import it back
- Headless capture should use software WebGL / SwiftShader when Chromium has no GPU, so screenshots show the 3D scene and particles. If WebGL is missing, the page shows a short fallback and the PR says so

## Deferred

- quarks editor JSON (`QuarksLoader`) as the import format — lab JSON is enough for a reliable round-trip
- WebGPU renderer path — WebGL is the documented default and works in more capture environments
- Multiple simultaneous buildings or a timeline sequencer
- Soft particles — they need a depth pre-pass this one-screen demo does not require
