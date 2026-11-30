import Phaser from 'phaser'
import { Tile, type TileLayout } from '../objects/Tile'
import type { BoardTile, Direction, GamePhase, GridPosition, MoveResult } from '../systems/board.types'
import { GameStateSystem } from '../systems/GameStateSystem'
import { createNeonButton } from '../../ui/NeonButton'
import { BaseScene, COLORS } from './BaseScene'

type BoardLayout = { left: number; top: number; size: number; cellSize: number; gap: number }
const MOVE_DURATION = 150
const SWIPE_DISTANCE = 36

/** Phaser controller for a pure board state. Movement, merge and game-over rules stay in systems. */
export class GameScene extends BaseScene {
  private session = new GameStateSystem()
  private readonly tileViews = new Map<string, Tile>()
  private phase: GamePhase = 'playing'
  private layout?: BoardLayout
  private scoreText?: Phaser.GameObjects.Text
  private bestText?: Phaser.GameObjects.Text
  private overlay?: Phaser.GameObjects.Container
  private swipeStart?: Phaser.Math.Vector2
  private moveTimer?: Phaser.Time.TimerEvent

  public constructor() { super('GameScene') }

  public create(): void {
    this.startNewGame()
    this.bindInput()
    this.monitorResize(() => this.buildGame(false))
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.disposeTileViews())
  }

  private startNewGame(): void {
    this.moveTimer?.remove(false)
    this.moveTimer = undefined
    this.phase = 'playing'
    this.session.restart()
    this.buildGame(true)
  }

  private buildGame(animateTiles: boolean): void {
    this.disposeTileViews()
    this.children.removeAll(true)
    this.overlay = undefined
    this.createBackdrop()
    const { width, height } = this.scale
    this.layout = this.getBoardLayout(width, height)
    this.createHud(width)
    this.drawBoard(this.layout)
    this.renderTiles(this.layout, animateTiles)
    createNeonButton(this, width / 2 - 170, height - 118, { label: 'RESTART', width: 250, accent: COLORS.cyan, onClick: () => this.startNewGame() })
    createNeonButton(this, width / 2 + 170, height - 118, { label: 'MENU', width: 250, accent: COLORS.ultraviolet, onClick: () => this.scene.start('MenuScene') })
  }

  private createHud(width: number): void {
    this.addLabel(48, 50, 'NUMBER FUSION', 27, '#FFFFFF', { fontStyle: 'bold', letterSpacing: 2 })
    this.addLabel(49, 86, 'BOARD ONLINE', 13, '#37D7E7', { letterSpacing: 3 })
    this.scoreText = this.createScoreCard(width - 257, 49, 'SCORE', this.session.score.score)
    this.bestText = this.createScoreCard(width - 128, 49, 'BEST', this.session.score.bestScore)
    createNeonButton(this, width - 91, 177, { label: 'PAUSE', width: 132, accent: COLORS.ultraviolet, onClick: () => this.pause() }).setScale(0.72)
  }

  private createScoreCard(x: number, y: number, heading: string, value: number): Phaser.GameObjects.Text {
    const card = this.add.graphics()
    card.fillStyle(COLORS.ink, 0.9).fillRoundedRect(x - 58, y, 116, 74, 18).lineStyle(1, COLORS.cyan, 0.28).strokeRoundedRect(x - 58, y, 116, 74, 18)
    this.addLabel(x, y + 19, heading, 11, '#8DA4C8', { letterSpacing: 2 }).setOrigin(0.5)
    return this.addLabel(x, y + 49, String(value), 25, '#FFFFFF', { fontStyle: 'bold' }).setOrigin(0.5)
  }

  private getBoardLayout(width: number, height: number): BoardLayout {
    const size = Math.min(width - 72, height * 0.5)
    const gap = Math.max(11, Math.round(size * 0.022))
    const padding = Math.max(15, Math.round(size * 0.035))
    return { left: (width - size) / 2, top: 295, size, gap, cellSize: (size - padding * 2 - gap * 3) / this.session.grid.size }
  }

  private drawBoard(layout: BoardLayout): void {
    const { left, top, size, cellSize, gap } = layout
    const padding = this.boardPadding(layout)
    const board = this.add.graphics()
    board.fillStyle(0x0f1b35, 0.96).fillRoundedRect(left, top, size, size, 38).lineStyle(2, COLORS.ultraviolet, 0.52).strokeRoundedRect(left, top, size, size, 38)
    for (const cell of this.session.grid.getCells()) {
      const x = left + padding + cell.column * (cellSize + gap)
      const y = top + padding + cell.row * (cellSize + gap)
      board.fillStyle(0x1b2a49, 0.78).fillRoundedRect(x, y, cellSize, cellSize, cellSize * 0.18)
      board.lineStyle(1, COLORS.cyan, 0.12).strokeRoundedRect(x, y, cellSize, cellSize, cellSize * 0.18)
    }
  }

  private renderTiles(layout: BoardLayout, animate: boolean): void {
    for (const tile of this.session.grid.getTiles()) this.createTileView(tile, layout, animate)
  }

  private createTileView(tile: BoardTile, layout: BoardLayout, animate: boolean): void {
    this.tileViews.set(tile.id, new Tile(this, tile, this.tileLayout(tile, layout), animate))
  }

  private tileLayout(position: GridPosition, layout = this.layout): TileLayout {
    if (!layout) throw new Error('Board layout has not been initialised.')
    const padding = this.boardPadding(layout)
    return { x: layout.left + padding + layout.cellSize / 2 + position.column * (layout.cellSize + layout.gap), y: layout.top + padding + layout.cellSize / 2 + position.row * (layout.cellSize + layout.gap), size: layout.cellSize }
  }

  private boardPadding(layout: BoardLayout): number {
    return (layout.size - layout.cellSize * this.session.grid.size - layout.gap * (this.session.grid.size - 1)) / 2
  }

  private bindInput(): void {
    const onKey = (event: KeyboardEvent) => {
      const direction = ({ ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' } as const)[event.code]
      if (direction) this.handleMove(direction)
    }
    const onDown = (pointer: Phaser.Input.Pointer) => {
      this.swipeStart = this.isOnBoard(pointer.x, pointer.y) ? new Phaser.Math.Vector2(pointer.x, pointer.y) : undefined
    }
    const onUp = (pointer: Phaser.Input.Pointer) => {
      if (!this.swipeStart) return
      const deltaX = pointer.x - this.swipeStart.x
      const deltaY = pointer.y - this.swipeStart.y
      this.swipeStart = undefined
      if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < SWIPE_DISTANCE) return
      this.handleMove(Math.abs(deltaX) > Math.abs(deltaY) ? (deltaX > 0 ? 'right' : 'left') : (deltaY > 0 ? 'down' : 'up'))
    }
    this.input.keyboard?.on('keydown', onKey)
    this.input.on('pointerdown', onDown)
    this.input.on('pointerup', onUp)
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.keyboard?.off('keydown', onKey)
      this.input.off('pointerdown', onDown)
      this.input.off('pointerup', onUp)
    })
  }

  private isOnBoard(x: number, y: number): boolean {
    return Boolean(this.layout && x >= this.layout.left && x <= this.layout.left + this.layout.size && y >= this.layout.top && y <= this.layout.top + this.layout.size)
  }

  private handleMove(direction: Direction): void {
    if (this.phase !== 'playing' || !this.layout) return
    const turn = this.session.move(direction)
    if (!turn.move.moved) return
    this.phase = 'animating'
    this.updateScore()
    this.animateMove(turn.move, turn.spawned, turn.gameOver)
  }

  private animateMove(result: MoveResult, spawned: BoardTile | undefined, gameOver: boolean): void {
    for (const motion of result.motions) this.tileViews.get(motion.id)?.animateTo(this.tileLayout(motion.to), MOVE_DURATION)
    this.moveTimer = this.time.delayedCall(MOVE_DURATION, () => {
      for (const merge of result.merges) {
        const survivor = this.session.grid.getTiles().find((tile) => tile.id === merge.survivingTileId)
        const view = this.tileViews.get(merge.survivingTileId)
        if (survivor && view) { view.setLayout(this.tileLayout(survivor)); view.setValue(survivor.value); view.celebrateMerge() }
        this.tileViews.get(merge.consumedTileId)?.destroy()
        this.tileViews.delete(merge.consumedTileId)
      }
      if (spawned && this.layout) this.createTileView(spawned, this.layout, true)
      if (gameOver) this.showGameOver()
      else this.phase = 'playing'
      this.moveTimer = undefined
    })
  }

  private updateScore(): void {
    this.scoreText?.setText(String(this.session.score.score))
    this.bestText?.setText(String(this.session.score.bestScore))
    for (const text of [this.scoreText, this.bestText]) if (text) this.tweens.add({ targets: text, scale: 1.18, duration: 100, yoyo: true, ease: 'Sine.easeOut' })
  }

  private pause(): void {
    if (this.phase !== 'playing') return
    this.phase = 'paused'
    const { width, height } = this.scale
    const dimmer = this.add.rectangle(0, 0, width, height, 0x030712, 0.74).setOrigin(0).setInteractive()
    const panel = this.add.graphics().fillStyle(COLORS.ink, 1).fillRoundedRect(width / 2 - 240, height / 2 - 160, 480, 320, 30).lineStyle(2, COLORS.ultraviolet, 0.7).strokeRoundedRect(width / 2 - 240, height / 2 - 160, 480, 320, 30)
    const title = this.addLabel(width / 2, height / 2 - 65, 'PAUSED', 35, '#FFFFFF', { fontStyle: 'bold', letterSpacing: 5 }).setOrigin(0.5)
    const subtitle = this.addLabel(width / 2, height / 2 - 16, 'Your board is safe.', 19, '#BFD0E9').setOrigin(0.5)
    const resume = createNeonButton(this, width / 2, height / 2 + 84, { label: 'RESUME', width: 230, accent: COLORS.cyan, onClick: () => { this.overlay?.destroy(true); this.overlay = undefined; this.phase = 'playing' } })
    this.overlay = this.add.container(0, 0, [dimmer, panel, title, subtitle, resume]).setDepth(30)
  }

  private showGameOver(): void {
    this.phase = 'game-over'
    const { width, height } = this.scale
    const dimmer = this.add.rectangle(0, 0, width, height, 0x030712, 0.8).setOrigin(0).setInteractive()
    const panel = this.add.graphics().fillStyle(COLORS.ink, 1).fillRoundedRect(width / 2 - 260, height / 2 - 230, 520, 460, 34).lineStyle(2, COLORS.cyan, 0.65).strokeRoundedRect(width / 2 - 260, height / 2 - 230, 520, 460, 34)
    const title = this.addLabel(width / 2, height / 2 - 145, 'GAME OVER', 37, '#FFFFFF', { fontStyle: 'bold', letterSpacing: 4 }).setOrigin(0.5)
    const score = this.addLabel(width / 2, height / 2 - 78, `FINAL SCORE  ${this.session.score.score}`, 20, '#C7FF6B', { letterSpacing: 2 }).setOrigin(0.5)
    const best = this.addLabel(width / 2, height / 2 - 42, `BEST SCORE  ${this.session.score.bestScore}`, 16, '#BFD0E9', { letterSpacing: 2 }).setOrigin(0.5)
    const again = createNeonButton(this, width / 2, height / 2 + 55, { label: 'PLAY AGAIN', width: 290, accent: COLORS.cyan, onClick: () => this.startNewGame() })
    const menu = createNeonButton(this, width / 2, height / 2 + 153, { label: 'MAIN MENU', width: 290, accent: COLORS.ultraviolet, onClick: () => this.scene.start('MenuScene') })
    this.overlay = this.add.container(0, 0, [dimmer, panel, title, score, best, again, menu]).setDepth(30)
  }

  private disposeTileViews(): void {
    for (const tile of this.tileViews.values()) tile.destroy()
    this.tileViews.clear()
  }
}
