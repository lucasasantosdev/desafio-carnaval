import type { BodyMeasure, IsoDate, Measurement } from './types'

/** Métrica do corpo: o peso ou uma das medidas corporais. */
export type BodyMetric = 'weight' | BodyMeasure

export interface MetricPoint {
  date: IsoDate
  value: number
}

const valueOf = (m: Measurement, metric: BodyMetric): number | undefined =>
  metric === 'weight' ? m.weight : m.measures[metric]

/** Série cronológica de uma métrica, ignorando Medições sem esse valor. */
export const metricSeries = (
  measurements: Record<IsoDate, Measurement>,
  metric: BodyMetric,
): MetricPoint[] =>
  Object.keys(measurements)
    .sort()
    .flatMap((date) => {
      const value = valueOf(measurements[date], metric)
      return value === undefined ? [] : [{ date, value }]
    })

/** Variação da métrica entre a primeira e a última Medição (null se < 2 pontos). */
export const metricDelta = (
  measurements: Record<IsoDate, Measurement>,
  metric: BodyMetric,
): number | null => {
  const series = metricSeries(measurements, metric)
  if (series.length < 2) return null
  return Math.round((series[series.length - 1].value - series[0].value) * 10) / 10
}

/** Remove valores vazios; devolve undefined se a Medição ficou vazia. */
export const normalizeMeasurement = (m: Measurement): Measurement | undefined => {
  const measures = Object.fromEntries(
    Object.entries(m.measures).filter(([, v]) => typeof v === 'number' && Number.isFinite(v) && v > 0),
  ) as Measurement['measures']
  const weight = typeof m.weight === 'number' && Number.isFinite(m.weight) && m.weight > 0 ? m.weight : undefined
  if (weight === undefined && Object.keys(measures).length === 0) return undefined
  return weight === undefined ? { measures } : { weight, measures }
}
