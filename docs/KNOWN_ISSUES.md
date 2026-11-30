# Known Issues — Release Candidate

No critical or high-priority known issues remain from the Milestone 7 release checks.

## Monitored limitations

- The production JavaScript bundle is approximately **1.3 MB uncompressed** (**~365 kB gzip**). Phaser 4 is the sole runtime dependency and accounts for the substantial runtime footprint. Splitting this single-scene game would add loading complexity without a demonstrated stability or delivery benefit, so no code-splitting change was made.
- The game uses a portrait-first fixed design canvas with FIT scaling. On wide desktop displays this intentionally leaves side margins rather than stretching the game field.
- Background music is not included; the persisted music preference is reserved for a future music track. Synthesised interaction sound can be toggled in the pause panel.

## Reporting

Include device/browser details, viewport dimensions, steps to reproduce, and a screenshot or recording where possible. Treat any tile overlap, stuck overlay, lost score, failed input, or console error as a release-blocking report.
