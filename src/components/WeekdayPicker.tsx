import { weekdayShort } from '../i18n/strings'

/** Chips dos dias da semana para montar o Plano semanal. */
export function WeekdayPicker({ value, onChange }: { value: number[]; onChange: (days: number[]) => void }) {
  const toggle = (day: number) =>
    onChange(value.includes(day) ? value.filter((d) => d !== day) : [...value, day].sort((a, b) => a - b))

  return (
    <div className="grid grid-cols-7 gap-1.5">
      {weekdayShort.map((label, day) => {
        const on = value.includes(day)
        return (
          <button
            key={day}
            type="button"
            aria-pressed={on}
            onClick={() => toggle(day)}
            className={`aspect-[3/4] rounded-md border-2 border-ink text-[10px] font-extrabold uppercase tracking-tight transition-all ${
              on ? '-translate-y-0.5 bg-sun hard-shadow-sm' : 'border-dashed text-ink/50'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
