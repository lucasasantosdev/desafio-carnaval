import { DIET_STATUSES, WORKOUT_STATUSES, type DietStatus, type WorkoutStatus } from '../domain/types'
import { dietLabels, t, workoutLabels } from '../i18n/strings'

// Cada status vira um "carimbo". Tocar no carimbo ativo volta para Pendente.

const workoutStyle: Record<WorkoutStatus, string> = {
  done: 'bg-mint',
  rest: 'bg-lilac',
  missed: 'bg-frevo',
}
const dietStyle: Record<DietStatus, string> = {
  followed: 'bg-mint',
  partial: 'bg-sun',
  broken: 'bg-frevo',
}

interface PickerProps<S extends string> {
  label: string
  options: readonly S[]
  labels: Record<S, string>
  styles: Record<S, string>
  value: S | undefined
  onChange: (value: S | undefined) => void
  hint?: string
}

function Picker<S extends string>({ label, options, labels, styles, value, onChange, hint }: PickerProps<S>) {
  return (
    <fieldset>
      <legend className="mb-2 flex w-full items-baseline justify-between">
        <span className="font-display text-xl">{label}</span>
        <span className="text-xs font-bold uppercase tracking-widest text-ink/55">
          {hint ? `${hint} · ` : ''}
          {value ? labels[value] : t.pending}
        </span>
      </legend>
      <div className="grid grid-cols-3 gap-2">
        {options.map((option) => {
          const active = option === value
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(active ? undefined : option)}
              className={`relative h-14 rounded-lg border-2 border-ink text-sm font-extrabold uppercase tracking-wide transition-all ${
                active
                  ? `${styles[option]} hard-shadow-sm`
                  : 'border-dashed bg-transparent text-ink/60 hover:bg-ink/5'
              }`}
            >
              <span key={active ? 'on' : 'off'} className={active ? 'inline-block animate-stamp' : ''}>
                {labels[option]}
              </span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function WorkoutPicker(props: {
  value: WorkoutStatus | undefined
  onChange: (v: WorkoutStatus | undefined) => void
  isTrainingDay: boolean
}) {
  return (
    <Picker
      label={t.workout}
      options={WORKOUT_STATUSES}
      labels={workoutLabels}
      styles={workoutStyle}
      value={props.value}
      onChange={props.onChange}
      hint={props.isTrainingDay ? t.trainingDay : t.restDay}
    />
  )
}

export function DietPicker(props: { value: DietStatus | undefined; onChange: (v: DietStatus | undefined) => void }) {
  return (
    <Picker
      label={t.diet}
      options={DIET_STATUSES}
      labels={dietLabels}
      styles={dietStyle}
      value={props.value}
      onChange={props.onChange}
    />
  )
}
