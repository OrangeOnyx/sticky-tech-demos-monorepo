# PLAN — shaders-hero-lab

## Goal
A single-user Cypress Command hero builder: pick a WebGPU background, tune it, and see it live behind a sample commercial-property hero and a pricing card, with copy-paste React code for the current settings.

## Single-user MVP
- Vite + React + TypeScript under `apps/shaders-hero-lab/` only
- `npm install && npm run dev` and `npm run build`. npm and `package-lock.json` only. No Bun, pnpm, yarn, or `bunfig.toml`
- One screen. Effect picker, live stage, controls, copy-code panel
- Effects from the MIT `shaders` package (`shaders/react`), composed as documented layers inside `<Shader>`:
  1. **Gradient** — `LinearGradient` (`colorA`, `colorB`, `angle`, `colorSpace`)
  2. **Film grain** — `FilmGrain` filter (`strength`, `bias`, `animated`) wrapping a `LinearGradient`
  3. **Cursor glow** — dark `LinearGradient` plus a soft `Circle` whose `center` is the documented `{ type: 'mouse-position' }` dynamic prop (`radius`, `softness`, `smoothing`)
  4. **Mesh** — `MeshGradient` with a fixed Cypress palette (`speed`, `swirl`, `drift`). Extra because the props are the same shape as the others
- Sliders, color inputs, and a few selects/switches update props on the next frame. The same settings drive a hero background and a pricing-card background
- Copy-code panel prints the matching `shaders/react` JSX and copies it to the clipboard
- If `navigator.gpu` is missing or `requestAdapter()` fails, the canvases stay unmounted and a static CSS gradient plus a short fallback message show instead. The code panel still works
- Sample copy only: invented building, tenants, and prices. Branding is Cypress Command
- README leads with npm. Credit [shader-effects-inc/shaders](https://github.com/shader-effects-inc/shaders) (MIT)

## Explicitly out of scope
- Files outside `apps/shaders-hero-lab/`
- A new GitHub repository
- Real listing, tenant, or rent data
- API keys, the Shaders desktop app, MCP, CLI connect, or the Pro library
- Vue, Svelte, and Solid snippets (React only)
- Auth, persistence, hosting

## Outcome-oriented tasks
1. Commit this plan
2. Scaffold Vite + React + TS + shadcn (radix-nova, neutral) with npm, matching sibling apps (`typesafe-jev`, `claude-motion-explainer`)
3. Effect model + snippet builder, with node tests on the four presets
4. One screen: picker, controls, hero, pricing card, copy button, WebGPU fallback
5. README. `npm test`, `npm run lint`, and `npm run build` pass
6. One PR to main with a screenshot per effect and a short video of tuning an effect and copying code

## Stack
- **Vite + React + TypeScript** — one screen, same shape as the other npm demos. No API server
- **`shaders`** — MIT WebGPU components. `<Shader>` sizes from CSS; props are reactive uniforms
- **shadcn/ui (radix-nova) + Tailwind v4** — minimal chrome, same preset as sibling apps
- **node:test** — snippet builder only. No browser test runner
- **oxlint** — same lint script as sibling apps

## Verification
- `npm test` covers each effect's JSX (component names, tuned values, `mouse-position` on the glow)
- `npm run lint` and `npm run build` (`tsc --noEmit && vite build`) pass
- In the browser: switch effects, move a slider, confirm the stage updates, copy code, and read the fallback when WebGPU is unavailable
- Headless capture may not expose a GPU. The fallback path is the honest screenshot in that case; the PR description says so

## Deferred
- Stacking multiple effects in one shader
- Custom WGSL components
- Framework switcher in the code panel
