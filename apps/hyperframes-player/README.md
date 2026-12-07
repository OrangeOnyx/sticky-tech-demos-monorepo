# Cypress Command property spotlight

A one-page builder that turns an invented listing into a HyperFrames composition and plays it in the browser with [`@hyperframes/player`](https://www.npmjs.com/package/@hyperframes/player).

```bash
cd apps/hyperframes-player
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). No API key and no backend.

This app uses npm and `package-lock.json`. It does not use Bun.

## What you can do

The form is prefilled with **Millwork Exchange**, 180 Cedar Wharf, Millford. That listing is invented. It is not a real property, tenant, or brokerage record.

- Edit the name, address, three highlights, one stat, and a call to action.
- Switch **Paper**, **Ink**, or **Terra**. Those are Cypress Command treatments: warm off-white, near-black, and terracotta, with olive as the quiet accent.
- Play, pause, and seek. The scene rail shows intro, three highlights, the stat, and the call to action. Each duration is editable and is written into `data-start` and `data-duration`.
- Download the composition as `index.html`.

The player loads that document through its `srcdoc` attribute. Motion is a paused GSAP timeline per composition id, registered on `window.__timelines`, which is the contract in the [HTML schema](https://hyperframes.heygen.com/reference/html-schema) and the [GSAP guide](https://hyperframes.heygen.com/guides/gsap-animation). Scene ids are `intro`, `highlight-1`, `highlight-2`, `highlight-3`, `stat`, and `cta`, so the runtime can report them. `main` is the root and is not a scene.

## MP4

`@hyperframes/player` seeks HTML. It does not encode a video file. `@hyperframes/producer` and the HyperFrames CLI render outside the browser, with headless Chrome and FFmpeg, so this page does not offer an MP4 button.

Save the download as `index.html` in an empty folder. That folder needs Node.js 22.19 or newer and FFmpeg on the PATH. Then:

```bash
npx hyperframes render --output spotlight.mp4
```

The same note is on the page. If the preview stays blank, the GSAP script on jsDelivr did not load. The page shows the player `error` event when the composition fails.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite on http://127.0.0.1:5173 |
| `npm test` | Timing, escaping, template colors, and the sample copy |
| `npm run build` | Typecheck and production build |
| `npm run lint` | oxlint |

## Stack

Vite + React + TypeScript, from `npm create vite` (`react-ts`), and `@hyperframes/player` 0.10.20. GSAP 3.14.2 is loaded inside the composition from the URL in the HyperFrames schema example. The page chrome uses Fraunces and Outfit.
