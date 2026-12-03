import type { BodyMeasure, Measurement } from '../domain/types'

export interface MeasurementDraft {
  weight: string
  measures: Partial<Record<BodyMeasure, string>>
}

export const emptyDraft = (): MeasurementDraft => ({ weight: '', measures: {} })

// Exibe decimais com vírgula, como o usuário digita.
const toInput = (n: number): string => String(n).replace('.', ',')

export const draftFromMeasurement = (m: Measurement | undefined): MeasurementDraft => ({
  weight: m?.weight === undefined ? '' : toInput(m.weight),
  measures: Object.fromEntries(Object.entries(m?.measures ?? {}).map(([k, v]) => [k, toInput(v)])),
})

// Aceita vírgula como separador decimal (teclado brasileiro).
const toNumber = (s: string | undefined): number | undefined => {
  if (!s) return undefined
  const n = Number(s.replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? n : undefined
}

export const draftToMeasurement = (draft: MeasurementDraft, active: BodyMeasure[]): Measurement => ({
  weight: toNumber(draft.weight),
  measures: Object.fromEntries(
    active.flatMap((key) => {
      const n = toNumber(draft.measures[key])
      return n === undefined ? [] : [[key, n]]
    }),
  ),
})
