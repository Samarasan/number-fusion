import Phaser from 'phaser'
import type { BoardTile } from '../systems/board.types'
import { COLORS } from '../scenes/BaseScene'

export interface TileLayout {
  x: number
  y: number
  size: number
}

/** Phaser view for one immutable board identity; board state remains in GridSystem. */
export class Tile {
  public readonly id: string
  private readonly scene: Phaser.Scene
  private readonly container: Phaser.GameObjects.Container
  private readonly face: Phaser.GameObjects.Graphics
  private readonly label: Phaser.GameObjects.Text
  private layout: TileLayout
  private value: number
  private readonly motionEnabled: boolean

  public constructor(scene: Phaser.Scene, model: BoardTile, layout: TileLayout, animate = true, reducedMotion = false) {
    this.scene = scene
    this.id = model.id
    this.value = model.value
    this.layout = layout
    this.motionEnabled = !reducedMotion
    this.container = scene.add.container(layout.x, layout.y)
    this.face = scene.add.graphics()
    this.label = scene.add.text(0, 0, String(model.value), { fontFamily: 'Arial, Helvetica, sans-serif', fontStyle: 'bold', color: '#FFFFFF' }).setOrigin(0.5)
    this.container.add([this.face, this.label])
    this.redraw()
    if (animate) {
      this.container.setScale(0.68).setAlpha(0)
      scene.tweens.add({ targets: this.container, scale: 1, alpha: 1, duration: 220, ease: 'Back.Out' })
    }
  }

  public setLayout(layout: TileLayout): void { this.layout = layout; this.container.setPosition(layout.x, layout.y); this.redraw() }
  public setValue(value: number): void { this.value = value; this.label.setText(String(value)); this.redraw() }
  public animateTo(layout: TileLayout, duration: number): void {
    this.layout = layout
    if (duration <= 0) { this.container.setPosition(layout.x, layout.y); return }
    this.scene.tweens.add({ targets: this.container, x: layout.x, y: layout.y, duration, ease: 'Cubic.easeOut' })
  }
  public celebrateMerge(): void {
    if (!this.motionEnabled) return
    this.scene.tweens.add({ targets: this.container, scale: 1.13, duration: 90, yoyo: true, ease: 'Back.Out' })
  }
  public destroy(): void { this.container.destroy(true) }

  private redraw(): void {
    const { size } = this.layout
    const palette = this.value === 2 ? { color: COLORS.cyan, shadow: 0x16495b } : this.value === 4 ? { color: COLORS.ultraviolet, shadow: 0x312369 } : { color: COLORS.lime, shadow: 0x466521 }
    this.face.clear()
      .fillStyle(palette.shadow, 0.5).fillRoundedRect(-size / 2 + 5, -size / 2 + 8, size - 4, size - 3, size * 0.19)
      .fillGradientStyle(palette.color, palette.color, 0x20355a, 0x162543, 0.96, 0.86, 1, 1).fillRoundedRect(-size / 2, -size / 2, size, size, size * 0.19)
      .lineStyle(2, palette.color, 0.84).strokeRoundedRect(-size / 2, -size / 2, size, size, size * 0.19)
    const digits = String(this.value).length
    const proportion = digits >= 5 ? 0.3 : digits >= 4 ? 0.34 : 0.42
    this.label.setFontSize(Math.max(26, Math.floor(size * proportion)))
  }
}
