import type { AppData } from '../domain/types'
import { appDataSchema } from './schema'

export const STORAGE_KEY = 'carnival-challenge:v1'

/** Abstração mínima do localStorage, para facilitar os testes. */
export interface KeyValueStore {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

export type ParseResult = { ok: true; data: AppData } | { ok: false; error: string }

/** Valida um JSON (do storage ou de um backup importado). */
export const parseAppData = (raw: string): ParseResult => {
  let json: unknown
  try {
    json = JSON.parse(raw)
  } catch {
    return { ok: false, error: 'invalid-json' }
  }
  const result = appDataSchema.safeParse(json)
  return result.success ? { ok: true, data: result.data } : { ok: false, error: 'invalid-data' }
}

export const loadAppData = (store: KeyValueStore): AppData | null => {
  const raw = store.getItem(STORAGE_KEY)
  if (!raw) return null
  const result = parseAppData(raw)
  return result.ok ? result.data : null
}

export const saveAppData = (store: KeyValueStore, data: AppData): void => {
  store.setItem(STORAGE_KEY, JSON.stringify(data))
}

export const clearAppData = (store: KeyValueStore): void => {
  store.removeItem(STORAGE_KEY)
}

export const exportJson = (data: AppData): string => JSON.stringify(data, null, 2)

export const importJson = parseAppData

export const backupFileName = (todayIso: string): string => `carnaval-backup-${todayIso}.json`
