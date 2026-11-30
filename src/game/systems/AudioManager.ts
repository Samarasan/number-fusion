import type { ScoreStorage } from './ScoreSystem'

export type SoundName = 'move' | 'merge' | 'spawn' | 'button' | 'game-over'
export interface AudioPreferences { soundEnabled: boolean; musicEnabled: boolean }
const KEY = 'number-fusion:audio'

/** Small original synthesised feedback layer; no external or copyrighted audio assets. */
export class AudioManager {
  private preferences: AudioPreferences
  private context?: AudioContext
  private readonly storage: ScoreStorage | undefined

  public constructor(storage: ScoreStorage | undefined = typeof localStorage === 'undefined' ? undefined : localStorage) {
    this.storage = storage
    try { this.preferences = { soundEnabled: true, musicEnabled: false, ...JSON.parse(storage?.getItem(KEY) ?? '{}') as Partial<AudioPreferences> } }
    catch { this.preferences = { soundEnabled: true, musicEnabled: false } }
  }

  public get settings(): Readonly<AudioPreferences> { return { ...this.preferences } }
  public toggleSound(): void { this.preferences.soundEnabled = !this.preferences.soundEnabled; this.persist() }
  public toggleMusic(): void { this.preferences.musicEnabled = !this.preferences.musicEnabled; this.persist() }
  public play(name: SoundName): void {
    if (!this.preferences.soundEnabled || typeof AudioContext === 'undefined') return
    this.context ??= new AudioContext()
    const now = this.context.currentTime
    const notes: Record<SoundName, [number, number, number]> = { move: [220, 0.035, 0.025], merge: [440, 0.09, 0.06], spawn: [620, 0.055, 0.035], button: [330, 0.04, 0.025], 'game-over': [180, 0.22, 0.06] }
    const [frequency, duration, volume] = notes[name]
    const oscillator = this.context.createOscillator()
    const gain = this.context.createGain()
    oscillator.type = name === 'merge' ? 'triangle' : 'sine'
    oscillator.frequency.setValueAtTime(frequency, now)
    oscillator.frequency.exponentialRampToValueAtTime(frequency * (name === 'game-over' ? 0.6 : 1.4), now + duration)
    gain.gain.setValueAtTime(volume, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration)
    oscillator.connect(gain).connect(this.context.destination)
    oscillator.start(now); oscillator.stop(now + duration)
  }

  private persist(): void { try { this.storage?.setItem(KEY, JSON.stringify(this.preferences)) } catch { /* Preferences are optional. */ } }
}
