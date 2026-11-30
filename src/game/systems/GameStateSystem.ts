import { BOARD_SIZE, INITIAL_TILE_COUNT } from '../config/board.config'
import { spawnInitialTiles, type InitialTileOptions } from '../utils/tileGenerator'
import type { BoardTile, Direction, MoveResult } from './board.types'
import { GridSystem } from './GridSystem'
import { MovementSystem } from './MovementSystem'
import { ScoreSystem, type ScoreStorage } from './ScoreSystem'

export interface TurnResult {
  move: MoveResult
  spawned?: BoardTile
  gameOver: boolean
}

/** Pure game-session coordinator: a turn changes state only when movement is valid. */
export class GameStateSystem {
  public grid: GridSystem
  public readonly score: ScoreSystem
  private readonly movement = new MovementSystem()
  private readonly generatorOptions: InitialTileOptions

  public constructor(options: InitialTileOptions = {}, storage?: ScoreStorage, size = BOARD_SIZE) {
    this.grid = new GridSystem(size)
    this.score = new ScoreSystem(storage)
    this.generatorOptions = options
  }

  public restart(): BoardTile[] {
    this.grid = new GridSystem(this.grid.size)
    this.score.reset()
    return spawnInitialTiles(this.grid, { ...this.generatorOptions, count: INITIAL_TILE_COUNT })
  }

  public move(direction: Direction): TurnResult {
    const move = this.movement.move(this.grid.getTiles(), direction, this.grid.size)
    if (!move.moved) return { move, gameOver: this.movement.isGameOver(this.grid.getTiles(), this.grid.size) }
    this.grid.replaceTiles(move.tiles)
    this.score.add(move.scoreDelta)
    const spawned = spawnInitialTiles(this.grid, { ...this.generatorOptions, count: 1 })[0]
    return { move, spawned, gameOver: this.movement.isGameOver(this.grid.getTiles(), this.grid.size) }
  }
}
