import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { today as todayIso } from '../domain/dates'
import { normalizeMeasurement } from '../domain/measurements'
import type { AppData, BodyMeasure, Challenge, DailyEntry, IsoDate, Measurement } from '../domain/types'
import { changePlan } from '../domain/weeklyPlan'
import { clearAppData, loadAppData, saveAppData } from '../storage/repository'

type Action =
  | { type: 'init'; data: AppData }
  | { type: 'reset' }
  | { type: 'setEntry'; date: IsoDate; patch: Partial<DailyEntry> }
  | { type: 'saveMeasurement'; date: IsoDate; measurement: Measurement }
  | { type: 'deleteMeasurement'; date: IsoDate }
  | { type: 'updateChallenge'; challenge: Challenge }
  | { type: 'changePlan'; trainingWeekdays: number[]; from: IsoDate }
  | { type: 'setActiveMeasures'; measures: BodyMeasure[] }

const withoutKey = <T,>(record: Record<string, T>, key: string): Record<string, T> => {
  const copy = { ...record }
  delete copy[key]
  return copy
}

const reducer = (state: AppData | null, action: Action): AppData | null => {
  if (action.type === 'init') return action.data
  if (action.type === 'reset') return null
  if (!state) return state

  switch (action.type) {
    case 'setEntry': {
      const merged: DailyEntry = { ...state.entries[action.date], ...action.patch }
      // Remove chaves vazias: status ausente = Pendente.
      const entry = Object.fromEntries(
        Object.entries(merged).filter(([, v]) => v !== undefined && v !== ''),
      ) as DailyEntry
      const entries =
        Object.keys(entry).length === 0
          ? withoutKey(state.entries, action.date)
          : { ...state.entries, [action.date]: entry }
      return { ...state, entries }
    }
    case 'saveMeasurement': {
      const m = normalizeMeasurement(action.measurement)
      const measurements = m
        ? { ...state.measurements, [action.date]: m }
        : withoutKey(state.measurements, action.date)
      return { ...state, measurements }
    }
    case 'deleteMeasurement':
      return { ...state, measurements: withoutKey(state.measurements, action.date) }
    case 'updateChallenge':
      return { ...state, challenge: action.challenge }
    case 'changePlan':
      return { ...state, plans: changePlan(state.plans, action.trainingWeekdays, action.from) }
    case 'setActiveMeasures':
      return { ...state, activeMeasures: action.measures }
  }
}

interface Store {
  data: AppData | null
  today: IsoDate
  dispatch: (action: Action) => void
}

const StoreContext = createContext<Store | null>(null)

/** "Hoje" reativo: atualiza sozinho quando vira a meia-noite. */
const useToday = (): IsoDate => {
  const [value, setValue] = useState(() => todayIso())
  useEffect(() => {
    const id = window.setInterval(() => setValue(todayIso()), 60_000)
    const onFocus = () => setValue(todayIso())
    window.addEventListener('focus', onFocus)
    return () => {
      window.clearInterval(id)
      window.removeEventListener('focus', onFocus)
    }
  }, [])
  return value
}

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [data, dispatch] = useReducer(reducer, null, () => loadAppData(window.localStorage))
  const today = useToday()

  // Persiste a cada mudança.
  useEffect(() => {
    if (data) saveAppData(window.localStorage, data)
    else clearAppData(window.localStorage)
  }, [data])

  const value = useMemo(() => ({ data, today, dispatch }), [data, today])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): Store {
  const store = useContext(StoreContext)
  if (!store) throw new Error('useStore must be used inside AppStoreProvider')
  return store
}

/** Atalho para telas que só existem depois do onboarding. */
export function useAppData(): Store & { data: AppData } {
  const store = useStore()
  if (!store.data) throw new Error('App data is not initialized')
  return store as Store & { data: AppData }
}
