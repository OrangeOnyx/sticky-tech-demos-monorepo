# Cypress Command — Motion interaction lab

Tune a spring, then try eight leasing-desk micro-interactions built with [Motion](https://motion.dev) (`motion/react`).

```bash
cd apps/motion-micro-lab
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173).

Node 22 or newer. This app uses npm and `package-lock.json`.

## What you can do

| Interaction | Motion API |
| --- | --- |
| Scroll-linked header | `useScroll` + `useTransform` |
| Layout reflow cards | `layout` + `AnimatePresence` |
| Tenant card expand | `layoutId` shared element |
| Leasing kanban | `drag`, `whileDrag`, spring settle |
| Toast stack | `AnimatePresence` enter/exit |
| Segmented tabs | `layoutId` indicator |
| Metric cards | `whileHover` / `whileTap` springs |
| Spring tuner | stiffness, damping, mass, presets, reduced motion |

The floating tuner writes a copy-paste `transition` snippet. **Reduced motion** sets `<MotionConfig reducedMotion="always">`, which turns off transform and layout animation.

The property is fiction: Hearth & Pine Commons, 214 Marlow Street, Port Meridian. Tenants (Marrow Coffee, Vellum & Co., Northline Provisions, Halcyon Ledger, Cedar Thread Studio, Fieldnote Atelier) and the rents are made up.

Motion is [motiondivision/motion](https://github.com/motiondivision/motion), MIT. Import from `motion/react`. Docs: [React](https://motion.dev/docs/react), [layout](https://motion.dev/docs/react-layout-animations).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite on http://127.0.0.1:5173 |
| `npm test` | Spring presets, snippet, invented sample copy |
| `npm run build` | Typecheck and production build |
| `npm run lint` | oxlint |

## Stack

Vite + React + TypeScript, shadcn/ui (radix-nova), Tailwind v4, `motion` 15.
