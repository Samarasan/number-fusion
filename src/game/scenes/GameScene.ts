import { BaseScene, COLORS } from './BaseScene'
import { createNeonButton } from '../../ui/NeonButton'

/** Presentation shell only. Grid, tiles, input rules, and score systems begin in later milestones. */
export class GameScene extends BaseScene {
  public constructor() { super('GameScene') }
  public create(): void {
    this.buildShell()
    this.monitorResize(() => this.buildShell())
  }

  private buildShell(): void {
    this.children.removeAll(true)
    this.createBackdrop()
    const { width, height } = this.scale
    this.addLabel(58, 76, 'NUMBER FUSION', 24, '#FFFFFF', { fontStyle: 'bold', letterSpacing: 2 })
    this.addLabel(58, 108, 'GAMEPLAY PREVIEW', 14, '#37D7E7', { letterSpacing: 3 })
    const score = this.add.graphics().fillStyle(COLORS.ink, 0.88).fillRoundedRect(width - 218, 52, 160, 76, 19)
    score.lineStyle(1, COLORS.cyan, 0.36).strokeRoundedRect(width - 218, 52, 160, 76, 19)
    this.addLabel(width - 138, 73, 'SCORE', 12, '#8DA4C8', { letterSpacing: 2 }).setOrigin(0.5)
    this.addLabel(width - 138, 102, '000 000', 21, '#FFFFFF', { fontStyle: 'bold' }).setOrigin(0.5)
    const board = this.add.graphics()
    board.fillStyle(0x101c36, 0.94).fillRoundedRect(56, 232, width - 112, width - 112, 38).lineStyle(2, COLORS.ultraviolet, 0.55).strokeRoundedRect(56, 232, width - 112, width - 112, 38)
    board.fillStyle(COLORS.cyan, 0.08).fillRoundedRect(92, 268, width - 184, width - 184, 26)
    this.addLabel(width / 2, 480, 'BOARD SYSTEMS', 25, '#FFFFFF', { fontStyle: 'bold', letterSpacing: 3 }).setOrigin(0.5)
    this.addLabel(width / 2, 521, 'INITIALISING IN MILESTONE 3', 14, '#8DA4C8', { letterSpacing: 2 }).setOrigin(0.5)
    this.addLabel(width / 2, height * 0.69, 'The Number Fusion board will appear here.', 19, '#D7E3FA').setOrigin(0.5)
    createNeonButton(this, width / 2, height * 0.79, { label: 'BACK TO MENU', width: 320, accent: COLORS.ultraviolet, onClick: () => this.scene.start('MenuScene') })
  }
}
