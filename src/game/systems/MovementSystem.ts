import type { BoardTile, Direction, GridPosition, MergeEvent, MoveResult, TileMotion } from './board.types'
import { MergeSystem } from './MergeSystem'

const positionFor = (direction: Direction, line: number, index: number, size: number): GridPosition => {
  const reverse = direction === 'right' || direction === 'down'
  const coordinate = reverse ? size - 1 - index : index
  return direction === 'left' || direction === 'right' ? { row: line, column: coordinate } : { row: coordinate, column: line }
}

const coordinateFor = (tile: BoardTile, direction: Direction): number => direction === 'left' || direction === 'right' ? tile.column : tile.row

/** Resolves a complete turn without mutating input tiles or referring to Phaser. */
export class MovementSystem {
  private readonly merger = new MergeSystem()

  public move(tiles: readonly BoardTile[], direction: Direction, size: number): MoveResult {
    const nextTiles: BoardTile[] = []
    const motions: TileMotion[] = []
    const merges: MergeEvent[] = []
    let scoreDelta = 0

    for (let line = 0; line < size; line += 1) {
      const lineTiles = tiles
        .filter((tile) => (direction === 'left' || direction === 'right' ? tile.row : tile.column) === line)
        .sort((a, b) => coordinateFor(a, direction) - coordinateFor(b, direction) || a.id.localeCompare(b.id))
      if (direction === 'right' || direction === 'down') lineTiles.reverse()

      const settled: Array<{ tile: BoardTile; merged: boolean }> = []
      for (const tile of lineTiles) {
        const previous = settled.at(-1)
        if (previous && !previous.merged && this.merger.canMerge(previous.tile, tile)) {
          const destination = positionFor(direction, line, settled.length - 1, size)
          const merged = { ...this.merger.merge(previous.tile, tile), ...destination }
          settled[settled.length - 1] = { tile: merged, merged: true }
          motions.push({ id: previous.tile.id, from: { row: previous.tile.row, column: previous.tile.column }, to: destination })
          motions.push({ id: tile.id, from: { row: tile.row, column: tile.column }, to: destination })
          merges.push({ survivingTileId: previous.tile.id, consumedTileId: tile.id, at: destination, value: merged.value })
          scoreDelta += merged.value
        } else {
          const destination = positionFor(direction, line, settled.length, size)
          const placed = { ...tile, ...destination }
          settled.push({ tile: placed, merged: false })
          motions.push({ id: tile.id, from: { row: tile.row, column: tile.column }, to: destination })
        }
      }
      nextTiles.push(...settled.map(({ tile }) => tile))
    }

    return { tiles: nextTiles, scoreDelta, motions, merges, moved: motions.some((motion) => motion.from.row !== motion.to.row || motion.from.column !== motion.to.column) || merges.length > 0 }
  }

  public isGameOver(tiles: readonly BoardTile[], size: number): boolean {
    if (tiles.length < size * size) return false
    const values = new Map(tiles.map((tile) => [`${tile.row}:${tile.column}`, tile.value]))
    for (const tile of tiles) {
      if (values.get(`${tile.row + 1}:${tile.column}`) === tile.value || values.get(`${tile.row}:${tile.column + 1}`) === tile.value) return false
    }
    return true
  }
}
