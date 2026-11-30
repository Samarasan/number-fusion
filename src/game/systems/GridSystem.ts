import { BOARD_SIZE } from '../config/board.config'
import type { BoardCell, BoardTile, GridPosition } from './board.types'

/** Pure board state. It intentionally contains no Phaser display objects or movement rules. */
export class GridSystem {
  public readonly size: number
  private readonly tilesByCell = new Map<string, BoardTile>()

  public constructor(size = BOARD_SIZE) {
    if (!Number.isInteger(size) || size < 1) throw new Error('Board size must be a positive integer.')
    this.size = size
  }

  public get cellCount(): number { return this.size * this.size }
  public get tileCount(): number { return this.tilesByCell.size }
  public get isFull(): boolean { return this.tileCount === this.cellCount }

  public getCells(): BoardCell[] {
    const cells: BoardCell[] = []
    for (let row = 0; row < this.size; row += 1) {
      for (let column = 0; column < this.size; column += 1) cells.push({ row, column, key: this.toKey({ row, column }) })
    }
    return cells
  }

  public getEmptyCells(): BoardCell[] {
    return this.getCells().filter((cell) => !this.tilesByCell.has(cell.key))
  }

  public getTiles(): readonly BoardTile[] { return [...this.tilesByCell.values()] }
  public hasTile(position: GridPosition): boolean { return this.tilesByCell.has(this.toKey(position)) }

  public addTile(tile: BoardTile): void {
    this.assertInBounds(tile)
    const key = this.toKey(tile)
    if (this.tilesByCell.has(key)) throw new Error(`Cell ${key} is already occupied.`)
    this.tilesByCell.set(key, { ...tile })
  }

  /** Reserved for future move/merge systems. */
  public removeTile(position: GridPosition): BoardTile | undefined {
    const key = this.toKey(position)
    const tile = this.tilesByCell.get(key)
    this.tilesByCell.delete(key)
    return tile
  }

  public clear(): void { this.tilesByCell.clear() }

  public replaceTiles(tiles: readonly BoardTile[]): void {
    this.clear()
    for (const tile of tiles) this.addTile(tile)
  }

  private toKey(position: GridPosition): string { return `${position.row}:${position.column}` }
  private assertInBounds(position: GridPosition): void {
    if (position.row < 0 || position.row >= this.size || position.column < 0 || position.column >= this.size) {
      throw new Error(`Position ${position.row}:${position.column} is outside the board.`)
    }
  }
}
