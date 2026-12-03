import { useState } from 'react'
import { MeasureChart } from '../components/MeasureChart'
import { MeasurementFields } from '../components/MeasurementForm'
import { draftFromMeasurement, draftToMeasurement, type MeasurementDraft } from '../components/measurementDraft'
import { Poster, PosterTitle } from '../components/Poster'
import { metricDelta, metricSeries, type BodyMetric } from '../domain/measurements'
import type { IsoDate } from '../domain/types'
import { formatDate, formatDelta, formatNumber } from '../i18n/format'
import { measureLabels, metricLabel, metricUnit, t } from '../i18n/strings'
import { useAppData } from '../state/AppStore'

export function Body() {
  const { data, today, dispatch } = useAppData()
  const [date, setDate] = useState<IsoDate>(today)
  const [draft, setDraft] = useState<MeasurementDraft>(() => draftFromMeasurement(data.measurements[today]))
  const [saved, setSaved] = useState(false)
  const [metric, setMetric] = useState<BodyMetric>('weight')

  const metrics: BodyMetric[] = ['weight', ...data.activeMeasures]
  const series = metricSeries(data.measurements, metric)
  const delta = metricDelta(data.measurements, metric)
  const history = Object.keys(data.measurements).sort().reverse()
  const exists = Boolean(data.measurements[date])

  const changeDate = (next: IsoDate) => {
    setDate(next)
    setDraft(draftFromMeasurement(data.measurements[next]))
    setSaved(false)
  }

  const save = () => {
    dispatch({ type: 'saveMeasurement', date, measurement: draftToMeasurement(draft, data.activeMeasures) })
    setSaved(true)
  }

  return (
    <div className="space-y-6 pt-2">
      <h1 className="font-display text-5xl leading-none">
        {t.body.title}
        <span className="text-frevo">.</span>
      </h1>

      <Poster tilt={-0.8} tape>
        <PosterTitle className="mb-4">{t.body.newMeasurement}</PosterTitle>
        <label className="mb-3 block">
          <span className="label">{t.body.date}</span>
          <input type="date" value={date} max={today} onChange={(e) => e.target.value && changeDate(e.target.value)} className="field" />
        </label>
        {exists && <p className="mb-3 text-xs font-bold text-ink/60">{t.body.replaceHint}</p>}
        <MeasurementFields
          draft={draft}
          onChange={(d) => {
            setDraft(d)
            setSaved(false)
          }}
          active={data.activeMeasures}
        />
        <button onClick={save} className="btn mt-4 w-full bg-mint">
          {saved ? `✓ ${t.body.saved}` : t.save}
        </button>
      </Poster>

      <Poster tone="paper" tilt={0.8} delay={80}>
        <PosterTitle className="mb-3">{t.body.evolution}</PosterTitle>
        <div className="-mx-1 mb-3 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {metrics.map((m) => (
            <button
              key={m}
              onClick={() => setMetric(m)}
              className={`shrink-0 rounded-full border-2 border-ink px-3 py-1 text-xs font-extrabold uppercase tracking-wide ${
                m === metric ? 'bg-frevo hard-shadow-sm' : 'bg-transparent text-ink/60'
              }`}
            >
              {metricLabel(m)}
            </button>
          ))}
        </div>
        {series.length >= 2 ? (
          <>
            <p className="mb-2 flex items-baseline gap-2">
              <span className="font-display text-4xl">
                {formatDelta(delta ?? 0)}
                <span className="text-lg"> {metricUnit(metric)}</span>
              </span>
              <span className="text-xs font-bold text-ink/55">{t.body.delta}</span>
            </p>
            <MeasureChart points={series} unit={metricUnit(metric)} />
          </>
        ) : (
          <p className="py-6 text-center text-sm font-semibold text-ink/60">{t.body.notEnough}</p>
        )}
      </Poster>

      <Poster tone="paper" tilt={-0.5} delay={160}>
        <PosterTitle className="mb-3">{t.body.history}</PosterTitle>
        {history.length === 0 ? (
          <p className="text-sm font-semibold text-ink/60">{t.body.empty}</p>
        ) : (
          <ul className="divide-y-2 divide-dashed divide-ink/20">
            {history.map((d) => {
              const m = data.measurements[d]
              const parts = [
                m.weight !== undefined ? `${formatNumber(m.weight)} kg` : null,
                ...Object.entries(m.measures).map(
                  ([k, v]) => `${measureLabels[k as keyof typeof measureLabels]} ${formatNumber(v)}`,
                ),
              ].filter(Boolean)
              return (
                <li key={d} className="flex items-center gap-3 py-2.5">
                  <button onClick={() => changeDate(d)} className="flex-1 text-left">
                    <p className="font-display text-lg leading-none">{formatDate(d)}</p>
                    <p className="mt-1 text-xs font-semibold text-ink/65">{parts.join(' · ')}</p>
                  </button>
                  <button
                    onClick={() => window.confirm(t.body.confirmDelete(formatDate(d))) && dispatch({ type: 'deleteMeasurement', date: d })}
                    className="rounded-md px-2 py-1 text-xs font-extrabold uppercase text-frevo hover:bg-frevo/10"
                  >
                    {t.body.delete}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </Poster>
    </div>
  )
}
