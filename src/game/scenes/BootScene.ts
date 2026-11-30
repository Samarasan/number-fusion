import Phaser from 'phaser'

export class BootScene extends Phaser.Scene {
  public constructor() { super('BootScene') }
  public create(): void {
    this.game.canvas.setAttribute('aria-label', 'Number Fusion game')
    this.scene.start('PreloadScene')
  }
}
