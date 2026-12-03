import type { ReactNode } from 'react'
import { t } from '../i18n/strings'

export type Tab = 'home' | 'calendar' | 'body' | 'settings'

const icon = (path: ReactNode) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {path}
  </svg>
)

const icons: Record<Tab, ReactNode> = {
  // Máscara de carnaval
  home: icon(
    <>
      <path d="M2 8c3-2 7-2 10 0 3-2 7-2 10 0 0 5-3 9-6 9-2 0-3-2-4-2s-2 2-4 2c-3 0-6-4-6-9Z" />
      <circle cx="7.5" cy="11" r="1.5" />
      <circle cx="16.5" cy="11" r="1.5" />
    </>,
  ),
  calendar: icon(
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>,
  ),
  // Fita métrica
  body: icon(
    <>
      <circle cx="10" cy="12" r="7" />
      <circle cx="10" cy="12" r="2" />
      <path d="M17 12h5v5h-12" />
    </>,
  ),
  settings: icon(
    <>
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>,
  ),
}

const tabs: Tab[] = ['home', 'calendar', 'body', 'settings']

export function TabBar({ active, onChange, alert }: { active: Tab; onChange: (tab: Tab) => void; alert?: boolean }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-ink bg-night/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {tabs.map((tab) => {
          const on = tab === active
          return (
            <li key={tab}>
              <button
                onClick={() => onChange(tab)}
                aria-current={on ? 'page' : undefined}
                className={`relative flex w-full flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold uppercase tracking-wider transition-colors ${
                  on ? 'text-sun' : 'text-paper/55 hover:text-paper'
                }`}
              >
                <span className={on ? 'animate-wiggle' : ''}>{icons[tab]}</span>
                {t.tabs[tab]}
                {tab === 'home' && alert && (
                  <span className="absolute top-2 right-[calc(50%-18px)] h-2.5 w-2.5 rounded-full border-2 border-night bg-frevo" />
                )}
                {on && <span className="absolute top-0 h-1 w-10 rounded-b bg-sun" />}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
