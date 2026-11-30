import Phaser from 'phaser'
import { BootScene } from '../scenes/BootScene'
import { GameScene } from '../scenes/GameScene'
import { MenuScene } from '../scenes/MenuScene'
import { PreloadScene } from '../scenes/PreloadScene'

export const GAME_WIDTH = 720
export const GAME_HEIGHT = 1280

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#0A1020',
  scene: [BootScene, PreloadScene, MenuScene, GameScene],
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH, width: GAME_WIDTH, height: GAME_HEIGHT },
  render: { antialias: true, roundPixels: true },
  input: { activePointers: 2 },
}
