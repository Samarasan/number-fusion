export interface GridPosition {
  row: number
  column: number
}

export interface BoardTile {
  id: string
  value: number
  row: number
  column: number
}

export type Direction = 'up' | 'down' | 'left' | 'right'
export type GamePhase = 'playing' | 'animating' | 'paused' | 'game-over'

export interface TileMotion {
  id: string
  from: GridPosition
  to: GridPosition
}

export interface MergeEvent {
  survivingTileId: string
  consumedTileId: string
  at: GridPosition
  value: number
}

export interface MoveResult {
  tiles: BoardTile[]
  moved: boolean
  scoreDelta: number
  motions: TileMotion[]
  merges: MergeEvent[]
}

export interface BoardCell extends GridPosition {
  key: string
}
