import type { BoardTile } from './board.types'

/** Encapsulates merge eligibility and the single resulting tile for a pair. */
export class MergeSystem {
  public canMerge(first: BoardTile, second: BoardTile): boolean { return first.value === second.value }

  public merge(survivor: BoardTile, consumed: BoardTile): BoardTile {
    if (!this.canMerge(survivor, consumed)) throw new Error('Only equal tiles can merge.')
    return { ...survivor, value: survivor.value * 2 }
  }
}
