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
