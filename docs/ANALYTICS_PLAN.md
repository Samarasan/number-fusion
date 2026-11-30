# Number Fusion — Optional Privacy-Conscious Measurement Plan

## Principles

- Analytics is optional and is **not implemented** in the release candidate.
- Do not collect names, emails, advertising identifiers, precise location, IP addresses, or cross-site identifiers.
- Use aggregate, event-only telemetry only after an explicit product/privacy review.
- Offer a clear opt-out before activating analytics in a public build.

## Proposed event schema

| Event | Trigger | Minimal properties | Product question |
| --- | --- | --- | --- |
| `game_loaded` | Phaser menu becomes available | anonymous session-local ID, viewport bucket | Does the game load successfully? |
| `game_started` | Play starts a board | input mode | Do visitors start a game? |
| `tutorial_completed` | Tutorial Start or Skip action | completion method | Is onboarding completed? |
| `first_move` | First valid move of a game | input mode | Do players understand controls? |
| `first_merge` | First merge of a game | move count | Do players discover the core loop? |
| `fusion_streak_reached` | Each streak milestone | milestone only | Is the differentiating feedback encountered? |
| `game_over` | Board ends | final score, highest tile, move count | How long and how far are games played? |
| `replay` | Play Again starts a new board | none | Do players re-engage? |
| `session_duration` | Visibility end or game-over | rounded elapsed seconds | How long are sessions? |

## Handling

Use a short-lived random session ID held only in memory, round durations to seconds, and send no raw interaction trails. Aggregate reports should use coarse viewport buckets rather than full device fingerprints. Do not store or transmit local score/history data beyond the listed aggregate event properties.
