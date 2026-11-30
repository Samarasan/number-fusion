import type { ScoreStorage } from './ScoreSystem'

export interface PlayerProgress {
  highestTile: number
  totalGames: number
  totalMerges: number
  bestScore: number
}

const KEY = 'number-fusion:progress'
const defaults: PlayerProgress = { highestTile: 0, totalGames: 0, totalMerges: 0, bestScore: 0 }

/** Persistent player achievements, separated from a single game's score state. */
export class PlayerProgressSystem {
  private progress: PlayerProgress
  private readonly storage: ScoreStorage | undefined
  public sessionHighScore = 0

  public constructor(storage: ScoreStorage | undefined = typeof localStorage === 'undefined' ? undefined : localStorage) {
    this.storage = storage
    try {
      const saved = storage?.getItem(KEY)
      this.progress = saved ? { ...defaults, ...JSON.parse(saved) as Partial<PlayerProgress> } : { ...defaults }
    } catch { this.progress = { ...defaults } }
  }

  public snapshot(): Readonly<PlayerProgress> { return { ...this.progress } }
  public recordGameStart(): void { this.progress.totalGames += 1; this.persist() }
  public recordMerge(value: number): void { this.progress.totalMerges += 1; this.progress.highestTile = Math.max(this.progress.highestTile, value); this.persist() }
  public recordScore(score: number): boolean {
    this.sessionHighScore = Math.max(this.sessionHighScore, score)
    const newBest = score > this.progress.bestScore
    if (newBest) { this.progress.bestScore = score; this.persist() }
    return newBest
  }

  private persist(): void { try { this.storage?.setItem(KEY, JSON.stringify(this.progress)) } catch { /* Persistence is optional. */ } }
}
