import { Link } from 'react-router-dom'
import type { TeXLenceEvent } from '../types/event'
import { EventBanner } from './EventBanner'
import { CategoryBadge, RegisteredBadge, TrendingBadge } from './Badge'
import { Countdown } from './Countdown'
import { formatDate } from '../utils/date'
import { useUserState } from '../hooks/useUserState'

interface EventCardProps {
  event: TeXLenceEvent
}

export function EventCard({ event }: EventCardProps) {
  const { isRegistered, isSaved, toggleSaved } = useUserState()
  const registered = isRegistered(event.id)
  const saved = isSaved(event.id)

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link to={`/events/${event.id}`} className="block">
        <EventBanner category={event.category} gradient={event.banner} className="h-36 w-full" />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={event.category} />
          {event.trending && <TrendingBadge />}
          {registered && <RegisteredBadge />}
        </div>

        <Link to={`/events/${event.id}`} className="focus:outline-none">
          <h3 className="line-clamp-2 text-base font-semibold text-slate-900 group-hover:text-brand-700">
            {event.title}
          </h3>
        </Link>

        <div className="flex flex-col gap-1 text-sm text-slate-600">
          <span>📅 {formatDate(event.date)}</span>
          <span className="line-clamp-1">📍 {event.venue}</span>
          <span className="font-medium text-slate-800">🏆 {event.prize}</span>
        </div>

        <div className="mt-1">
          <Countdown targetIso={event.registrationDeadline} />
        </div>

        <div className="mt-auto flex items-center gap-2 pt-3">
          <Link
            to={`/events/${event.id}`}
            className="flex-1 rounded-lg bg-brand-600 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            {registered ? 'View Details' : 'Register'}
          </Link>
          <button
            type="button"
            onClick={() => toggleSaved(event.id)}
            aria-pressed={saved}
            aria-label={saved ? 'Remove bookmark' : 'Bookmark event'}
            title={saved ? 'Remove bookmark' : 'Bookmark event'}
            className={`rounded-lg border px-3 py-2 text-sm transition ${
              saved
                ? 'border-amber-400 bg-amber-50 text-amber-600'
                : 'border-slate-200 text-slate-400 hover:border-amber-300 hover:text-amber-500'
            }`}
          >
            {saved ? '★' : '☆'}
          </button>
        </div>
      </div>
    </div>
  )
}
