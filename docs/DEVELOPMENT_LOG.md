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

## Milestone 3 — 4 × 4 grid and tile generation

**Date:** 2026-11-30

- Added a pure `GridSystem` with a 4 × 4 cell model, empty-cell queries, and future-facing add/remove operations.
- Added testable initial tile generation: two unique tiles, predominantly value 2, with a configurable value-4 probability.
- Added reusable Phaser tile views with distinct value palettes, spawn animation, layout updates, and destruction.
- Replaced the gameplay shell with a responsive board, HUD, pause overlay, restart flow, and menu return.
- Added Vitest unit coverage for board creation, empty detection, initial spawning, valid tile values, unique positions, and full-board safety.
- Re-verified after implementation: `npm test` passed 4/4 tests, `npm run build` passed, and browser checks confirmed 16 cells, two initial tiles, restart replacement, a 390 × 844 mobile layout, and no console errors.

## Milestone 4 — Core gameplay and merge mechanics

**Date:** 2026-11-30

- Added pure movement, merge, score, and game-session systems, independent of Phaser rendering.
- Added four-direction keyboard (arrow/WASD) and board-scoped swipe input with an animation lock.
- Implemented valid-turn spawning, scoring, local best-score persistence, pause, restart, and game-over detection.
- Added tile slide, merge-pop, spawn, and score-feedback animations.
- Added 9 deterministic gameplay/score tests; the complete Vitest suite passes 13/13 tests.
- Browser-verified keyboard movement, swipe movement, scoring, pause/resume, restart with retained best score, mobile presentation, and a clean console.

## Milestone 5 — Game progression and player experience

**Date:** 2026-11-30

- Added dismissible first-time tutorial pages and repeat access from How to Play.
- Added persisted player progression: games played, total merges, highest tile, and best score; current-session high score is tracked in memory.
- Added browser-synthesised original audio feedback with persisted sound/music preferences.
- Enhanced game feedback, pause controls, and game-over results with personal-best and player statistics.
- Verified live at a 320 px mobile viewport: tutorial progression and dismissal, post-reload tutorial persistence, a 16-cell board with two initial tiles, keyboard movement, restart, pause sound toggle, and no browser console warnings or errors.
- Re-ran the complete test suite (15 tests) and the production build successfully.

## Milestone 6 — Fusion Streak and mobile game polish

**Date:** 2026-11-30

- Reviewed the Signature Feature Exploration and selected its previously recommended Fusion Streak proposal: a distinctive, low-complexity cosmetic reward that does not introduce a service, rare tile, or core-rule exception.
- Added pure `FusionStreakSystem` state tracking for consecutive merge turns, deterministic milestones at 3/5/8, valid-non-merge reset, and restart reset. Streaks have no score multiplier or other game-balance effect.
- Added an in-game streak counter and milestone celebration banner, plus compact-screen board sizing, larger touch targets, digit-aware tile text, and reduced-motion-aware presentation.
- Browser-verified gameplay at 320 × 568, 360 × 800, 390 × 844, and 430 × 932; confirmed live streak feedback, keyboard and swipe input, visible/readable controls, and no console warnings or errors.
- Re-ran the full test suite (19 tests) and production build successfully.

## Milestone 7 — Release candidate quality assurance

**Date:** 2026-11-30

- Added release regression coverage: a deterministic 500-turn board/session endurance simulation and safe ScoreSystem behaviour when browser storage is unavailable.
- Fixed the main-menu best-score card to read and format the persisted best score instead of always showing a placeholder.
- Fixed resize handling for tutorial, pause, and game-over overlays so the visual state is rebuilt with its input lock intact.
- Audited production dependencies and bundle output: Phaser is the only runtime dependency; production JavaScript is approximately 1.3 MB / 365 kB gzip. The Vite chunk warning is documented rather than suppressed because code splitting is not justified for the current single-scene game.
- Browser-tested desktop keyboard/mouse input, pause/resume, menu return, tutorial, persistence, swipe play, resize states, all requested mobile viewports, an actual game-over/results screen and Play Again reset, and 180-input animated endurance sequence with no console warnings or errors.
- Added external-playtest build instructions, a release checklist, and a known-issues record.

## Milestone 8 — Production web deployment and external playtesting

**Date:** 2026-11-30

- Verified the repository is clean and audited the configured GitHub remote. Local `main` remains ahead of `origin/main`; no push or hosted deployment was attempted without authentication.
- Re-ran 21 unit tests and produced a static production build. `dist/` contains root-host-compatible `/assets/` references and no development-tooling strings.
- Added Netlify static-host configuration, exact Netlify/Vercel deployment instructions, external feedback template, and a privacy-conscious optional analytics event plan.
- Verified the actual production preview in fresh and returning browser sessions at a mobile viewport: tutorial appearance/completion persistence, audio preference persistence, game load, and clean console output.
- No public URL is available yet because authenticated hosting/deployment access was not configured in this environment.

## Next milestone

No next milestone has been started.
