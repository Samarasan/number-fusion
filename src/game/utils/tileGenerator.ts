import { INITIAL_FOUR_PROBABILITY, INITIAL_TILE_COUNT } from '../config/board.config'
import { GridSystem } from '../systems/GridSystem'
import type { BoardTile } from '../systems/board.types'

export type RandomSource = () => number
export type InitialTileOptions = {
  count?: number
  fourProbability?: number
  random?: RandomSource
  idFactory?: () => string
}

let nextTileId = 1
const defaultIdFactory = (): string => `tile-${nextTileId++}`

/** Adds randomly positioned initial tiles to a board without knowing how they are rendered. */
export function spawnInitialTiles(grid: GridSystem, options: InitialTileOptions = {}): BoardTile[] {
  const count = options.count ?? INITIAL_TILE_COUNT
  const fourProbability = options.fourProbability ?? INITIAL_FOUR_PROBABILITY
  const random = options.random ?? Math.random
  const idFactory = options.idFactory ?? defaultIdFactory
  if (count < 0 || !Number.isInteger(count)) throw new Error('Tile count must be a non-negative integer.')
  if (fourProbability < 0 || fourProbability > 1) throw new Error('Four-tile probability must be between 0 and 1.')

  const available = grid.getEmptyCells()
  const spawned: BoardTile[] = []
  while (spawned.length < count && available.length > 0) {
    const index = Math.min(available.length - 1, Math.floor(random() * available.length))
    const cell = available.splice(index, 1)[0]
    const tile: BoardTile = { id: idFactory(), value: random() < fourProbability ? 4 : 2, row: cell.row, column: cell.column }
    grid.addTile(tile)
    spawned.push(tile)
  }
  return spawned
}
