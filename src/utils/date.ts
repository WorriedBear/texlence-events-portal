export interface CountdownParts {
  totalMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
  isUrgent: boolean // within 24 hours
}

/** Computes a countdown breakdown from now until the given ISO date-time. */
export function getCountdown(targetIso: string, now: Date = new Date()): CountdownParts {
  const totalMs = new Date(targetIso).getTime() - now.getTime()
  const isPast = totalMs <= 0
  const abs = Math.abs(totalMs)

  const days = Math.floor(abs / (1000 * 60 * 60 * 24))
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((abs / (1000 * 60)) % 60)
  const seconds = Math.floor((abs / 1000) % 60)

  return {
    totalMs,
    days,
    hours,
    minutes,
    seconds,
    isPast,
    isUrgent: !isPast && totalMs <= 24 * 60 * 60 * 1000,
  }
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })
}
