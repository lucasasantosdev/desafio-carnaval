import { describe, expect, it } from 'vitest'
import type { AppData } from '../domain/types'
import {
  STORAGE_KEY,
  clearAppData,
  exportJson,
  importJson,
  loadAppData,
  saveAppData,
  type KeyValueStore,
} from './repository'

const memoryStore = (): KeyValueStore & { map: Map<string, string> } => {
  const map = new Map<string, string>()
  return {
    map,
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => void map.set(k, v),
    removeItem: (k) => void map.delete(k),
  }
}

const sample: AppData = {
  version: 1,
  challenge: { startDate: '2026-12-01', dDay: '2027-02-06' },
  plans: [{ effectiveFrom: '2026-12-01', trainingWeekdays: [1, 3, 5] }],
  entries: { '2026-12-01': { workout: 'done', diet: 'partial', note: 'perna' } },
  measurements: { '2026-12-01': { weight: 82.3, measures: { waist: 91 } } },
  activeMeasures: ['waist', 'arm'],
}

describe('repository', () => {
  it('round-trips data through the store', () => {
    const store = memoryStore()
    saveAppData(store, sample)
    expect(loadAppData(store)).toEqual(sample)
  })

  it('returns null when empty or corrupted', () => {
    const store = memoryStore()
    expect(loadAppData(store)).toBeNull()
    store.setItem(STORAGE_KEY, '{oops')
    expect(loadAppData(store)).toBeNull()
  })

  it('clears the data', () => {
    const store = memoryStore()
    saveAppData(store, sample)
    clearAppData(store)
    expect(store.map.size).toBe(0)
  })
})

describe('import/export', () => {
  it('imports what it exports', () => {
    expect(importJson(exportJson(sample))).toEqual({ ok: true, data: sample })
  })

  it('rejects invalid JSON', () => {
    expect(importJson('not json')).toEqual({ ok: false, error: 'invalid-json' })
  })

  it('rejects unknown statuses', () => {
    const bad = { ...sample, entries: { '2026-12-01': { workout: 'treinou' } } }
    expect(importJson(JSON.stringify(bad))).toEqual({ ok: false, error: 'invalid-data' })
  })

  it('rejects a start date after the D-Day', () => {
    const bad = { ...sample, challenge: { startDate: '2027-03-01', dDay: '2027-02-06' } }
    expect(importJson(JSON.stringify(bad))).toEqual({ ok: false, error: 'invalid-data' })
  })
})
