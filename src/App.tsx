import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Confetti } from './components/Confetti'
import { fireConfetti } from './components/confettiEvent'
import { Streamers } from './components/Streamers'
import { TabBar, type Tab } from './components/TabBar'
import { isWithinChallenge } from './domain/dates'
import { dietStreak, workoutStreak } from './domain/progress'
import { Calendar } from './screens/Calendar'
import { Home } from './screens/Home'
import { Onboarding } from './screens/Onboarding'
import { Settings } from './screens/Settings'
import { useAppData, useStore } from './state/AppStore'

const Body = lazy(() => import('./screens/Body').then((m) => ({ default: m.Body })))

/** Solta confete quando uma Sequência bate um novo recorde. */
function useRecordCelebration() {
  const { data, today } = useAppData()
  const best = workoutStreak(data, today).best + dietStreak(data, today).best
  const prev = useRef(best)
  useEffect(() => {
    if (best > prev.current) fireConfetti()
    prev.current = best
  }, [best])
}

function MainApp() {
  const { data, today } = useAppData()
  const [tab, setTab] = useState<Tab>('home')
  useRecordCelebration()

  // Volta ao topo ao trocar de aba.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [tab])

  const entry = data.entries[today]
  const pendingToday = isWithinChallenge(data.challenge, today) && (!entry?.workout || !entry?.diet)

  return (
    <>
      <main key={tab} className="relative z-10 mx-auto max-w-md px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-32">
        {tab === 'home' && <Home onPlanNext={() => setTab('settings')} />}
        {tab === 'calendar' && <Calendar />}
        {tab === 'body' && (
          <Suspense fallback={null}>
            <Body />
          </Suspense>
        )}
        {tab === 'settings' && <Settings />}
      </main>
      <TabBar active={tab} onChange={setTab} alert={tab !== 'home' && pendingToday} />
    </>
  )
}

export default function App() {
  const { data } = useStore()
  return (
    <>
      <Streamers />
      {data ? (
        <MainApp />
      ) : (
        <main className="relative z-10 mx-auto max-w-md px-5 pt-[calc(1rem+env(safe-area-inset-top))]">
          <Onboarding />
        </main>
      )}
      <Confetti />
    </>
  )
}
