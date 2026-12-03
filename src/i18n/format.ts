import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { fromIsoDate } from '../domain/dates'
import type { IsoDate } from '../domain/types'

// Formatação de datas e números para exibição (PT-BR).

export const formatDate = (iso: IsoDate, pattern = 'dd/MM/yyyy'): string =>
  format(fromIsoDate(iso), pattern, { locale: ptBR })

const capitalizeFirst = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1)

export const formatLongDate = (iso: IsoDate): string => capitalizeFirst(formatDate(iso, "EEEE, d 'de' MMMM"))

export const formatPercent = (ratio: number | null): string =>
  ratio === null ? '—' : `${Math.round(ratio * 100)}%`

export const formatNumber = (n: number): string =>
  n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })

export const formatDelta = (n: number): string => `${n > 0 ? '+' : n < 0 ? '−' : ''}${formatNumber(Math.abs(n))}`
