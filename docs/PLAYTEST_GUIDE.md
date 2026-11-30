# Number Fusion — External Playtest Guide

## Build and host

1. Run `npm ci` and `npm run build`.
2. Serve the generated `dist/` directory with any static HTTPS host, or use `npm run preview` for a local review.
3. Open the hosted URL on a modern Chrome, Safari, or Firefox browser. No account, download, or network service is required after loading.

## Suggested playtest path

1. Start a new game and complete or skip the Quick Start tutorial.
2. Make several moves using swipes (mobile) or arrow/WASD keys (desktop).
3. Confirm that equal numbers merge, score increases by the merged value, and one tile appears only after a valid move.
4. Create consecutive merge turns and note the Fusion Streak counter and milestone celebration.
5. Pause, toggle sound, resume, restart, and return to the main menu.
6. Refresh the browser. Confirm the best score and completed tutorial preference are retained.

## Feedback prompts

- Were tile values, streak feedback, and score easy to read at a glance?
- Did any swipe fail, accidentally scroll, or feel delayed?
- Did Fusion Streak feel rewarding without being confusing or changing the rules?
- Was any control cramped, clipped, or hard to tap?
- Did sound feedback feel appropriate at its default level?

## Test environments

Please record browser, device, viewport size, and whether sound was enabled with any issue report. The release candidate was verified at 320 × 568, 360 × 800, 390 × 844, 430 × 932, and a 1280 × 800 desktop viewport.
