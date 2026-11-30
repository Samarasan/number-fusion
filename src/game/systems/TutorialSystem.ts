import type { ScoreStorage } from './ScoreSystem'

const KEY = 'number-fusion:tutorial-complete'
export class TutorialSystem {
  private readonly storage: ScoreStorage | undefined
  public constructor(storage: ScoreStorage | undefined = typeof localStorage === 'undefined' ? undefined : localStorage) { this.storage = storage }
  public get isComplete(): boolean { try { return this.storage?.getItem(KEY) === 'true' } catch { return false } }
  public complete(): void { try { this.storage?.setItem(KEY, 'true') } catch { /* Tutorial can still continue. */ } }
}
