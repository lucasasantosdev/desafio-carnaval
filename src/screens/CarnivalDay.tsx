import { useEffect } from 'react'
import { fireConfetti } from '../components/confettiEvent'
import { Poster } from '../components/Poster'
import { Stats } from '../components/Stats'
import { challengeDays } from '../domain/dates'
import { formatDate } from '../i18n/format'
import { t } from '../i18n/strings'
import { useAppData } from '../state/AppStore'

/** Tela do Dia D: o Desafio acabou, mostra o resumo final. */
export function CarnivalDay({ onPlanNext }: { onPlanNext?: () => void }) {
  const { data, today } = useAppData()

  useEffect(() => {
    const id = window.setTimeout(fireConfetti, 400)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div className="space-y-8 pt-6">
      <header className="text-center">
        <p className="countdown-digits text-[clamp(4rem,20vw,7rem)] leading-[0.9]">{t.carnival.title}</p>
        <p className="mt-4 font-display text-xl text-paper/90">{t.carnival.subtitle}</p>
      </header>

      <Poster tone="sun" tilt={-1.5} tape>
        <p className="text-xs font-extrabold uppercase tracking-[0.2em]">{t.carnival.summary}</p>
        <p className="font-display text-3xl">{t.carnival.days(challengeDays(data.challenge).length)}</p>
        <p className="text-sm font-semibold opacity-70">
          {formatDate(data.challenge.startDate)} → {formatDate(data.challenge.dDay)}
        </p>
      </Poster>

      <Stats data={data} today={today} baseDelay={120} />

      {onPlanNext && (
        <button onClick={onPlanNext} className="btn w-full bg-mint">
          {t.carnival.newChallenge}
        </button>
      )}
    </div>
  )
}
