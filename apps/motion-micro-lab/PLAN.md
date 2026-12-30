# PLAN — motion-micro-lab

## Goal

A single-user Cypress Command interaction lab that shows eight Motion micro-interactions on invented leasing data, with a live spring tuner and a reduced-motion toggle.

## Single-user MVP

- Vite + React + TypeScript under `apps/motion-micro-lab/` only
- `npm install && npm run dev` and `npm run build`. npm and `package-lock.json` only
- One scrolling page. Sample copy only: invented property, tenants, leases, and figures. Branding is Cypress Command
- Motion from `motion` (`import { ... } from "motion/react"`), as documented for the current package
- Eight interactions:
  1. Scroll-linked header (`useScroll` + `useTransform`) that collapses as the page scrolls
  2. Layout reflow cards: filter, sort, and grid vs list, with `layout` animations
  3. Shared-element tenant card that expands into a detail drawer with `layoutId`
  4. Gesture-drag leasing kanban: cards move between columns, spring settle, hover/tap feedback
  5. `AnimatePresence` toast stack for leasing and maintenance alerts
  6. Segmented tab indicator that slides with `layoutId`
  7. Spring-press metric cards (`whileHover` / `whileTap`)
  8. The spring tuner itself is live chrome, not a ninth demo: stiffness, damping, mass, Snappy / Smooth / Bouncy presets, reduced-motion toggle, and copy-config
- `<MotionConfig reducedMotion={...}>` wraps the lab. Reduced motion disables transform and layout motion; opacity still runs
- README leads with npm. Credit [motiondivision/motion](https://github.com/motiondivision/motion) (MIT)

## Explicitly out of scope

- Files outside `apps/motion-micro-lab/`
- A new GitHub repository
- Real listing, tenant, lease, or rent data
- API keys, backends, auth, persistence, hosting
- Vue, vanilla JS, or Motion+ APIs
- A second route or a design-system rewrite

## Outcome-oriented tasks

1. Commit this plan
2. Scaffold Vite + React + TS + shadcn (radix-nova, Cypress palette) with npm, matching `shaders-hero-lab`
3. Spring model, presets, and copy snippet, with node tests on the snippet and presets
4. One page: collapsing header, tuner bar, and the eight interactions wired to the same spring
5. README. `npm test`, `npm run lint`, and `npm run build` pass
6. One PR to main with overview, expanded-tenant, and kanban/toast screenshots, plus a short video of tuning springs, reflowing cards, expanding a tenant, dragging a kanban card, and firing toasts

## Stack

- **Vite + React + TypeScript** — one screen, same shape as the other npm demos. No API server
- **`motion` via `motion/react`** — current Motion for React entry. Springs, layout, gestures, scroll, and presence are first-party
- **shadcn/ui (radix-nova) + Tailwind v4** — sliders, switch, and buttons only. Same preset as sibling apps
- **node:test** — spring snippet and presets. No browser test runner
- **oxlint** — same lint script as sibling apps

## Verification

- `npm test` covers preset values, snippet output, and that sample copy stays invented
- `npm run lint` and `npm run build` (`tsc --noEmit && vite build`) pass
- In the browser: scroll the header, tune springs, filter and reflow cards, expand a tenant, drag a kanban card, fire and dismiss toasts, switch tabs, press a metric card, toggle reduced motion, copy the spring config

## Deferred

- Persisting tuner settings across reloads
- Keyboard-only kanban reordering
- Per-interaction spring overrides (one shared spring keeps the tuner honest)
