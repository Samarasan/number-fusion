import { describe, expect, it } from 'vitest'
import { FusionStreakSystem } from '../../src/game/systems/FusionStreakSystem'

describe('FusionStreakSystem', () => {
  it('increments once per valid merge turn regardless of merge count', () => {
    const streak = new FusionStreakSystem()
    expect(streak.recordValidMove(2)).toMatchObject({ previousStreak: 0, streak: 1, reset: false })
    expect(streak.recordValidMove(1)).toMatchObject({ previousStreak: 1, streak: 2, reset: false })
  })

  it('emits each deterministic milestone exactly when reached', () => {
    const streak = new FusionStreakSystem()
    expect(streak.recordValidMove(1).milestone).toBeUndefined()
    expect(streak.recordValidMove(1).milestone).toBeUndefined()
    expect(streak.recordValidMove(1).milestone).toBe(3)
    expect(streak.recordValidMove(1).milestone).toBeUndefined()
    expect(streak.recordValidMove(1).milestone).toBe(5)
    streak.recordValidMove(1)
    streak.recordValidMove(1)
    expect(streak.recordValidMove(1).milestone).toBe(8)
    expect(streak.recordValidMove(1).milestone).toBeUndefined()
  })

  it('resets only after a valid non-merge turn', () => {
    const streak = new FusionStreakSystem()
    streak.recordValidMove(1)
    streak.recordValidMove(1)
    expect(streak.recordValidMove(0)).toEqual({ previousStreak: 2, streak: 0, reset: true })
    expect(streak.recordValidMove(0)).toEqual({ previousStreak: 0, streak: 0, reset: false })
  })

  it('starts a fresh streak when reset for a new game', () => {
    const streak = new FusionStreakSystem()
    streak.recordValidMove(1)
    streak.reset()
    expect(streak.streak).toBe(0)
    expect(streak.recordValidMove(1)).toMatchObject({ previousStreak: 0, streak: 1 })
  })
})
