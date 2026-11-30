import Phaser from 'phaser'

export const COLORS = {
  navy: 0x0a1020,
  cyan: 0x37d7e7,
  ultraviolet: 0x795cfa,
  lime: 0xc7ff6b,
  white: 0xffffff,
  ink: 0x111a31,
} as const

/** Common presentational utilities; gameplay state deliberately lives outside scenes. */
export abstract class BaseScene extends Phaser.Scene {
  private resizeHandler?: () => void

  protected createBackdrop(): void {
    const { width, height } = this.scale
    const surface = this.add.graphics().setDepth(-10)
    surface.fillGradientStyle(COLORS.navy, 0x101f41, 0x0e1630, COLORS.navy, 1, 1, 1, 1)
    surface.fillRect(0, 0, width, height)
    surface.fillStyle(COLORS.ultraviolet, 0.13).fillCircle(width * 0.88, height * 0.17, width * 0.43)
    surface.fillStyle(COLORS.cyan, 0.08).fillCircle(width * 0.08, height * 0.74, width * 0.35)
    const sparkles = this.add.graphics().setDepth(-9)
    for (let index = 0; index < 20; index += 1) {
      sparkles.fillStyle(index % 3 === 0 ? COLORS.cyan : COLORS.white, 0.14).fillCircle((index * 137) % width, (index * 197) % height, 2)
    }
    this.tweens.add({ targets: sparkles, alpha: 0.45, duration: 2800, yoyo: true, repeat: -1 })
  }

  protected monitorResize(render: () => void): void {
    this.resizeHandler = render
    this.scale.on(Phaser.Scale.Events.RESIZE, render)
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.resizeHandler) this.scale.off(Phaser.Scale.Events.RESIZE, this.resizeHandler)
    })
  }

  protected addLabel(x: number, y: number, text: string, size: number, color = '#FFFFFF', style: Phaser.Types.GameObjects.Text.TextStyle = {}): Phaser.GameObjects.Text {
    return this.add.text(x, y, text, { fontFamily: 'Arial, Helvetica, sans-serif', fontSize: `${size}px`, color, ...style })
  }
}
