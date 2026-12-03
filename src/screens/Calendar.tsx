import { addMonths, endOfMonth, format, startOfMonth } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useState } from 'react'
import { DailyEntrySheet } from '../components/DailyEntrySheet'
import { Poster } from '../components/Poster'
import { dietColor, workoutColor } from '../components/statusColors'
import { dateRange, fromIsoDate, isEditable, isWithinChallenge, lastChallengeDay, toIsoDate } from '../domain/dates'
import type { IsoDate } from '../domain/types'
import { isTrainingDay } from '../domain/weeklyPlan'
import { dietLabels, t, weekdayInitials, workoutLabels } from '../i18n/strings'
import { useAppData } from '../state/AppStore'

const monthKey = (iso: IsoDate) => iso.slice(0, 7)

export function Calendar() {
  const { data, today } = useAppData()
  const { challenge } = data
  const firstMonth = startOfMonth(fromIsoDate(challenge.startDate))
  const lastMonth = startOfMonth(fromIsoDate(lastChallengeDay(challenge)))

  // Começa no mês de hoje, limitado aos meses do Desafio.
  const initial = (() => {
    const m = startOfMonth(fromIsoDate(today))
    return m < firstMonth ? firstMonth : m > lastMonth ? lastMonth : m
  })()
  const [month, setMonth] = useState(initial)
  const [selected, setSelected] = useState<IsoDate | null>(null)

  const monthStart = toIsoDate(month)
  const days = dateRange(monthStart, toIsoDate(endOfMonth(month)))
  const leading = month.getDay()
  const canPrev = month > firstMonth
  const canNext = month < lastMonth

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between pt-2">
        <button
          onClick={() => setMonth(addMonths(month, -1))}
          disabled={!canPrev}
          aria-label="Mês anterior"
          className="btn h-11 w-11 bg-paper p-0 text-xl"
        >
          ‹
        </button>
        <h1 className="font-display text-4xl capitalize leading-none">
          {format(month, 'MMMM', { locale: ptBR })}
          <span className="ml-2 text-lg text-sun">{format(month, 'yyyy')}</span>
        </h1>
        <button
          onClick={() => setMonth(addMonths(month, 1))}
          disabled={!canNext}
          aria-label="Próximo mês"
          className="btn h-11 w-11 bg-paper p-0 text-xl"
        >
          ›
        </button>
      </header>

      <Poster key={monthKey(monthStart)} tilt={-0.5} className="!p-3">
        <div className="mb-2 grid grid-cols-7 text-center text-xs font-extrabold text-ink/50">
          {weekdayInitials.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: leading }, (_, i) => (
            <span key={`pad-${i}`} />
          ))}
          {days.map((day) => {
            const inside = isWithinChallenge(challenge, day)
            const editable = isEditable(challenge, day, today)
            const entry = data.entries[day]
            const training = inside && isTrainingDay(data.plans, day)
            const isToday = day === today
            const pastPending = editable && !isToday && (!entry?.workout || !entry?.diet)
            const label = [
              day,
              entry?.workout ? workoutLabels[entry.workout] : '',
              entry?.diet ? dietLabels[entry.diet] : '',
            ]
              .filter(Boolean)
              .join(', ')

            return (
              <button
                key={day}
                disabled={!editable}
                onClick={() => setSelected(day)}
                aria-label={label}
                title={!inside ? t.calendar.outside : !editable ? t.calendar.future : undefined}
                className={`relative flex aspect-square flex-col items-center justify-between overflow-hidden rounded-md border-2 p-1 text-sm font-extrabold transition-transform ${
                  !inside
                    ? 'border-transparent text-ink/20'
                    : !editable
                      ? 'border-dashed border-ink/25 text-ink/35'
                      : isToday
                        ? 'border-ink bg-sun hard-shadow-sm'
                        : 'border-ink bg-white/50 active:scale-95'
                }`}
              >
                <span className="leading-none">{fromIsoDate(day).getDate()}</span>
                {training && (
                  <span className="absolute top-1 right-1 h-1.5 w-1.5 rotate-45 bg-ink/70" title={t.trainingDay} />
                )}
                {pastPending && <span className="absolute top-0.5 left-1 text-[9px] text-frevo">?</span>}
                {inside && (
                  <span className="flex w-full gap-0.5">
                    <span
                      className="h-1.5 flex-1 rounded-l-full"
                      style={{ background: entry?.workout ? workoutColor[entry.workout] : 'rgb(26 18 48 / 0.12)' }}
                    />
                    <span
                      className="h-1.5 flex-1 rounded-r-full"
                      style={{ background: entry?.diet ? dietColor[entry.diet] : 'rgb(26 18 48 / 0.12)' }}
                    />
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </Poster>

      <Legend />

      {selected && <DailyEntrySheet date={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

function Legend() {
  const item = (color: string, text: string) => (
    <li className="flex items-center gap-1.5">
      <span className="h-2.5 w-5 rounded-full border border-ink" style={{ background: color }} />
      {text}
    </li>
  )
  return (
    <Poster tone="paper" tilt={0.8} delay={100} className="!p-3 text-xs font-bold">
      <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink/55">{t.calendar.legend}</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="mb-1 font-display text-base">{t.workout} ◧</p>
          <ul className="space-y-1">
            {item(workoutColor.done, workoutLabels.done)}
            {item(workoutColor.rest, workoutLabels.rest)}
            {item(workoutColor.missed, workoutLabels.missed)}
          </ul>
        </div>
        <div>
          <p className="mb-1 font-display text-base">{t.diet} ◨</p>
          <ul className="space-y-1">
            {item(dietColor.followed, dietLabels.followed)}
            {item(dietColor.partial, dietLabels.partial)}
            {item(dietColor.broken, dietLabels.broken)}
          </ul>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-ink/70">
        <span className="h-1.5 w-1.5 rotate-45 bg-ink/70" /> {t.trainingDay}
        <span className="ml-3 text-frevo">?</span> {t.pending}
      </p>
    </Poster>
  )
}
