import { describe, expect, it } from 'vitest'
import { dietAdherence, dietStreak, workoutAdherence, workoutStreak } from './progress'
import type { DailyEntry } from './types'

// Semana de 2026-12-07 (segunda) a 2026-12-13 (domingo). Treino seg/qua/sex.
const base = {
  challenge: { startDate: '2026-12-07', dDay: '2027-02-06' },
  plans: [{ effectiveFrom: '2026-12-07', trainingWeekdays: [1, 3, 5] }],
}
const withEntries = (entries: Record<string, DailyEntry>) => ({ ...base, entries })

describe('workoutAdherence', () => {
  it('is null before any training day has elapsed', () => {
    expect(workoutAdherence(withEntries({}), '2026-12-07')).toBeNull()
  })

  it('counts only planned training days, and past pending days count against', () => {
    // seg feito, qua pendente, sex faltou → 1/3
    const data = withEntries({ '2026-12-07': { workout: 'done' }, '2026-12-11': { workout: 'missed' } })
    expect(workoutAdherence(data, '2026-12-12')).toBeCloseTo(1 / 3)
  })

  it('does not count today against the user', () => {
    const data = withEntries({ '2026-12-07': { workout: 'done' } })
    expect(workoutAdherence(data, '2026-12-09')).toBe(1)
  })

  it('ignores training on rest days', () => {
    const data = withEntries({ '2026-12-07': { workout: 'done' }, '2026-12-08': { workout: 'done' } })
    expect(workoutAdherence(data, '2026-12-09')).toBe(1)
  })
})

describe('dietAdherence', () => {
  it('counts partial as half a day', () => {
    const data = withEntries({
      '2026-12-07': { diet: 'followed' },
      '2026-12-08': { diet: 'partial' },
      '2026-12-09': { diet: 'broken' },
      // 2026-12-10 pendente → conta contra
    })
    expect(dietAdherence(data, '2026-12-11')).toBeCloseTo(1.5 / 4)
  })

  it('is null on the first day', () => {
    expect(dietAdherence(withEntries({}), '2026-12-07')).toBeNull()
  })
})

describe('workoutStreak', () => {
  it('rest days of the plan are neutral, marked or pending', () => {
    const data = withEntries({
      '2026-12-07': { workout: 'done' },
      '2026-12-08': { workout: 'rest' },
      '2026-12-09': { workout: 'done' },
      // 2026-12-10 (descanso) pendente
      '2026-12-11': { workout: 'done' },
    })
    expect(workoutStreak(data, '2026-12-12')).toEqual({ current: 3, best: 3 })
  })

  it('training on a rest day adds to the streak', () => {
    const data = withEntries({ '2026-12-07': { workout: 'done' }, '2026-12-08': { workout: 'done' } })
    expect(workoutStreak(data, '2026-12-08')).toEqual({ current: 2, best: 2 })
  })

  it('rest or missed on a training day breaks it', () => {
    const data = withEntries({
      '2026-12-07': { workout: 'done' },
      '2026-12-09': { workout: 'rest' },
      '2026-12-11': { workout: 'done' },
    })
    expect(workoutStreak(data, '2026-12-11')).toEqual({ current: 1, best: 1 })
  })

  it('a past pending training day breaks it, but today pending does not', () => {
    const data = withEntries({ '2026-12-07': { workout: 'done' } })
    expect(workoutStreak(data, '2026-12-09')).toEqual({ current: 1, best: 1 })
    expect(workoutStreak(data, '2026-12-10')).toEqual({ current: 0, best: 1 })
  })

  it('keeps the best streak after a break', () => {
    const data = withEntries({
      '2026-12-07': { workout: 'done' },
      '2026-12-09': { workout: 'done' },
      '2026-12-11': { workout: 'missed' },
      '2026-12-14': { workout: 'done' },
    })
    expect(workoutStreak(data, '2026-12-14')).toEqual({ current: 1, best: 2 })
  })
})

describe('dietStreak', () => {
  it('only "followed" adds; partial breaks', () => {
    const data = withEntries({
      '2026-12-07': { diet: 'followed' },
      '2026-12-08': { diet: 'followed' },
      '2026-12-09': { diet: 'partial' },
      '2026-12-10': { diet: 'followed' },
    })
    expect(dietStreak(data, '2026-12-10')).toEqual({ current: 1, best: 2 })
  })

  it('today pending is neutral, past pending breaks', () => {
    const data = withEntries({ '2026-12-07': { diet: 'followed' } })
    expect(dietStreak(data, '2026-12-08')).toEqual({ current: 1, best: 1 })
    expect(dietStreak(data, '2026-12-09')).toEqual({ current: 0, best: 1 })
  })

  it('ignores entries outside the challenge', () => {
    const data = withEntries({ '2026-12-05': { diet: 'followed' }, '2026-12-07': { diet: 'followed' } })
    expect(dietStreak(data, '2026-12-07')).toEqual({ current: 1, best: 1 })
  })
})
