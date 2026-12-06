# Paste this as your first message to Claude Code

Read CLAUDE.md, docs/SPEC.md and docs/DESIGN.md, then open prototype/index.html to see the approved design.

Set up the Lembra project as described: Vite + React + TypeScript PWA with Dexie for local storage. Do phase 1 of the roadmap only:
1. Initialize the repo structure from CLAUDE.md, with tokens.css taken from DESIGN.md and the prototype.
2. Build `src/domain/scoring.ts` and `tiers.ts`, with Vitest tests covering the cases in SPEC §8.
3. Build the app shell: the station wheel as the first screen, Chrome-style tabs with "+" for a new station, and the header that turns into a floating island on scroll.
4. Build the UI kit: CdCase, DvdCase, Book, DiscSlider, FruitBadge (using public/fruit/*.webp), Glass, Seg, Chip, Btn, Tooltip. Make them match the prototype.
5. Put the prototype's sample data in a fixtures file, so the shell is clickable before the import exists.

Before writing code, list any decisions you need from me. When phase 1 is done, run the tests, show me how to start the dev server, and stop for review.
