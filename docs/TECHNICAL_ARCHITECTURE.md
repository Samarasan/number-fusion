# Technical Architecture

## Runtime

Number Fusion is a Vite + TypeScript application using Phaser 4. The canvas uses a fixed portrait design resolution of **720 × 1280** and Phaser's `FIT` scale mode, centered within the available browser viewport. This preserves the intended mobile composition while remaining usable on desktop and responding to browser resize events.

## Scene flow

`BootScene` → `PreloadScene` → `MenuScene` → `GameScene`

- **BootScene** performs browser-facing initialization and immediately enters preload.
- **PreloadScene** owns startup branding and the loading transition. Asset work belongs here as assets are introduced.
- **MenuScene** owns menu presentation, menu overlays, and menu input only.
- **GameScene** composes the HUD and renders a `GridSystem` board. It does not own movement or merge rules.

## Presentation layer

`BaseScene` centralises the branded backdrop, resize-listener lifecycle, and text helper. `NeonButton` is a reusable interactive control with local pointer feedback. These avoid duplicating visual concerns across scenes.

## Board model and rendering

`GridSystem` is a pure TypeScript state model for a square board. It knows board dimensions, cell occupancy, empty cells, and future-safe tile add/remove operations. `spawnInitialTiles` is a separately testable utility that selects unique empty cells and adds the initial two tiles using an injectable random source.

`Tile` is a Phaser display object for a `BoardTile` model and owns only visual concerns: palette, layout, spawn animation, value display, and destruction. GameScene rebuilds tile views from the board model during resizing, preventing duplicate rendered tiles.

## Milestone 3 verification

The pure model is covered by Vitest for the 16-cell board, empty-cell detection, initial spawning, unique positions, valid values, and full-board safety. Browser verification confirms that the Phaser scene renders one 4 × 4 board with two initial tile views; restart replaces those views with exactly two newly generated tiles. The portrait board was also checked at a 390 × 844 viewport with no overflow or console errors.

Future systems will remain independent from scene rendering. Scenes request state and render it; they do not own merge rules or persistence.

## Gameplay systems

`MovementSystem` resolves directional slides for a board snapshot and produces immutable tile results, motion records, merge records, and a score delta. `MergeSystem` owns equal-value merge validation and construction of the resulting tile. `ScoreSystem` owns current/best score state behind a small storage interface; browser local storage is used at runtime.

`GameStateSystem` coordinates a pure turn: it resolves movement, rejects invalid moves, applies a successful board result, awards score, adds exactly one tile, and evaluates game-over. `GameScene` consumes the resulting turn to animate existing `Tile` views and creates only the new spawned view after movement completes.

The scene uses the phases `playing`, `animating`, `paused`, and `game-over`; input is accepted only while playing. Keyboard and swipe listeners are removed on scene shutdown.

## Player experience services

`PlayerProgressSystem`, `TutorialSystem`, and `AudioManager` each have a small browser-storage boundary and can be unit-tested with injected storage. Audio feedback is synthesised with Web Audio on demand, avoiding external asset loading and licensing dependencies. Tutorial and results overlays remain presentation-owned by `GameScene`; their persisted completion and progress state remain in the systems layer.

The Milestone 5 test suite covers persisted progression, tutorial completion, and persisted audio preferences alongside the existing board and core-gameplay suite. Live browser checks validated the tutorial flow and persisted dismissal, sound toggle, keyboard movement, restart, responsive mobile board, and clean console output.

## Fusion Streak and responsive presentation

`FusionStreakSystem` is a session-scoped pure state machine. `GameScene` passes it the number of merge events from every valid resolved turn; it emits deterministic streak-reset and milestone data for the HUD and celebration banner. It has no score, board, Phaser, or persistence dependency, so the ordinary core-gameplay rules remain independent.

The portrait scene retains Phaser FIT scaling while using tighter board margins, larger game controls, digit-aware tile labels, and reduced-motion-aware presentation effects. This keeps controls and numbers readable at compact mobile dimensions without creating a separate mobile rules path.

## Release-quality safeguards

`ScoreSystem` now treats storage as optional for both reads and writes, matching the other persistence services. Overlay mode is retained across Phaser resize rebuilds, so tutorial, pause, and game-over presentation is recreated instead of leaving the scene input-locked without a visible overlay. The pure systems have deterministic endurance coverage that asserts board capacity, unique occupancy, and non-decreasing score across 500 simulated turns.

## Static delivery

The production artifact is Vite's `dist/` output and contains a root-relative `/assets/` JavaScript/CSS entrypoint. `netlify.toml` builds with Node 24 and publishes `dist/`; no backend, client secret, API credential, router fallback, or runtime server configuration is required.
