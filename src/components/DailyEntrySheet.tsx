import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { fromIsoDate } from '../domain/dates'
import type { IsoDate } from '../domain/types'
import { t } from '../i18n/strings'
import { EntryEditor } from './EntryEditor'

/** Bottom sheet para registrar qualquer dia a partir do calendário. */
export function DailyEntrySheet({ date, onClose }: { date: IsoDate; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const d = fromIsoDate(date)
  // Portal: escapa do contexto de empilhamento do <main> e fica acima da TabBar.
  return createPortal(
    <div className="fixed inset-0 z-40 flex items-end justify-center" role="dialog" aria-modal aria-label={t.calendar.title}>
      <button aria-label={t.close} onClick={onClose} className="absolute inset-0 bg-night/75 backdrop-blur-[2px]" />
      <div className="relative w-full max-w-md animate-sheet-up rounded-t-2xl border-2 border-b-0 border-ink bg-paper px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-ink">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-ink/25" />
        <header className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-frevo">
              {format(d, 'EEEE', { locale: ptBR })}
            </p>
            <h2 className="font-display text-4xl leading-none">{format(d, "d 'de' MMM", { locale: ptBR })}</h2>
          </div>
          <button onClick={onClose} className="btn bg-sun px-3 py-2 text-sm">
            {t.close}
          </button>
        </header>
        <EntryEditor key={date} date={date} />
      </div>
    </div>,
    document.body,
  )
}
