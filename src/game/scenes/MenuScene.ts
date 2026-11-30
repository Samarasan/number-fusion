import Phaser from 'phaser'
import { BaseScene, COLORS } from './BaseScene'
import { createNeonButton } from '../../ui/NeonButton'
import { ScoreSystem } from '../systems/ScoreSystem'

export class MenuScene extends BaseScene {
  private overlay?: Phaser.GameObjects.Container
  private score?: ScoreSystem

  public constructor() { super('MenuScene') }
  public create(): void {
    this.score = new ScoreSystem()
    this.buildMenu()
    this.monitorResize(() => this.buildMenu())
    const playWithKeyboard = (event: KeyboardEvent) => {
      if ((event.code === 'Enter' || event.code === 'Space') && !this.overlay) this.scene.start('GameScene')
    }
    this.input.keyboard?.on('keydown', playWithKeyboard)
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.input.keyboard?.off('keydown', playWithKeyboard))
  }

  private buildMenu(): void {
    this.children.removeAll(true)
    this.createBackdrop()
    const { width, height } = this.scale
    this.addLabel(width / 2, 104, 'JUROSH  INTERACTIVE', 17, '#37D7E7', { letterSpacing: 5 }).setOrigin(0.5)
    this.addLabel(width / 2, height * 0.29, 'NUMBER', 72, '#FFFFFF', { fontStyle: 'bold', letterSpacing: 8 }).setOrigin(0.5)
    this.addLabel(width / 2, height * 0.36, 'FUSION', 72, '#C7FF6B', { fontStyle: 'bold', letterSpacing: 8 }).setOrigin(0.5)
    this.addLabel(width / 2, height * 0.42, 'PLAY BEYOND THE ORDINARY', 16, '#A8BCD8', { letterSpacing: 3 }).setOrigin(0.5)
    const bestCard = this.add.graphics()
    bestCard.fillStyle(COLORS.ink, 0.82).fillRoundedRect(width / 2 - 132, height * 0.5 - 46, 264, 92, 24).lineStyle(1, COLORS.cyan, 0.35).strokeRoundedRect(width / 2 - 132, height * 0.5 - 46, 264, 92, 24)
    this.addLabel(width / 2, height * 0.482, 'BEST SCORE', 14, '#8DA4C8', { letterSpacing: 3 }).setOrigin(0.5)
    this.addLabel(width / 2, height * 0.522, this.formatScore(this.score?.bestScore ?? 0), 29, '#FFFFFF', { fontStyle: 'bold', letterSpacing: 2 }).setOrigin(0.5)
    createNeonButton(this, width / 2, height * 0.62, { label: 'PLAY', width: 330, accent: COLORS.cyan, onClick: () => this.scene.start('GameScene') })
    const howToPlay = this.addLabel(width / 2 - 150, height * 0.72, 'HOW TO PLAY', 17, '#FFFFFF', { letterSpacing: 2 }).setOrigin(0.5).setInteractive({ useHandCursor: true })
    const settings = this.addLabel(width / 2 + 150, height * 0.72, 'SETTINGS', 17, '#FFFFFF', { letterSpacing: 2 }).setOrigin(0.5).setInteractive({ useHandCursor: true })
    howToPlay.on('pointerdown', () => this.scene.start('GameScene', { tutorial: true }))
    settings.on('pointerdown', () => this.showOverlay('SETTINGS', 'Sound preferences are available\nfrom the in-game pause panel.'))
    this.addLabel(width / 2, height - 84, 'v0.0.0  •  MADE FOR PLAY', 13, '#6F83A7', { letterSpacing: 2 }).setOrigin(0.5)
  }

  private showOverlay(title: string, message: string): void {
    if (this.overlay) return
    const { width, height } = this.scale
    const dimmer = this.add.rectangle(0, 0, width, height, 0x030712, 0.78).setOrigin(0).setInteractive()
    const card = this.add.graphics().fillStyle(COLORS.ink, 1).fillRoundedRect(width / 2 - 270, height / 2 - 170, 540, 340, 32).lineStyle(2, COLORS.ultraviolet, 0.7).strokeRoundedRect(width / 2 - 270, height / 2 - 170, 540, 340, 32)
    const heading = this.addLabel(width / 2, height / 2 - 75, title, 27, '#C7FF6B', { fontStyle: 'bold', letterSpacing: 3 }).setOrigin(0.5)
    const body = this.addLabel(width / 2, height / 2, message, 20, '#D7E3FA', { align: 'center', lineSpacing: 10 }).setOrigin(0.5)
    const close = createNeonButton(this, width / 2, height / 2 + 102, { label: 'CLOSE', width: 210, accent: COLORS.ultraviolet, onClick: () => { this.overlay?.destroy(true); this.overlay = undefined } })
    this.overlay = this.add.container(0, 0, [dimmer, card, heading, body, close]).setDepth(20)
  }

  private formatScore(score: number): string {
    return String(score).padStart(6, '0').replace(/(\d{3})(\d{3})$/, '$1 $2')
  }
}
