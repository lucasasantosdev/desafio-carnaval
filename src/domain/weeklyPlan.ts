import { weekdayOf } from './dates'
import type { IsoDate, WeeklyPlan } from './types'

const sortPlans = (plans: WeeklyPlan[]): WeeklyPlan[] =>
  [...plans].sort((a, b) => (a.effectiveFrom < b.effectiveFrom ? -1 : 1))

/**
 * Plano vigente numa data: o último com `effectiveFrom <= date`.
 * Datas anteriores a todos os planos usam o primeiro plano.
 */
export const activePlan = (plans: WeeklyPlan[], date: IsoDate): WeeklyPlan | undefined => {
  const sorted = sortPlans(plans)
  let current = sorted[0]
  for (const plan of sorted) {
    if (plan.effectiveFrom <= date) current = plan
    else break
  }
  return current
}

export const isTrainingDay = (plans: WeeklyPlan[], date: IsoDate): boolean =>
  activePlan(plans, date)?.trainingWeekdays.includes(weekdayOf(date)) ?? false

/**
 * Aplica um novo Plano semanal a partir de `from`. Um plano já vigente desde a
 * mesma data é substituído; o histórico anterior é preservado.
 */
export const changePlan = (
  plans: WeeklyPlan[],
  trainingWeekdays: number[],
  from: IsoDate,
): WeeklyPlan[] => {
  const kept = plans.filter((p) => p.effectiveFrom !== from)
  const weekdays = [...trainingWeekdays].sort((a, b) => a - b)
  return sortPlans([...kept, { effectiveFrom: from, trainingWeekdays: weekdays }])
}
