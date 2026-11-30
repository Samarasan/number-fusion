import { describe, expect, it } from 'vitest'
import { GameStateSystem } from '../../src/game/systems/GameStateSystem'
import { ScoreSystem, type ScoreStorage } from '../../src/game/systems/ScoreSystem'
import type { Direction } from '../../src/game/systems/board.types'

describe('release regression coverage', () => {
  it('keeps the board valid and score monotonic during a 500-turn simulated session', () => {
    let id = 0
    const game = new GameStateSystem({ random: () => 0, idFactory: () => `endurance-${id++}` })
    const directions: Direction[] = ['left', 'up', 'right', 'down']
    game.restart()

    for (let turnNumber = 0; turnNumber < 500; turnNumber += 1) {
      const previousScore = game.score.score
      const turn = game.move(directions[turnNumber % directions.length])
      const positions = game.grid.getTiles().map((tile) => `${tile.row}:${tile.column}`)
      expect(game.grid.tileCount).toBeLessThanOrEqual(16)
      expect(new Set(positions).size).toBe(positions.length)
      expect(game.score.score).toBeGreaterThanOrEqual(previousScore)
      if (turn.gameOver) {
        game.restart()
        expect(game.grid.tileCount).toBe(2)
        expect(game.score.score).toBe(0)
      }
    }
  })

  it('continues without crashing when browser storage is unavailable', () => {
    const unavailable: ScoreStorage = {
      getItem: () => { throw new Error('storage disabled') },
      setItem: () => { throw new Error('storage disabled') },
    }
    const score = new ScoreSystem(unavailable)
    score.add(32)
    expect(score.score).toBe(32)
    expect(score.bestScore).toBe(32)
  })
})
