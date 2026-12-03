import { useEffect, useRef } from 'react'
import { CONFETTI_EVENT as EVENT } from './confettiEvent'

const COLORS = ['#ffd23f', '#ff3e8a', '#19c39c', '#9b5de5', '#f6ebd9']

interface Piece {
  x: number
  y: number
  vx: number
  vy: number
  rot: number
  vr: number
  w: number
  h: number
  color: string
}

/** Canvas de confete em tela cheia, sem dependências. */
export function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let pieces: Piece[] = []
    let frame = 0

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio
      canvas.height = window.innerHeight * devicePixelRatio
    }

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pieces = pieces.filter((p) => p.y < canvas.height + 40)
      for (const p of pieces) {
        p.vy += 0.18 * devicePixelRatio
        p.vx *= 0.99
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vr
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2)))
        ctx.restore()
      }
      frame = pieces.length ? requestAnimationFrame(tick) : 0
    }

    const burst = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      resize()
      const dpr = devicePixelRatio
      for (let i = 0; i < 160; i++) {
        const fromLeft = i % 2 === 0
        pieces.push({
          x: fromLeft ? 0 : canvas.width,
          y: canvas.height * 0.75,
          vx: (fromLeft ? 1 : -1) * (4 + Math.random() * 9) * dpr,
          vy: -(9 + Math.random() * 11) * dpr,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.4,
          w: (6 + Math.random() * 6) * dpr,
          h: (8 + Math.random() * 8) * dpr,
          color: COLORS[i % COLORS.length],
        })
      }
      if (!frame) frame = requestAnimationFrame(tick)
    }

    window.addEventListener(EVENT, burst)
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener(EVENT, burst)
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-50 h-full w-full" />
}
