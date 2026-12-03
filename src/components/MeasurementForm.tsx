import type { BodyMeasure } from '../domain/types'
import type { MeasurementDraft } from './measurementDraft'
import { measureLabels, t } from '../i18n/strings'

/** Campos de peso e medidas ativas. */
export function MeasurementFields({
  draft,
  onChange,
  active,
}: {
  draft: MeasurementDraft
  onChange: (draft: MeasurementDraft) => void
  active: BodyMeasure[]
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <label className="col-span-2 block">
        <span className="label">{t.body.weight}</span>
        <input
          inputMode="decimal"
          placeholder="0,0"
          value={draft.weight}
          onChange={(e) => onChange({ ...draft, weight: e.target.value })}
          className="field font-display text-2xl tracking-wide"
        />
      </label>
      {active.map((key) => (
        <label key={key} className="block">
          <span className="label">{measureLabels[key]} (cm)</span>
          <input
            inputMode="decimal"
            placeholder="0"
            value={draft.measures[key] ?? ''}
            onChange={(e) => onChange({ ...draft, measures: { ...draft.measures, [key]: e.target.value } })}
            className="field"
          />
        </label>
      ))}
    </div>
  )
}
