export interface ScoreStorage {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

const BEST_SCORE_KEY = 'number-fusion:best-score'

/** Score state with a narrow storage boundary so it can be tested without the browser. */
export class ScoreSystem {
  public score = 0
  public bestScore: number
  private readonly storage: ScoreStorage | undefined

  public constructor(storage: ScoreStorage | undefined = typeof localStorage === 'undefined' ? undefined : localStorage) {
    this.storage = storage
    let stored: string | null | undefined
    try { stored = storage?.getItem(BEST_SCORE_KEY) } catch { stored = undefined }
    const parsed = stored === null || stored === undefined ? 0 : Number.parseInt(stored, 10)
    this.bestScore = Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  }

  public add(points: number): void {
    this.score += points
    if (this.score > this.bestScore) {
      this.bestScore = this.score
      try { this.storage?.setItem(BEST_SCORE_KEY, String(this.bestScore)) } catch { /* Persistence is optional. */ }
    }
  }

  public reset(): void { this.score = 0 }
}
