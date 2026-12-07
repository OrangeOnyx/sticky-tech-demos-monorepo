# PLAN — hyperframes-player

## Goal

A single-user Cypress Command property-spotlight builder: a form fills a HyperFrames HTML composition, `@hyperframes/player` plays it in the browser, and the page downloads that HTML. MP4 stays a CLI step because the player does not encode video.

## Single-user MVP

- Vite + React + TypeScript under `apps/hyperframes-player/` only
- Form, prefilled with invented copy: property name, address, three highlights, one key stat (label + value), call to action
- Three template styles from the Cypress Command palette: **Paper** (warm off-white `#ede8dc`, ink type, olive accent), **Ink** (near-black `#07070a`, cream type, terracotta accent), **Terra** (terracotta panel `#c16a34`, olive labels). No Orange Ocean
- Live composition: the form rebuilds one HTML document and the player loads it through the `srcdoc` attribute
- Play, pause, and seek use the real `<hyperframes-player>` API (`play`, `pause`, `seek`, `controls`, `timeupdate`, `ready`, `scenes`)
- Scene timing is visible and editable: intro, three highlights, stat, CTA. Durations write `data-start` / `data-duration` on scene elements whose `data-composition-id` is scene-like, so the runtime can report them
- Motion is a paused GSAP timeline per composition id, registered on `window.__timelines`, matching the HTML schema
- Download the composition as HTML. The UI says MP4 is not rendered in the browser and shows `npx hyperframes render --output spotlight.mp4`
- No API keys, no backend
- README leads with `npm install && npm run dev`
- npm only: `package-lock.json`. No `bunfig.toml`, no Bun scripts

## Explicitly out of scope

- Real On The Boulevard, Atlas, or tenant data. Sample copy is invented
- Orange Ocean branding
- Sibling apps, root files, `AGENTS.md`, `tracking/`, a new GitHub repository
- In-browser MP4. `@hyperframes/producer` needs Node, headless Chrome, and FFmpeg
- Auth, persistence, voiceover, music, uploaded photos

## Risks checked

- **Packages.** npm has `@hyperframes/player@0.10.20` and `hyperframes@0.10.20` (the CLI). The player ESM build is browser chunks, not a Node import. Docs: [player](https://hyperframes.heygen.com/packages/player), [HTML schema](https://hyperframes.heygen.com/reference/html-schema), [GSAP](https://hyperframes.heygen.com/guides/gsap-animation)
- **In-browser playback.** `<hyperframes-player srcdoc controls>` loads the composition in a sandboxed iframe, injects the runtime into `srcdoc`, and seeks `window.__timelines`. GSAP comes from the jsDelivr URL in the schema example. If that script or the runtime fails, the page shows the player `error` event
- **Scenes.** The runtime lists nested elements whose `data-composition-id` is not `main` and does not contain `caption` or `ambient`. Scene ids: `intro`, `highlight-1`, `highlight-2`, `highlight-3`, `stat`, `cta`
- **MP4.** Player docs say it does not render. Producer and `npx hyperframes render` run outside the browser. The UI and README say so. The download is a standalone `index.html` the CLI can render from its folder

## File layout

```
apps/hyperframes-player/
  PLAN.md
  README.md
  package.json
  package-lock.json
  index.html
  vite.config.ts
  tsconfig.json
  src/main.tsx
  src/App.tsx
  src/index.css
  src/player.d.ts
  src/lib/sample.ts          invented brief
  src/lib/timing.ts          scene starts and durations
  src/lib/composition.ts     HTML document
  src/lib/spotlight.test.ts
  public/favicon.svg
```

## Outcome-oriented tasks

1. Write this plan, then scaffold Vite + React + TS with npm
2. Pure builders: sample brief, scene timing, composition HTML. Unit tests cover timing math, escaped text, template colors, and the absence of real tenant strings
3. Page: form, three templates, player, scene rail with duration edits, HTML download, MP4 callout
4. `npm test`, `npm run dev`, screenshot and a short video on the one PR

## Stack

- **Vite + React + TypeScript** — one screen, same shape as `apps/claude-motion-explainer`, official `npm create vite` react-ts template
- **`@hyperframes/player`** — published web component. Playback and seek stay on its API
- **Hand-authored composition HTML** — the schema is HTML plus GSAP, not a React renderer
- **Node `node:test`** — tests the builders with `npm test`, no browser
- **npm** — this demo does not use Bun

## Test plan

- `npm test` asserts cumulative scene starts, duration edits, HTML timing attributes, `__timelines` registration, template colors, HTML escaping, and that the sample never mentions On The Boulevard, Atlas, or Orange Ocean
- `npm run build` typechecks and bundles
- In the browser: prefilled form paints a frame, Play moves the playhead, a scene chip seeks, switching Paper / Ink / Terra changes the frame, editing a highlight updates the frame, Download HTML saves a file, and the MP4 note is visible

## Deferred

- `@hyperframes/producer` or a local render script inside this app
- Photo upload, voiceover, catalog blocks, shader transitions
- Hosting
