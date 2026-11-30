import { describe, expect, it } from 'vitest'
import { PlayerProgressSystem } from '../../src/game/systems/PlayerProgressSystem'
import { TutorialSystem } from '../../src/game/systems/TutorialSystem'
import { AudioManager } from '../../src/game/systems/AudioManager'
import type { ScoreStorage } from '../../src/game/systems/ScoreSystem'

const storage = (): ScoreStorage => {
  const values = new Map<string, string>()
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }
}

describe('player experience persistence', () => {
  it('persists player progression and records session high score', () => {
    const store = storage()
    const progress = new PlayerProgressSystem(store)
    progress.recordGameStart(); progress.recordMerge(8)
    expect(progress.recordScore(32)).toBe(true)
    expect(new PlayerProgressSystem(store).snapshot()).toEqual({ highestTile: 8, totalGames: 1, totalMerges: 1, bestScore: 32 })
  })

  it('records a completed tutorial and persisted audio preferences', () => {
    const store = storage()
    const tutorial = new TutorialSystem(store)
    expect(tutorial.isComplete).toBe(false)
    tutorial.complete()
    expect(new TutorialSystem(store).isComplete).toBe(true)
    const audio = new AudioManager(store)
    audio.toggleSound(); audio.toggleMusic()
    expect(new AudioManager(store).settings).toEqual({ soundEnabled: false, musicEnabled: true })
  })
})
