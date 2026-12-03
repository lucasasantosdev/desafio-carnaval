import type { CSSProperties, ReactNode } from 'react'

export type PosterTone = 'paper' | 'sun' | 'frevo' | 'mint' | 'lilac'

const toneClasses: Record<PosterTone, string> = {
  paper: 'bg-paper text-ink',
  sun: 'bg-sun text-ink',
  frevo: 'bg-frevo text-ink',
  mint: 'bg-mint text-ink',
  lilac: 'bg-lilac text-ink',
}

interface PosterProps {
  children: ReactNode
  tone?: PosterTone
  /** Inclinação em graus — cartazes nunca ficam perfeitamente retos. */
  tilt?: number
  /** Atraso da animação de entrada, em ms (entrada escalonada). */
  delay?: number
  /** Fita adesiva no topo. */
  tape?: boolean
  className?: string
}

/** Cartaz de papel colado no muro: base visual de todos os blocos de conteúdo. */
export function Poster({ children, tone = 'paper', tilt = 0, delay = 0, tape = false, className = '' }: PosterProps) {
  const style = { '--tilt': `${tilt}deg`, animationDelay: `${delay}ms` } as CSSProperties
  return (
    <section
      style={style}
      className={`relative animate-poster-in rounded-sm border-2 border-ink p-4 hard-shadow ${toneClasses[tone]} ${className}`}
    >
      {tape && (
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-4deg] bg-paper-2/80 shadow-sm"
          style={{ clipPath: 'polygon(4% 0, 96% 6%, 100% 100%, 0 94%)' }}
        />
      )}
      {children}
    </section>
  )
}

/** Título de seção no estilo letreiro de cartaz. */
export function PosterTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-display text-2xl leading-none tracking-wide ${className}`}>{children}</h2>
}
