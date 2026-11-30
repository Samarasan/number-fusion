import Phaser from 'phaser'
import { Tile, type TileLayout } from '../objects/Tile'
import { GridSystem } from '../systems/GridSystem'
import type { BoardTile } from '../systems/board.types'
import { spawnInitialTiles } from '../utils/tileGenerator'
import { createNeonButton } from '../../ui/NeonButton'
import { BaseScene, COLORS } from './BaseScene'

type BoardLayout = {
  left: number
  top: number
  size: number
  cellSize: number
  gap: number
}

/** Game HUD and board rendering only. Movement and merge behavior deliberately do not exist here yet. */
export class GameScene extends BaseScene {
  private grid = new GridSystem()
  private readonly tileViews = new Map<string, Tile>()
  private pauseOverlay?: Phaser.GameObjects.Container

  public constructor() { super('GameScene') }

  public create(): void {
    this.startNewGame()
    this.monitorResize(() => this.buildGame(false))
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.disposeTileViews())
  }

  private startNewGame(): void {
    this.grid = new GridSystem()
    spawnInitialTiles(this.grid)
    this.buildGame(true)
  }

  private buildGame(animateTiles: boolean): void {
    this.disposeTileViews()
    this.children.removeAll(true)
    this.pauseOverlay = undefined
    this.createBackdrop()
    const { width, height } = this.scale
    const layout = this.getBoardLayout(width, height)
    this.createHud(width)
    this.drawBoard(layout)
    this.renderTiles(layout, animateTiles)
    createNeonButton(this, width / 2 - 170, height - 118, { label: 'RESTART', width: 250, accent: COLORS.cyan, onClick: () => this.startNewGame() })
    createNeonButton(this, width / 2 + 170, height - 118, { label: 'MENU', width: 250, accent: COLORS.ultraviolet, onClick: () => this.scene.start('MenuScene') })
  }

  private createHud(width: number): void {
    this.addLabel(48, 50, 'NUMBER FUSION', 27, '#FFFFFF', { fontStyle: 'bold', letterSpacing: 2 })
    this.addLabel(49, 86, 'BOARD ONLINE', 13, '#37D7E7', { letterSpacing: 3 })
    this.createScoreCard(width - 257, 49, 'SCORE', '0')
    this.createScoreCard(width - 128, 49, 'BEST', '0')
    createNeonButton(this, width - 91, 177, { label: 'PAUSE', width: 132, accent: COLORS.ultraviolet, onClick: () => this.showPauseOverlay() }).setScale(0.72)
  }

  private createScoreCard(x: number, y: number, heading: string, value: string): void {
    const card = this.add.graphics()
    card.fillStyle(COLORS.ink, 0.9).fillRoundedRect(x - 58, y, 116, 74, 18).lineStyle(1, COLORS.cyan, 0.28).strokeRoundedRect(x - 58, y, 116, 74, 18)
    this.addLabel(x, y + 19, heading, 11, '#8DA4C8', { letterSpacing: 2 }).setOrigin(0.5)
    this.addLabel(x, y + 49, value, 25, '#FFFFFF', { fontStyle: 'bold' }).setOrigin(0.5)
  }

  private getBoardLayout(width: number, height: number): BoardLayout {
    const size = Math.min(width - 72, height * 0.5)
    const gap = Math.max(11, Math.round(size * 0.022))
    const padding = Math.max(15, Math.round(size * 0.035))
    const cellSize = (size - padding * 2 - gap * 3) / this.grid.size
    return { left: (width - size) / 2, top: 295, size, cellSize, gap }
  }

  private drawBoard(layout: BoardLayout): void {
    const { left, top, size, cellSize, gap } = layout
    const padding = (size - cellSize * this.grid.size - gap * (this.grid.size - 1)) / 2
    const board = this.add.graphics()
    board.fillStyle(0x0f1b35, 0.96).fillRoundedRect(left, top, size, size, 38).lineStyle(2, COLORS.ultraviolet, 0.52).strokeRoundedRect(left, top, size, size, 38)
    for (const cell of this.grid.getCells()) {
      const x = left + padding + cell.column * (cellSize + gap)
      const y = top + padding + cell.row * (cellSize + gap)
      board.fillStyle(0x1b2a49, 0.78).fillRoundedRect(x, y, cellSize, cellSize, cellSize * 0.18)
      board.lineStyle(1, COLORS.cyan, 0.12).strokeRoundedRect(x, y, cellSize, cellSize, cellSize * 0.18)
    }
  }

  private renderTiles(layout: BoardLayout, animate: boolean): void {
    for (const tile of this.grid.getTiles()) this.createTileView(tile, layout, animate)
  }

  private createTileView(tile: BoardTile, layout: BoardLayout, animate: boolean): void {
    const padding = (layout.size - layout.cellSize * this.grid.size - layout.gap * (this.grid.size - 1)) / 2
    const tileLayout: TileLayout = {
      x: layout.left + padding + layout.cellSize / 2 + tile.column * (layout.cellSize + layout.gap),
      y: layout.top + padding + layout.cellSize / 2 + tile.row * (layout.cellSize + layout.gap),
      size: layout.cellSize,
    }
    this.tileViews.set(tile.id, new Tile(this, tile, tileLayout, animate))
  }

  private showPauseOverlay(): void {
    if (this.pauseOverlay) return
    const { width, height } = this.scale
    const dimmer = this.add.rectangle(0, 0, width, height, 0x030712, 0.74).setOrigin(0).setInteractive()
    const panel = this.add.graphics().fillStyle(COLORS.ink, 1).fillRoundedRect(width / 2 - 240, height / 2 - 160, 480, 320, 30).lineStyle(2, COLORS.ultraviolet, 0.7).strokeRoundedRect(width / 2 - 240, height / 2 - 160, 480, 320, 30)
    const title = this.addLabel(width / 2, height / 2 - 65, 'PAUSED', 35, '#FFFFFF', { fontStyle: 'bold', letterSpacing: 5 }).setOrigin(0.5)
    const subtitle = this.addLabel(width / 2, height / 2 - 16, 'Your board is safe.', 19, '#BFD0E9').setOrigin(0.5)
    const resume = createNeonButton(this, width / 2, height / 2 + 84, { label: 'RESUME', width: 230, accent: COLORS.cyan, onClick: () => { this.pauseOverlay?.destroy(true); this.pauseOverlay = undefined } })
    this.pauseOverlay = this.add.container(0, 0, [dimmer, panel, title, subtitle, resume]).setDepth(30)
  }

  private disposeTileViews(): void {
    for (const tile of this.tileViews.values()) tile.destroy()
    this.tileViews.clear()
  }
}
