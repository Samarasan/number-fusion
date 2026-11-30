import Phaser from 'phaser'
import { COLORS } from '../game/scenes/BaseScene'

export type NeonButtonOptions = { label: string; width: number; accent?: number; onClick: () => void }

/** A compact reusable button with pointer feedback and no scene-level state. */
export function createNeonButton(scene: Phaser.Scene, x: number, y: number, options: NeonButtonOptions): Phaser.GameObjects.Container {
  const height = 104
  const accent = options.accent ?? COLORS.cyan
  const container = scene.add.container(x, y).setSize(options.width, height)
  const glow = scene.add.graphics()
  const face = scene.add.graphics()
  const label = scene.add.text(0, 0, options.label, { fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '27px', fontStyle: 'bold', color: '#FFFFFF', letterSpacing: 3 }).setOrigin(0.5)
  const paint = (hovered: boolean) => {
    glow.clear().fillStyle(accent, hovered ? 0.28 : 0.15).fillRoundedRect(-options.width / 2 - 6, -height / 2 - 6, options.width + 12, height + 12, 29)
    face.clear().fillGradientStyle(hovered ? accent : 0x1b2a4b, hovered ? accent : 0x263b68, 0x152342, 0x101a32, hovered ? 0.96 : 0.98).fillRoundedRect(-options.width / 2, -height / 2, options.width, height, 24).lineStyle(2, accent, hovered ? 0.95 : 0.55).strokeRoundedRect(-options.width / 2, -height / 2, options.width, height, 24)
  }
  paint(false)
  container.add([glow, face, label]).setInteractive({ useHandCursor: true })
  container.on('pointerover', () => { paint(true); scene.tweens.add({ targets: container, scale: 1.025, duration: 120 }) })
  container.on('pointerout', () => { paint(false); scene.tweens.add({ targets: container, scale: 1, duration: 120 }) })
  container.on('pointerdown', () => { scene.tweens.add({ targets: container, scale: 0.97, duration: 70, yoyo: true }); options.onClick() })
  return container
}
