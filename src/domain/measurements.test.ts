import { describe, expect, it } from 'vitest'
import { metricDelta, metricSeries, normalizeMeasurement } from './measurements'

const measurements = {
  '2026-12-10': { weight: 80.4, measures: { waist: 90 } },
  '2026-12-01': { weight: 82, measures: {} },
  '2026-12-20': { measures: { waist: 87.5 } },
}

describe('metricSeries', () => {
  it('returns chronological points that have the metric', () => {
    expect(metricSeries(measurements, 'weight')).toEqual([
      { date: '2026-12-01', value: 82 },
      { date: '2026-12-10', value: 80.4 },
    ])
  })
})

describe('metricDelta', () => {
  it('is the change from the first to the last measurement', () => {
    expect(metricDelta(measurements, 'weight')).toBe(-1.6)
    expect(metricDelta(measurements, 'waist')).toBe(-2.5)
  })

  it('is null with fewer than two points', () => {
    expect(metricDelta(measurements, 'arm')).toBeNull()
  })
})

describe('normalizeMeasurement', () => {
  it('drops empty and invalid values', () => {
    expect(normalizeMeasurement({ weight: Number.NaN, measures: { waist: 0, arm: 33 } })).toEqual({
      measures: { arm: 33 },
    })
  })

  it('returns undefined when nothing is left', () => {
    expect(normalizeMeasurement({ measures: {} })).toBeUndefined()
  })
})
