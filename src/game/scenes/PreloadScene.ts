import { BaseScene, COLORS } from './BaseScene'

export class PreloadScene extends BaseScene {
  public constructor() { super('PreloadScene') }
  public create(): void {
    this.createBackdrop()
    const { width, height } = this.scale
    const brand = this.addLabel(width / 2, height * 0.36, 'JUROSH  INTERACTIVE', 20, '#37D7E7', { letterSpacing: 5 }).setOrigin(0.5)
    const title = this.addLabel(width / 2, height * 0.45, 'NUMBER\nFUSION', 60, '#FFFFFF', { align: 'center', fontStyle: 'bold', lineSpacing: 4 }).setOrigin(0.5)
    const track = this.add.graphics()
    const pulse = this.add.graphics()
    track.fillStyle(0xffffff, 0.1).fillRoundedRect(width * 0.2, height * 0.63, width * 0.6, 8, 4)
    pulse.fillStyle(COLORS.cyan, 0.9).fillRoundedRect(width * 0.2, height * 0.63, width * 0.18, 8, 4)
    this.tweens.add({ targets: pulse, x: width * 0.42, duration: 750, ease: 'Sine.easeInOut', yoyo: true, repeat: -1 })
    this.tweens.add({ targets: [brand, title], alpha: 0.72, duration: 900, yoyo: true, repeat: -1 })
    this.time.delayedCall(900, () => this.scene.start('MenuScene'))
  }
}
