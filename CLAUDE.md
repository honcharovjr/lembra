# Lembra — instructions for Claude Code

Lembra ("remember" in Portuguese) is a personal tracker for music, films/TV and books. You import your listening history, rate what you've heard, watched or read on a structured 100-point scale, earn fruit tiers, and explore your stats. It's built by and for one person first, and may be shared later.

## Read first
1. `docs/SPEC.md`: product spec. Features, data model, rating formula, tiers, Apple Music import.
2. `docs/DESIGN.md`: design system. Tokens, components, motion, and what to avoid.
3. `prototype/index.html`: the approved visual and interaction reference. Open it in a browser. It's a single vanilla HTML file with sample data. **Match its look and behaviour.** Port it into components; don't copy it as one file.

## Stack (recommended; confirm with the owner before deviating)
- **Vite + React + TypeScript**, deployed as a PWA (installable on iPhone and desktop).
- **Local-first storage:** IndexedDB via Dexie. No backend in phase 1. Add sync later (Supabase is the likely choice).
- **CSV parsing:** PapaParse in a Web Worker, streaming. The Apple export can be hundreds of MB.
- **Styling:** CSS modules or vanilla-extract, with design tokens as CSS custom properties. Don't use Tailwind defaults that fight the custom look.
- **Charts:** hand-built SVG/HTML like the prototype. Add a chart library only if one truly saves work.
- **Tests:** Vitest for logic (import, counting rules, scoring, tiers). Playwright for one smoke test per screen.

## Ground rules
- Keep the prototype's feel: the station wheel, Chrome-style tabs, the floating header island, realistic CD cases, the disc-thumb sliders, the 3D spinning fruit tiers, the adaptive accent from artwork, and minimal visible text (details in tooltips or on interaction).
- The scoring formula and tier thresholds live in **one module** (`src/domain/scoring.ts`), with unit tests. The UI never re-implements them.
- Every number shown to the user comes from computed data. No hard-coded stats outside fixtures.
- Never download or circumvent DRM for audio. The "download" features in the spec are limited to files the user already owns or to legal purchase links.
- Accessibility: every custom control wraps a native input (the sliders already do). Keep visible focus states and respect `prefers-reduced-motion`.
- Work in phases (see SPEC → Roadmap). Finish and test one phase before starting the next. Commit small and often with clear messages.

## Repo layout (target)
```
src/
  app/            routing, tabs, station wheel, header
  domain/         scoring.ts, tiers.ts, counting.ts, types.ts (pure, tested)
  import/         apple-music worker + parser + mapping
  db/             dexie schema + queries
  features/
    home/ rate/ library/ diary/ stats/ item/ artist/ search/
  ui/             CdCase, DvdCase, Book, DiscSlider, FruitBadge, Glass, Seg, Chip, Tooltip
  styles/         tokens.css, globals.css
public/fruit/     spinning fruit webp (from tools/render_fruit.py)
docs/ prototype/ tools/
```
