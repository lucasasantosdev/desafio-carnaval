import type { DietStatus, WorkoutStatus } from '../domain/types'

/** Cores usadas pelo calendário para cada status. */
export const workoutColor: Record<WorkoutStatus, string> = {
  done: 'var(--color-mint)',
  rest: 'var(--color-lilac)',
  missed: 'var(--color-frevo)',
}
export const dietColor: Record<DietStatus, string> = {
  followed: 'var(--color-mint)',
  partial: 'var(--color-sun)',
  broken: 'var(--color-frevo)',
}
