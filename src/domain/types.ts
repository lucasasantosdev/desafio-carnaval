// Tipos do domínio. Os nomes seguem o mapeamento glossário → código do CLAUDE.md.

/** Data local no formato 'yyyy-MM-dd' (sem horário, sem fuso). */
export type IsoDate = string

/** Status de treino: Treinou / Descanso / Faltou. Ausência = Pendente. */
export const WORKOUT_STATUSES = ['done', 'rest', 'missed'] as const
export type WorkoutStatus = (typeof WORKOUT_STATUSES)[number]

/** Status de dieta: Cumpriu / Parcial / Furou. Ausência = Pendente. */
export const DIET_STATUSES = ['followed', 'partial', 'broken'] as const
export type DietStatus = (typeof DIET_STATUSES)[number]

/** Medidas corporais acompanháveis (circunferências, em cm). */
export const BODY_MEASURES = ['waist', 'abdomen', 'hips', 'chest', 'arm', 'thigh'] as const
export type BodyMeasure = (typeof BODY_MEASURES)[number]

/** Desafio: da Data de início até a véspera do Dia D. */
export interface Challenge {
  dDay: IsoDate
  startDate: IsoDate
}

/** Plano semanal, válido a partir de `effectiveFrom`. Dias da semana: 0 = domingo. */
export interface WeeklyPlan {
  effectiveFrom: IsoDate
  trainingWeekdays: number[]
}

/** Registro do dia. */
export interface DailyEntry {
  workout?: WorkoutStatus
  diet?: DietStatus
  note?: string
}

/** Medição: peso (kg) e/ou medidas corporais (cm) em uma data. */
export interface Measurement {
  weight?: number
  measures: Partial<Record<BodyMeasure, number>>
}

export interface Streak {
  current: number
  best: number
}

export interface AppData {
  version: 1
  challenge: Challenge
  plans: WeeklyPlan[]
  entries: Record<IsoDate, DailyEntry>
  measurements: Record<IsoDate, Measurement>
  activeMeasures: BodyMeasure[]
}
