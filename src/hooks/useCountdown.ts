import { useEffect, useState } from 'react'
import { getCountdown, type CountdownParts } from '../utils/date'

/** Live-updating countdown to a target ISO date-time. Ticks every second. */
export function useCountdown(targetIso: string): CountdownParts {
  const [countdown, setCountdown] = useState(() => getCountdown(targetIso))

  useEffect(() => {
    setCountdown(getCountdown(targetIso))
    const interval = window.setInterval(() => {
      setCountdown(getCountdown(targetIso))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [targetIso])

  return countdown
}
