# Lembra

Remember what moved you: a personal tracker for music, films/TV and books, with structured ratings, fruit tiers and listening stats.

**Live:** https://lembra-six.vercel.app (auto-deploys from `main` on Vercel)

## What's in this package
- `CLAUDE.md`: standing instructions that Claude Code reads automatically
- `docs/SPEC.md`: features, data model, rating formula, tiers, import rules, roadmap
- `docs/DESIGN.md`: design system and components
- `docs/FIRST_PROMPT.md`: the first message to give Claude Code
- `prototype/`: the approved interactive prototype. Open `prototype/index.html` in a browser. It uses sample data and generated art.
- `tools/render_fruit.py`: regenerates the spinning 3D fruit animations (`pip install numpy pillow`, then `python tools/render_fruit.py`)

## Getting started
1. Create an empty GitHub repo called `lembra`.
2. Unzip this package into it, then commit and push:
   ```
   git init && git add . && git commit -m "Lembra: spec, design and prototype"
   git branch -M main && git remote add origin <your repo URL> && git push -u origin main
   ```
3. Open the folder in Claude Code and paste the contents of `docs/FIRST_PROMPT.md`.
4. Request your Apple Music data at privacy.apple.com, so that `Apple Music Play Activity.csv` is ready for phase 2.

## Development
```
npm install
npm run dev          # http://localhost:5173
npm test             # unit tests (Vitest)
npm run test:e2e     # smoke tests (Playwright; first run: npx playwright install chromium)
npm run build        # typecheck + production PWA build in dist/
```
