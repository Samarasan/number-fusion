# Development Log

## Milestone 1 — Environment and project setup

**Date:** 2026-11-30

- Verified macOS 26.5.2, Node.js 24.18.1, npm 11.16.0, and Git 2.55.0.
- Created the project at `/Users/sam/projects/number-fusion` using Vite's vanilla TypeScript template.
- Installed Phaser and Playwright alongside the Vite/TypeScript toolchain.
- Verified the production build with `npm run build`.
- Started the Vite development server and confirmed it returns `HTTP 200` at `http://127.0.0.1:5173/`.
- Initialised the repository on the `main` branch.

## Milestone 2 — Phaser initialization and game scenes

**Date:** 2026-11-30

- Replaced the Vite starter UI with a responsive Phaser 4 application.
- Added Boot, Preload, Menu, and Game scenes with scene-specific responsibilities.
- Added a portrait-first 720 × 1280 Phaser configuration using `FIT` scaling and canvas centering.
- Created the polished Number Fusion menu, including Play, best-score presentation, how-to-play, and settings overlays.
- Added a gameplay presentation shell only; it intentionally contains no grid, tiles, merge logic, or scoring system.

## Next milestone

Milestone 3 will add the first non-interactive 4 × 4 board structure. Merge mechanics remain reserved for Milestone 4.
