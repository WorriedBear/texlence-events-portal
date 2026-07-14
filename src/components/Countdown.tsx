import { useCountdown } from '../hooks/useCountdown'

interface CountdownProps {
  targetIso: string
  pastLabel?: string
  compact?: boolean
}

export function Countdown({ targetIso, pastLabel = 'Registration closed', compact = false }: CountdownProps) {
  const { days, hours, minutes, isPast, isUrgent } = useCountdown(targetIso)

  if (isPast) {
    return <span className="text-sm font-medium text-slate-500">{pastLabel}</span>
  }

  const label = days > 0 ? `${days}d ${hours}h left` : `${hours}h ${minutes}m left`

  return (
    <span
      className={`text-sm font-semibold ${isUrgent ? 'text-red-600' : 'text-brand-700'} ${compact ? '' : 'inline-flex items-center gap-1'}`}
    >
      {!compact && <span aria-hidden="true">⏳</span>}
      {label}
    </span>
  )
}
