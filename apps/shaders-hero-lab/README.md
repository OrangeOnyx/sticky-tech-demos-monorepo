# Cypress Command — Hero builder

Pick a WebGPU background, tune it, and see it behind a sample commercial listing and a pricing card. The copy-code panel shows the matching React component.

```bash
cd apps/shaders-hero-lab
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173).

Node 22 or newer. This app uses npm and `package-lock.json`.

## What you can do

| Control | What it changes |
| --- | --- |
| Gradient | `LinearGradient` colors, angle, and color space |
| Film grain | `FilmGrain` strength, shadow bias, and animation, over a gradient |
| Cursor glow | A soft `Circle` whose center is a `mouse-position` driver. Move the pointer over the hero. |
| Mesh | `MeshGradient` speed, swirl, and drift on a fixed cypress, leaf, and brass palette |

The hero and the pricing card use the same settings. **Copy code** writes the current `shaders/react` component to the clipboard.

The listing is fiction: Cedar Wharf Commons, 418 Lumen Street, Port Meridian. Tenants (Northline Provisions, Halcyon Ledger, Vellum & Co., Marrow Coffee) and the rents are made up. The Desk price is a sample, not an offer.

## When WebGPU is missing

Shaders draws on a WebGPU canvas. If this browser has no adapter, the library leaves that canvas transparent. This page then keeps a static CSS gradient and shows a short note. The code panel still matches the selected effect.

The engine is [shader-effects-inc/shaders](https://github.com/shader-effects-inc/shaders), MIT. Components come from `shaders/react`. Docs: [quickstart](https://shaders.com/docs/guide/quickstart), [dynamic props](https://shaders.com/docs/guide/dynamic-props).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite on http://127.0.0.1:5173 |
| `npm test` | Snippet builder for the four effects |
| `npm run build` | Typecheck and production build |
| `npm run lint` | oxlint |

## Stack

Vite + React + TypeScript, shadcn/ui (radix-nova), Tailwind v4, `shaders` 5.
