import { challengeDays, elapsedDays } from './dates'
import type { AppData, IsoDate, Streak } from './types'
import { isTrainingDay } from './weeklyPlan'

type ProgressInput = Pick<AppData, 'challenge' | 'plans' | 'entries'>

/** Proporção entre 0 e 1, ou null quando ainda não há dias para medir. */
export type Ratio = number | null

/**
 * Aderência de treino: Dias de treino decorridos com "Treinou" ÷ Dias de treino
 * decorridos. Dias passados Pendentes contam contra.
 */
export const workoutAdherence = (data: ProgressInput, todayIso: IsoDate): Ratio => {
  const trainingDays = elapsedDays(data.challenge, todayIso).filter((d) => isTrainingDay(data.plans, d))
  if (trainingDays.length === 0) return null
  const done = trainingDays.filter((d) => data.entries[d]?.workout === 'done').length
  return done / trainingDays.length
}

/** Aderência de dieta: (Cumpriu + ½·Parcial) ÷ dias decorridos. */
export const dietAdherence = (data: ProgressInput, todayIso: IsoDate): Ratio => {
  const days = elapsedDays(data.challenge, todayIso)
  if (days.length === 0) return null
  const score = days.reduce((sum, d) => {
    const diet = data.entries[d]?.diet
    return sum + (diet === 'followed' ? 1 : diet === 'partial' ? 0.5 : 0)
  }, 0)
  return score / days.length
}

/** Efeito de um dia numa Sequência. */
type StreakStep = 'add' | 'neutral' | 'break'

const workoutStep = (data: ProgressInput, day: IsoDate, todayIso: IsoDate): StreakStep => {
  const status = data.entries[day]?.workout
  if (status === 'done') return 'add'
  // Dia de descanso do plano, marcado ou não, não soma nem quebra.
  if (!isTrainingDay(data.plans, day)) return 'neutral'
  // Hoje Pendente ainda pode ser cumprido.
  if (status === undefined && day === todayIso) return 'neutral'
  return 'break'
}

const dietStep = (data: ProgressInput, day: IsoDate, todayIso: IsoDate): StreakStep => {
  const status = data.entries[day]?.diet
  if (status === 'followed') return 'add'
  if (status === undefined && day === todayIso) return 'neutral'
  return 'break'
}

const computeStreak = (
  data: ProgressInput,
  todayIso: IsoDate,
  step: (data: ProgressInput, day: IsoDate, todayIso: IsoDate) => StreakStep,
): Streak => {
  const days = challengeDays(data.challenge).filter((d) => d <= todayIso)
  let run = 0
  let best = 0
  for (const day of days) {
    const s = step(data, day, todayIso)
    if (s === 'add') run += 1
    else if (s === 'break') run = 0
    best = Math.max(best, run)
  }
  // Percorrendo em ordem cronológica, `run` ao final é a sequência atual.
  return { current: run, best }
}

export const workoutStreak = (data: ProgressInput, todayIso: IsoDate): Streak =>
  computeStreak(data, todayIso, workoutStep)

export const dietStreak = (data: ProgressInput, todayIso: IsoDate): Streak =>
  computeStreak(data, todayIso, dietStep)
