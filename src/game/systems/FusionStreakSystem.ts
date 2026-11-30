export const FUSION_STREAK_MILESTONES = [3, 5, 8] as const

export interface FusionStreakEvent {
  previousStreak: number
  streak: number
  reset: boolean
  milestone?: number
}

/**
 * Pure, session-scoped recognition of consecutive merge turns.
 * It deliberately has no scoring effects: normal merge values remain the only score source.
 */
export class FusionStreakSystem {
  private currentStreak = 0

  public get streak(): number { return this.currentStreak }

  /** Call only for a valid turn. Invalid inputs leave streak state untouched. */
  public recordValidMove(mergeCount: number): FusionStreakEvent {
    const previousStreak = this.currentStreak
    if (mergeCount <= 0) {
      this.currentStreak = 0
      return { previousStreak, streak: 0, reset: previousStreak > 0 }
    }

    this.currentStreak += 1
    const milestone = FUSION_STREAK_MILESTONES.find((value) => value === this.currentStreak)
    return { previousStreak, streak: this.currentStreak, reset: false, ...(milestone ? { milestone } : {}) }
  }

  public reset(): void { this.currentStreak = 0 }
}
