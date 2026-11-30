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

export interface BoardCell extends GridPosition {
  key: string
}
