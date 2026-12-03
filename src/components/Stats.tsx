import { dietAdherence, dietStreak, workoutAdherence, workoutStreak } from '../domain/progress'
import type { AppData, IsoDate } from '../domain/types'
import { formatPercent } from '../i18n/format'
import { t } from '../i18n/strings'
import { Poster, type PosterTone } from './Poster'

function AdherenceCard({ label, ratio, tone, tilt, delay }: { label: string; ratio: number | null; tone: PosterTone; tilt: number; delay: number }) {
  return (
    <Poster tone={tone} tilt={tilt} delay={delay} className="!p-3">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] opacity-75">
        {t.home.adherence} · {label}
      </p>
      <p className="font-display text-5xl leading-tight">{formatPercent(ratio)}</p>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full border-2 border-ink bg-paper/60">
        <div className="h-full bg-ink transition-[width] duration-700" style={{ width: `${(ratio ?? 0) * 100}%` }} />
      </div>
    </Poster>
  )
}

function StreakCard({ label, current, best, tilt, delay }: { label: string; current: number; best: number; tilt: number; delay: number }) {
  const onRecord = current > 0 && current === best
  return (
    <Poster tone="paper" tilt={tilt} delay={delay} className="!p-3">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink/60">
        {t.home.streak} · {label}
      </p>
      <p className="flex items-baseline gap-1.5">
        <span className="font-display text-5xl leading-tight">{current}</span>
        <span className="text-sm font-bold text-ink/60">{t.home.days(current)}</span>
      </p>
      <p className={`text-xs font-extrabold uppercase tracking-wider ${onRecord ? 'text-frevo' : 'text-ink/50'}`}>
        {onRecord ? `★ ${t.home.newRecord}` : `${t.home.best}: ${best}`}
      </p>
    </Poster>
  )
}

/** Grade de Aderência e Sequência de treino e dieta. */
export function Stats({ data, today, baseDelay = 0 }: { data: AppData; today: IsoDate; baseDelay?: number }) {
  const ws = workoutStreak(data, today)
  const ds = dietStreak(data, today)
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-4">
      <AdherenceCard label={t.workout} ratio={workoutAdherence(data, today)} tone="sun" tilt={-1.5} delay={baseDelay} />
      <AdherenceCard label={t.diet} ratio={dietAdherence(data, today)} tone="frevo" tilt={1.2} delay={baseDelay + 70} />
      <StreakCard label={t.workout} current={ws.current} best={ws.best} tilt={0.8} delay={baseDelay + 140} />
      <StreakCard label={t.diet} current={ds.current} best={ds.best} tilt={-1} delay={baseDelay + 210} />
    </div>
  )
}
