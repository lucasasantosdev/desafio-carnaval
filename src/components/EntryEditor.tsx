import { useState } from 'react'
import type { IsoDate } from '../domain/types'
import { isTrainingDay } from '../domain/weeklyPlan'
import { t } from '../i18n/strings'
import { useAppData } from '../state/AppStore'
import { DietPicker, WorkoutPicker } from './StatusPicker'

/**
 * Editor do Registro do dia: treino, dieta e nota. Salva a cada alteração.
 * Use `key={date}` no pai para reiniciar a nota ao trocar de dia.
 */
export function EntryEditor({ date }: { date: IsoDate }) {
  const { data, dispatch } = useAppData()
  const entry = data.entries[date] ?? {}
  const [note, setNote] = useState(entry.note ?? '')

  const commitNote = () => {
    const trimmed = note.trim()
    if (trimmed !== (entry.note ?? '')) dispatch({ type: 'setEntry', date, patch: { note: trimmed || undefined } })
  }

  return (
    <div className="space-y-5">
      <WorkoutPicker
        value={entry.workout}
        isTrainingDay={isTrainingDay(data.plans, date)}
        onChange={(workout) => dispatch({ type: 'setEntry', date, patch: { workout } })}
      />
      <DietPicker value={entry.diet} onChange={(diet) => dispatch({ type: 'setEntry', date, patch: { diet } })} />
      <label className="block">
        <span className="label">{t.note}</span>
        <textarea
          rows={2}
          value={note}
          maxLength={500}
          placeholder={t.notePlaceholder}
          onChange={(e) => setNote(e.target.value)}
          onBlur={commitNote}
          className="field resize-none"
        />
      </label>
    </div>
  )
}
