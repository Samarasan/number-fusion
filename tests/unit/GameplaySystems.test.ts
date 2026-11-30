import { describe, expect, it } from 'vitest'
import { GameStateSystem } from '../../src/game/systems/GameStateSystem'
import { MovementSystem } from '../../src/game/systems/MovementSystem'
import { ScoreSystem, type ScoreStorage } from '../../src/game/systems/ScoreSystem'
import type { BoardTile, Direction } from '../../src/game/systems/board.types'

const tiles = (...entries: Array<[number, number, number]>): BoardTile[] => entries.map(([value, row, column], index) => ({ id: `t${index}`, value, row, column }))
const resolve = (direction: Direction, input: BoardTile[]) => new MovementSystem().move(input, direction, 4)
const cells = (input: readonly BoardTile[]) => input.map((tile) => [tile.value, tile.row, tile.column]).sort((a, b) => a[1] - b[1] || a[2] - b[2])

describe('MovementSystem', () => {
  it('slides in every direction', () => {
    expect(cells(resolve('left', tiles([2, 1, 3])).tiles)).toEqual([[2, 1, 0]])
    expect(cells(resolve('right', tiles([2, 1, 0])).tiles)).toEqual([[2, 1, 3]])
    expect(cells(resolve('up', tiles([2, 3, 1])).tiles)).toEqual([[2, 0, 1]])
    expect(cells(resolve('down', tiles([2, 0, 1])).tiles)).toEqual([[2, 3, 1]])
  })

  it('merges equal tiles and awards the result value', () => {
    const result = resolve('left', tiles([2, 0, 0], [2, 0, 2]))
    expect(cells(result.tiles)).toEqual([[4, 0, 0]])
    expect(result.scoreDelta).toBe(4)
    expect(result.merges).toHaveLength(1)
  })

  it('does not merge unequal neighbours', () => {
    const result = resolve('left', tiles([2, 0, 1], [4, 0, 3]))
    expect(cells(result.tiles)).toEqual([[2, 0, 0], [4, 0, 1]])
    expect(result.scoreDelta).toBe(0)
  })

  it('prevents a newly merged tile from merging again in the same move', () => {
    const result = resolve('left', tiles([2, 0, 0], [2, 0, 1], [2, 0, 2], [2, 0, 3]))
    expect(cells(result.tiles)).toEqual([[4, 0, 0], [4, 0, 1]])
    expect(result.scoreDelta).toBe(8)
  })

  it('marks unchanged boards as invalid moves', () => {
    const result = resolve('left', tiles([2, 0, 0], [4, 0, 1]))
    expect(result.moved).toBe(false)
    expect(result.scoreDelta).toBe(0)
  })

  it('detects game over only for a full board without adjacent equals', () => {
    const system = new MovementSystem()
    const locked = tiles(...Array.from({ length: 16 }, (_, index) => [((Math.floor(index / 4) + index) % 2 === 0 ? 2 : 4), Math.floor(index / 4), index % 4] as [number, number, number]))
    expect(system.isGameOver(locked, 4)).toBe(true)
    expect(system.isGameOver([...locked.slice(0, 1), { ...locked[1], value: locked[0].value }, ...locked.slice(2)], 4)).toBe(false)
  })
})

describe('GameStateSystem', () => {
  const deterministic = () => 0

  it('adds exactly one tile only after a valid move', () => {
    const game = new GameStateSystem({ random: deterministic, idFactory: (() => { let id = 0; return () => `id-${id++}` })() })
    game.restart()
    game.grid.replaceTiles(tiles([2, 0, 1]))
    const valid = game.move('left')
    expect(valid.move.moved).toBe(true)
    expect(valid.spawned).toBeDefined()
    expect(game.grid.tileCount).toBe(2)
    const invalid = game.move('left')
    expect(invalid.move.moved).toBe(false)
    expect(invalid.spawned).toBeUndefined()
    expect(game.grid.tileCount).toBe(2)
  })

  it('resets the current score but retains the best score on restart', () => {
    const game = new GameStateSystem({ random: deterministic, idFactory: (() => { let id = 0; return () => `id-${id++}` })() })
    game.restart()
    game.grid.replaceTiles(tiles([2, 0, 0], [2, 0, 1]))
    game.move('left')
    expect(game.score.score).toBe(4)
    game.restart()
    expect(game.score.score).toBe(0)
    expect(game.score.bestScore).toBe(4)
    expect(game.grid.tileCount).toBe(2)
  })
})

describe('ScoreSystem', () => {
  it('persists the best score through an injected storage boundary', () => {
    const data = new Map<string, string>()
    const storage: ScoreStorage = { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
    const first = new ScoreSystem(storage)
    first.add(16)
    const restored = new ScoreSystem(storage)
    expect(restored.bestScore).toBe(16)
  })
})
