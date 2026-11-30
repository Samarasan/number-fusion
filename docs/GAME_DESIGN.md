# Number Fusion — Game Design

## Core loop

Number Fusion is a 4 × 4 sliding number puzzle. A game begins with two tiles. The player moves the entire board in one of four directions, combines equal values, gains score, and receives one new tile after every valid move. The objective is to keep the board playable and improve the best score.

## Movement and merging

- Input supports arrow keys, WASD, and directional swipes that begin on the board.
- Every tile travels as far as possible in the requested direction.
- Equal tiles merge into one tile with double the value.
- A resulting tile cannot merge again during that same move.
- Each original tile can participate in only one merge per move.
- A move that changes neither positions nor values is invalid and does not add a tile.

## Tile generation and scoring

- A new game starts with two random tiles in unique empty cells.
- A valid move generates exactly one tile in an empty cell.
- Initial and generated tiles are predominantly `2`; `4` has a configurable 10% probability.
- Each merge adds the resulting tile value to the current score.
- Best score persists locally in the browser and is retained across restarts.

## Game state

The game cycles through Playing, Animating, Paused, and Game Over. Input is ignored outside Playing, preventing overlapping turns while motion and merge feedback complete.

## End condition

The game ends only when the board is full and no horizontal or vertical neighbouring pair has the same value. The result screen offers Play Again and Main Menu actions.

## Signature feature exploration

| Concept | Player value | Complexity | Recommendation |
| --- | --- | --- | --- |
| **Fusion Streak** — consecutive merges within a short number of turns add a cosmetic multiplier trail. | Makes planning feel rewarding without changing move rules. | Medium | **Recommended for a future milestone**: distinct but low-risk. |
| **Daily Pattern** — one shared fixed opening board each day. | Encourages return play and friendly comparison. | Medium-high | Requires date/platform considerations. |
| **Pulse Tile** — a rare tile that awards a visual bonus when merged. | Adds surprise. | High | Risks changing the core rules too early. |

No signature feature is implemented in Milestone 5; the existing core rules are unchanged.

## Fusion Streak — Milestone 6 implementation proposal

Fusion Streak was selected over Daily Pattern and Pulse Tile because it rewards the player for noticing and creating existing merge opportunities without requiring a service, a changing opening board, a rare tile type, or a rules exception. It is the lowest-risk way to give the game a recognisable moment-to-moment identity while preserving the familiar clarity of the 4 × 4 puzzle.

- A **merge turn** is a valid board move containing one or more normal equal-value merges. It increases the streak by exactly one, regardless of how many pairs merge in that turn.
- A valid move containing no merge resets the streak to zero. Invalid moves do not change it, because they do not advance the game state.
- Fixed milestones are **3, 5, and 8** consecutive merge turns. Reaching a milestone emits a one-time event for that turn; continuing beyond it does not repeatedly emit the same milestone.
- The streak is presentation-only: it grants **no points, multipliers, tile spawns, movement advantages, or rule changes**. Ordinary merge values remain the sole scoring rule.
- The HUD shows the current streak only once it is active. A milestone produces a brief, dismissible-free celebration banner and a small counter pulse; the board remains locked only for its existing move animation.
- `FusionStreakSystem` receives only whether a resolved valid turn contained a merge and exposes a deterministic event `{ streak, previousStreak, reset, milestone? }`. It owns no Phaser objects or timing, so state transitions can be unit tested directly.
- Restarting starts a fresh streak at zero. A new session does not persist a streak, preventing stale or unfair carryover.

### Delivered behaviour

Milestone 6 implements this proposal exactly. The HUD exposes `FUSION STREAK ×n` after a merge turn; a valid non-merge turn clears it. Milestone celebrations are visual-only. Existing score, merge, movement, spawn, and game-over rules remain unchanged.
