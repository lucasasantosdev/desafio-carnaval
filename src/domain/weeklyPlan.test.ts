import { describe, expect, it } from 'vitest'
import { activePlan, changePlan, isTrainingDay } from './weeklyPlan'

// 2026-12-07 é segunda-feira.
const monWedFri = { effectiveFrom: '2026-12-01', trainingWeekdays: [1, 3, 5] }
const weekdays = { effectiveFrom: '2026-12-14', trainingWeekdays: [1, 2, 3, 4, 5] }

describe('activePlan', () => {
  it('picks the latest plan effective on the date', () => {
    expect(activePlan([weekdays, monWedFri], '2026-12-10')).toBe(monWedFri)
    expect(activePlan([weekdays, monWedFri], '2026-12-14')).toBe(weekdays)
  })

  it('falls back to the first plan for dates before every plan', () => {
    expect(activePlan([weekdays, monWedFri], '2026-11-20')).toBe(monWedFri)
  })

  it('returns undefined without plans', () => {
    expect(activePlan([], '2026-12-10')).toBeUndefined()
  })
})

describe('isTrainingDay', () => {
  it('follows the plan effective on each date', () => {
    const plans = [monWedFri, weekdays]
    expect(isTrainingDay(plans, '2026-12-08')).toBe(false) // terça, plano antigo
    expect(isTrainingDay(plans, '2026-12-15')).toBe(true) // terça, plano novo
    expect(isTrainingDay(plans, '2026-12-13')).toBe(false) // domingo
  })
})

describe('changePlan', () => {
  it('keeps history and adds the new plan from the given date', () => {
    const plans = changePlan([monWedFri], [2, 4], '2026-12-20')
    expect(plans).toEqual([monWedFri, { effectiveFrom: '2026-12-20', trainingWeekdays: [2, 4] }])
  })

  it('replaces a plan effective from the same date', () => {
    const plans = changePlan([monWedFri], [5, 1], '2026-12-01')
    expect(plans).toEqual([{ effectiveFrom: '2026-12-01', trainingWeekdays: [1, 5] }])
  })
})
