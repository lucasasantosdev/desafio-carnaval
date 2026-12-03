import { addDays, differenceInCalendarDays, format, parseISO } from 'date-fns'
import type { Challenge, IsoDate } from './types'

// Todas as datas do domínio são strings 'yyyy-MM-dd' interpretadas no fuso local,
// para evitar que um registro "pule" de dia por causa de UTC.

export const toIsoDate = (date: Date): IsoDate => format(date, 'yyyy-MM-dd')

export const fromIsoDate = (iso: IsoDate): Date => parseISO(iso)

export const today = (now: Date = new Date()): IsoDate => toIsoDate(now)

export const addDaysIso = (iso: IsoDate, amount: number): IsoDate =>
  toIsoDate(addDays(fromIsoDate(iso), amount))

/** Comparação lexicográfica funciona para 'yyyy-MM-dd'. */
export const compareIso = (a: IsoDate, b: IsoDate): number => (a < b ? -1 : a > b ? 1 : 0)

export const weekdayOf = (iso: IsoDate): number => fromIsoDate(iso).getDay()

/** Dias de calendário que faltam até o Dia D. Zero ou negativo = é Carnaval. */
export const daysUntilDDay = (challenge: Challenge, todayIso: IsoDate): number =>
  differenceInCalendarDays(fromIsoDate(challenge.dDay), fromIsoDate(todayIso))

/** Último dia do Desafio: a véspera do Dia D. */
export const lastChallengeDay = (challenge: Challenge): IsoDate => addDaysIso(challenge.dDay, -1)

/** Lista inclusiva de datas entre `from` e `to`. */
export const dateRange = (from: IsoDate, to: IsoDate): IsoDate[] => {
  const days: IsoDate[] = []
  for (let d = from; d <= to; d = addDaysIso(d, 1)) days.push(d)
  return days
}

/** Todos os dias do Desafio: [startDate, véspera do Dia D]. */
export const challengeDays = (challenge: Challenge): IsoDate[] =>
  dateRange(challenge.startDate, lastChallengeDay(challenge))

export const isWithinChallenge = (challenge: Challenge, iso: IsoDate): boolean =>
  iso >= challenge.startDate && iso <= lastChallengeDay(challenge)

/** Um dia pode ser editado se está dentro do Desafio e não é futuro. */
export const isEditable = (challenge: Challenge, iso: IsoDate, todayIso: IsoDate): boolean =>
  isWithinChallenge(challenge, iso) && iso <= todayIso

/**
 * Dias decorridos: do início do Desafio até ontem (limitado à véspera do Dia D).
 * Hoje fica de fora — ainda dá tempo de cumprir.
 */
export const elapsedDays = (challenge: Challenge, todayIso: IsoDate): IsoDate[] => {
  const yesterday = addDaysIso(todayIso, -1)
  const last = lastChallengeDay(challenge)
  return dateRange(challenge.startDate, yesterday < last ? yesterday : last)
}
