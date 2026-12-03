import { useRef, useState, type ReactNode } from 'react'
import { Poster, PosterTitle, type PosterTone } from '../components/Poster'
import { WeekdayPicker } from '../components/WeekdayPicker'
import { BODY_MEASURES, type BodyMeasure } from '../domain/types'
import { activePlan } from '../domain/weeklyPlan'
import { measureLabels, t } from '../i18n/strings'
import { useAppData } from '../state/AppStore'
import { backupFileName, exportJson, importJson } from '../storage/repository'

function Section({ title, hint, tone = 'paper', tilt, delay, children }: { title: string; hint?: string; tone?: PosterTone; tilt: number; delay: number; children: ReactNode }) {
  return (
    <Poster tone={tone} tilt={tilt} delay={delay}>
      <PosterTitle>{title}</PosterTitle>
      {hint && <p className="mt-1 text-xs font-semibold opacity-70">{hint}</p>}
      <div className="mt-4">{children}</div>
    </Poster>
  )
}

const Flash = ({ text }: { text: string | null }) =>
  text ? <p className="mt-2 text-sm font-extrabold">✓ {text}</p> : null

export function Settings() {
  const { data, today, dispatch } = useAppData()
  const fileInput = useRef<HTMLInputElement>(null)

  const [dDay, setDDay] = useState(data.challenge.dDay)
  const [startDate, setStartDate] = useState(data.challenge.startDate)
  const datesValid = Boolean(dDay && startDate && startDate < dDay)
  const [datesMsg, setDatesMsg] = useState<string | null>(null)

  const [weekdays, setWeekdays] = useState(activePlan(data.plans, today)?.trainingWeekdays ?? [])
  const [planMsg, setPlanMsg] = useState<string | null>(null)
  const [backupMsg, setBackupMsg] = useState<string | null>(null)

  const download = () => {
    const blob = new Blob([exportJson(data)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = backupFileName(today)
    a.click()
    URL.revokeObjectURL(url)
  }

  const onImport = async (file: File | undefined) => {
    if (!file) return
    const result = importJson(await file.text())
    if (!result.ok) {
      setBackupMsg(null)
      window.alert(t.settings.importError)
    } else if (window.confirm(t.settings.confirmImport)) {
      dispatch({ type: 'init', data: result.data })
      setDDay(result.data.challenge.dDay)
      setStartDate(result.data.challenge.startDate)
      setWeekdays(activePlan(result.data.plans, today)?.trainingWeekdays ?? [])
      setBackupMsg(t.settings.imported)
    }
    if (fileInput.current) fileInput.current.value = ''
  }

  const toggleMeasure = (m: BodyMeasure) => {
    const next = data.activeMeasures.includes(m)
      ? data.activeMeasures.filter((x) => x !== m)
      : BODY_MEASURES.filter((x) => x === m || data.activeMeasures.includes(x))
    dispatch({ type: 'setActiveMeasures', measures: next })
  }

  const resetChallenge = () => {
    if (window.confirm(t.settings.confirmReset)) download()
    if (window.confirm(t.settings.confirmResetFinal)) dispatch({ type: 'reset' })
  }

  return (
    <div className="space-y-6 pt-2">
      <h1 className="font-display text-5xl leading-none">
        {t.settings.title}
        <span className="text-sun">.</span>
      </h1>

      <Section title={t.settings.challenge} tilt={-0.8} delay={0}>
        <div className="grid grid-cols-2 gap-3">
          <label>
            <span className="label">{t.settings.startDate}</span>
            <input type="date" value={startDate} onChange={(e) => { setStartDate(e.target.value); setDatesMsg(null) }} className="field" />
          </label>
          <label>
            <span className="label">{t.settings.dDay}</span>
            <input type="date" value={dDay} onChange={(e) => { setDDay(e.target.value); setDatesMsg(null) }} className="field" />
          </label>
        </div>
        {!datesValid && <p className="mt-2 text-sm font-bold text-frevo">{t.settings.invalidDates}</p>}
        <button
          disabled={!datesValid}
          onClick={() => {
            dispatch({ type: 'updateChallenge', challenge: { dDay, startDate } })
            setDatesMsg(t.settings.datesSaved)
          }}
          className="btn mt-4 w-full bg-sun"
        >
          {t.settings.saveDates}
        </button>
        <Flash text={datesMsg} />
      </Section>

      <Section title={t.settings.plan} hint={t.settings.planHint} tone="sun" tilt={1} delay={70}>
        <div className="rounded-md bg-paper/70 p-2">
          <WeekdayPicker value={weekdays} onChange={(d) => { setWeekdays(d); setPlanMsg(null) }} />
        </div>
        <button
          onClick={() => {
            dispatch({ type: 'changePlan', trainingWeekdays: weekdays, from: today })
            setPlanMsg(t.settings.planSaved)
          }}
          className="btn mt-4 w-full bg-paper"
        >
          {t.settings.savePlan}
        </button>
        <Flash text={planMsg} />
      </Section>

      <Section title={t.settings.measures} hint={t.settings.measuresHint} tilt={-0.6} delay={140}>
        <div className="flex flex-wrap gap-2">
          {BODY_MEASURES.map((m) => {
            const on = data.activeMeasures.includes(m)
            return (
              <button
                key={m}
                aria-pressed={on}
                onClick={() => toggleMeasure(m)}
                className={`rounded-full border-2 border-ink px-3.5 py-1.5 text-sm font-extrabold ${on ? 'bg-mint hard-shadow-sm' : 'border-dashed text-ink/50'}`}
              >
                {measureLabels[m]}
              </button>
            )
          })}
        </div>
      </Section>

      <Section title={t.settings.backup} hint={t.settings.backupHint} tone="lilac" tilt={0.8} delay={210}>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={download} className="btn bg-paper">
            {t.settings.export}
          </button>
          <button onClick={() => fileInput.current?.click()} className="btn bg-paper">
            {t.settings.import}
          </button>
        </div>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => onImport(e.target.files?.[0])}
        />
        <Flash text={backupMsg} />
      </Section>

      <Section title={t.settings.danger} hint={t.settings.dangerHint} tone="frevo" tilt={-1} delay={280}>
        <button onClick={resetChallenge} className="btn w-full bg-paper">
          {t.settings.newChallenge}
        </button>
      </Section>

      <p className="pb-2 text-center text-xs font-semibold text-paper/40">{t.appName} · dados salvos neste aparelho</p>
    </div>
  )
}
