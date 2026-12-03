import { useState } from 'react'
import { MeasurementFields } from '../components/MeasurementForm'
import { draftToMeasurement, emptyDraft } from '../components/measurementDraft'
import { Poster } from '../components/Poster'
import { WeekdayPicker } from '../components/WeekdayPicker'
import { normalizeMeasurement } from '../domain/measurements'
import { BODY_MEASURES, type AppData, type BodyMeasure } from '../domain/types'
import { measureLabels, t } from '../i18n/strings'
import { useStore } from '../state/AppStore'

/** Sábado de Carnaval 2027 — sugestão padrão para o Dia D. */
const DEFAULT_D_DAY = '2027-02-06'

const tones = ['sun', 'frevo', 'mint', 'lilac', 'paper'] as const

export function Onboarding() {
  const { today, dispatch } = useStore()
  const [step, setStep] = useState(0)
  const [dDay, setDDay] = useState(today < DEFAULT_D_DAY ? DEFAULT_D_DAY : '')
  const [startDate, setStartDate] = useState(today)
  const [weekdays, setWeekdays] = useState<number[]>([1, 3, 5])
  const [measures, setMeasures] = useState<BodyMeasure[]>(['waist', 'abdomen'])
  const [draft, setDraft] = useState(emptyDraft)

  const last = t.onboarding.steps.length - 1
  const errors = [
    !dDay ? ' ' : null,
    !startDate || startDate >= dDay ? t.settings.invalidDates : null,
    weekdays.length === 0 ? t.onboarding.pickOneDay : null,
    null,
    null,
  ]
  const error = errors[step]

  const finish = (withMeasurement: boolean) => {
    const measurement = withMeasurement ? normalizeMeasurement(draftToMeasurement(draft, measures)) : undefined
    const data: AppData = {
      version: 1,
      challenge: { dDay, startDate },
      plans: [{ effectiveFrom: startDate, trainingWeekdays: weekdays }],
      entries: {},
      measurements: measurement ? { [today]: measurement } : {},
      activeMeasures: measures,
    }
    dispatch({ type: 'init', data })
  }

  const { title, text } = t.onboarding.steps[step]

  return (
    <div className="flex min-h-[calc(100dvh-3rem)] flex-col">
      <header className="pt-6 pb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-sun">{t.onboarding.kicker}</p>
        <h1 className="mt-1 font-display text-[clamp(2.6rem,13vw,4rem)] leading-[0.9]">
          Desafio
          <br />
          <span className="text-frevo">Carnaval</span>
        </h1>
        <ol className="mt-5 flex gap-1.5" aria-label={`Passo ${step + 1} de ${last + 1}`}>
          {t.onboarding.steps.map((_, i) => (
            <li key={i} className={`h-2 flex-1 rounded-full border border-ink ${i <= step ? 'bg-sun' : 'bg-paper/15'}`} />
          ))}
        </ol>
      </header>

      <Poster key={step} tone={tones[step]} tilt={step % 2 ? 1.2 : -1.2} tape>
        <p className="font-display text-sm opacity-60">
          {step + 1}/{last + 1}
        </p>
        <h2 className="font-display text-3xl leading-tight">{title}</h2>
        <p className="mt-1 mb-5 text-sm font-semibold opacity-75">{text}</p>

        <div className="rounded-md bg-paper/80 p-3">
          {step === 0 && (
            <input type="date" value={dDay} min={today} onChange={(e) => setDDay(e.target.value)} className="field font-display text-xl" />
          )}
          {step === 1 && (
            <input type="date" value={startDate} max={dDay} onChange={(e) => setStartDate(e.target.value)} className="field font-display text-xl" />
          )}
          {step === 2 && <WeekdayPicker value={weekdays} onChange={setWeekdays} />}
          {step === 3 && (
            <div className="flex flex-wrap gap-2">
              {BODY_MEASURES.map((m) => {
                const on = measures.includes(m)
                return (
                  <button
                    key={m}
                    aria-pressed={on}
                    onClick={() => setMeasures(on ? measures.filter((x) => x !== m) : BODY_MEASURES.filter((x) => x === m || measures.includes(x)))}
                    className={`rounded-full border-2 border-ink px-3.5 py-1.5 text-sm font-extrabold ${on ? 'bg-mint hard-shadow-sm' : 'border-dashed text-ink/50'}`}
                  >
                    {measureLabels[m]}
                  </button>
                )
              })}
            </div>
          )}
          {step === 4 && <MeasurementFields draft={draft} onChange={setDraft} active={measures} />}
        </div>
        {error?.trim() && <p className="mt-3 text-sm font-extrabold">{error}</p>}
      </Poster>

      <div className="mt-auto grid grid-cols-2 gap-3 pt-8 pb-4">
        {step > 0 ? (
          <button onClick={() => setStep(step - 1)} className="btn bg-paper">
            {t.back}
          </button>
        ) : (
          <span />
        )}
        {step < last ? (
          <button disabled={Boolean(error)} onClick={() => setStep(step + 1)} className="btn bg-sun">
            {t.next}
          </button>
        ) : (
          <button onClick={() => finish(true)} className="btn bg-mint">
            {t.finish}
          </button>
        )}
        {step === last && (
          <button onClick={() => finish(false)} className="col-span-2 py-2 text-sm font-bold text-paper/70 underline underline-offset-4">
            {t.skip}
          </button>
        )}
      </div>
    </div>
  )
}
