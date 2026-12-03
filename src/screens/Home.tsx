import { EntryEditor } from '../components/EntryEditor'
import { Poster, PosterTitle } from '../components/Poster'
import { Stats } from '../components/Stats'
import { daysUntilDDay, isWithinChallenge } from '../domain/dates'
import { formatDate, formatLongDate } from '../i18n/format'
import { t } from '../i18n/strings'
import { useAppData } from '../state/AppStore'
import { CarnivalDay } from './CarnivalDay'

export function Home({ onPlanNext }: { onPlanNext: () => void }) {
  const { data, today } = useAppData()
  const days = daysUntilDDay(data.challenge, today)
  if (days <= 0) return <CarnivalDay onPlanNext={onPlanNext} />

  const entry = data.entries[today]
  const started = isWithinChallenge(data.challenge, today)
  const pending = started && (!entry?.workout || !entry?.diet)

  return (
    <div className="space-y-7">
      {/* Countdown: o número domina a tela. */}
      <header className="relative pt-4 text-center">
        <span className="inline-block -rotate-3 rounded-sm border-2 border-ink bg-frevo px-3 py-1 font-display text-lg uppercase tracking-wider text-ink hard-shadow-sm">
          {t.home.left}
        </span>
        <p
          className="countdown-digits mt-1 select-none leading-[0.85]"
          style={{ fontSize: days > 99 ? 'clamp(6rem, 34vw, 10rem)' : 'clamp(8rem, 46vw, 13rem)' }}
          aria-live="polite"
        >
          {days}
        </p>
        <p className="mt-3 font-display text-3xl leading-none">
          {t.home.days(days)} <span className="text-sun">{t.home.untilCarnival}</span>
        </p>
        <p className="mt-2 text-sm font-semibold text-paper/60">
          {t.settings.dDay}: {formatDate(data.challenge.dDay, "EEEE, dd/MM/yyyy")}
        </p>
      </header>

      {started ? (
        <div className={`rounded-sm ${pending ? 'animate-pulse-ring' : ''}`}>
          <Poster tilt={-0.8} tape delay={80}>
            <div className="mb-4 flex items-end justify-between gap-2">
              <PosterTitle>{t.home.todayPoster}</PosterTitle>
              <span className="text-right text-xs font-bold text-ink/55">{formatLongDate(today)}</span>
            </div>
            {pending && (
              <p className="mb-4 rounded-md bg-sun/50 px-3 py-2 text-sm font-bold">{t.home.pendingHint}</p>
            )}
            <EntryEditor key={today} date={today} />
          </Poster>
        </div>
      ) : (
        <Poster tone="lilac" tilt={-1} tape delay={80}>
          <p className="font-display text-2xl leading-tight">{t.home.notStarted(formatDate(data.challenge.startDate))}</p>
        </Poster>
      )}

      <Stats data={data} today={today} baseDelay={160} />
    </div>
  )
}
