import { describe, expect, it } from 'vitest'
import { GridSystem } from '../../src/game/systems/GridSystem'
import { spawnInitialTiles } from '../../src/game/utils/tileGenerator'

describe('GridSystem', () => {
  it('creates a 4 × 4 board with exactly 16 cells', () => {
    const grid = new GridSystem()
    expect(grid.size).toBe(4)
    expect(grid.cellCount).toBe(16)
    expect(grid.getCells()).toHaveLength(16)
  })

  it('reports every cell as empty until a tile is added', () => {
    const grid = new GridSystem()
    expect(grid.getEmptyCells()).toHaveLength(16)
    grid.addTile({ id: 'one', value: 2, row: 2, column: 1 })
    expect(grid.getEmptyCells()).toHaveLength(15)
    expect(grid.hasTile({ row: 2, column: 1 })).toBe(true)
  })
})

describe('initial tile generation', () => {
  it('spawns two tiles into unique positions with valid initial values', () => {
    const values = [0, 0.9, 0.2, 0.01]
    let cursor = 0
    const grid = new GridSystem()
    const tiles = spawnInitialTiles(grid, { random: () => values[cursor++] ?? 0, idFactory: () => `test-${cursor}` })

    expect(tiles).toHaveLength(2)
    expect(grid.tileCount).toBe(2)
    expect(new Set(tiles.map((tile) => `${tile.row}:${tile.column}`)).size).toBe(2)
    expect(tiles.map((tile) => tile.value)).toEqual([2, 4])
  })

  it('handles a full board without adding a tile', () => {
    const grid = new GridSystem()
    for (const cell of grid.getCells()) grid.addTile({ id: cell.key, value: 2, row: cell.row, column: cell.column })

    expect(grid.isFull).toBe(true)
    expect(spawnInitialTiles(grid)).toEqual([])
    expect(grid.tileCount).toBe(16)
  })
})
