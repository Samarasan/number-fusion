# Number Fusion — Release Candidate Checklist

## Build and runtime

- [x] TypeScript and Vite production build complete.
- [x] Production output is static-host ready in `dist/`.
- [x] Runtime dependency audit complete: Phaser is the only production dependency.
- [x] Browser console clean during desktop, mobile, resize, persistence, and endurance checks.

## Gameplay and state

- [x] Movement, all merge constraints, invalid moves, scoring, spawning, game-over detection, restart, and best-score persistence covered by unit tests.
- [x] Fusion Streak increments, resets, milestones, and restart reset covered by unit tests.
- [x] 500-turn deterministic session simulation preserves board uniqueness, capacity, and score monotonicity.
- [x] Pause, resume, menu return, tutorial, audio toggle, and persisted preferences browser-checked.
- [x] Resize restores paused and tutorial overlays rather than losing the input lock; the game-over screen shares the same overlay restoration path.

## Presentation and compatibility

- [x] Mobile layouts verified at 320 × 568, 360 × 800, 390 × 844, and 430 × 932.
- [x] Desktop keyboard, mouse-drag, resize, and menu paths verified at 1280 × 800.
- [x] Reduced-motion-aware tile, score, streak, and milestone effects are present.
- [x] Playtest guide and known-issues record are included.

## Release decision

- [x] Ready for external browser playtesting.
