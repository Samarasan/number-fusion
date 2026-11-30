# Technical Architecture

## Runtime

Number Fusion is a Vite + TypeScript application using Phaser 4. The canvas uses a fixed portrait design resolution of **720 × 1280** and Phaser's `FIT` scale mode, centered within the available browser viewport. This preserves the intended mobile composition while remaining usable on desktop and responding to browser resize events.

## Scene flow

`BootScene` → `PreloadScene` → `MenuScene` → `GameScene`

- **BootScene** performs browser-facing initialization and immediately enters preload.
- **PreloadScene** owns startup branding and the loading transition. Asset work belongs here as assets are introduced.
- **MenuScene** owns menu presentation, menu overlays, and menu input only.
- **GameScene** is a visual shell; it contains no board, tile, score, merge, or progression logic.

## Presentation layer

`BaseScene` centralises the branded backdrop, resize-listener lifecycle, and text helper. `NeonButton` is a reusable interactive control with local pointer feedback. These avoid duplicating visual concerns across scenes.

Gameplay systems will be added independently in later milestones. Scenes will request state and render it; they will not own merge rules or persistence.
