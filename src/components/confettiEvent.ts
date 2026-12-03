export const CONFETTI_EVENT = 'carnival:confetti'

/** Dispara uma chuva de confete. Reservado para conquistas. */
export const fireConfetti = () => window.dispatchEvent(new Event(CONFETTI_EVENT))
