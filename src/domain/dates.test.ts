import { describe, expect, it } from 'vitest'
import {
  challengeDays,
  daysUntilDDay,
  elapsedDays,
  isEditable,
  isWithinChallenge,
  lastChallengeDay,
  weekdayOf,
} from './dates'

const challenge = { startDate: '2026-12-01', dDay: '2027-02-06' }

describe('daysUntilDDay', () => {
  it('counts calendar days until the D-Day', () => {
    expect(daysUntilDDay(challenge, '2026-12-03')).toBe(65)
  })

  it('is zero on the D-Day and negative after it', () => {
    expect(daysUntilDDay(challenge, '2027-02-06')).toBe(0)
    expect(daysUntilDDay(challenge, '2027-02-08')).toBe(-2)
  })
})

describe('challenge range', () => {
  it('ends on the eve of the D-Day', () => {
    expect(lastChallengeDay(challenge)).toBe('2027-02-05')
    expect(isWithinChallenge(challenge, '2027-02-05')).toBe(true)
    expect(isWithinChallenge(challenge, '2027-02-06')).toBe(false)
  })

  it('excludes days before the start date', () => {
    expect(isWithinChallenge(challenge, '2026-11-30')).toBe(false)
  })

  it('lists every challenge day inclusively', () => {
    const days = challengeDays({ startDate: '2026-12-30', dDay: '2027-01-02' })
    expect(days).toEqual(['2026-12-30', '2026-12-31', '2027-01-01'])
  })
})

describe('elapsedDays', () => {
  it('goes from the start date until yesterday', () => {
    expect(elapsedDays(challenge, '2026-12-04')).toEqual(['2026-12-01', '2026-12-02', '2026-12-03'])
  })

  it('is empty on the first day', () => {
    expect(elapsedDays(challenge, '2026-12-01')).toEqual([])
  })

  it('is capped at the eve of the D-Day', () => {
    const days = elapsedDays({ startDate: '2027-02-03', dDay: '2027-02-06' }, '2027-03-01')
    expect(days).toEqual(['2027-02-03', '2027-02-04', '2027-02-05'])
  })
})

describe('isEditable', () => {
  it('allows past days and today, blocks future days', () => {
    expect(isEditable(challenge, '2026-12-02', '2026-12-03')).toBe(true)
    expect(isEditable(challenge, '2026-12-03', '2026-12-03')).toBe(true)
    expect(isEditable(challenge, '2026-12-04', '2026-12-03')).toBe(false)
  })

  it('blocks days outside the challenge', () => {
    expect(isEditable(challenge, '2026-11-30', '2026-12-03')).toBe(false)
  })
})

describe('weekdayOf', () => {
  it('uses local dates (0 = Sunday)', () => {
    expect(weekdayOf('2026-12-06')).toBe(0)
    expect(weekdayOf('2027-02-06')).toBe(6)
  })
})
