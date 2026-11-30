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

Gameplay systems will be added independently in later milestones. Scenes will request state and render it; they will not own merge rules or persistence.
