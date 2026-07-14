import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getEventById } from '../services/eventService'
import { EventBanner } from '../components/EventBanner'
import { CategoryBadge } from '../components/Badge'
import { Countdown } from '../components/Countdown'
import { EmptyState } from '../components/EmptyState'
import { formatDate } from '../utils/date'
import { useUserState } from '../hooks/useUserState'

type Tab = 'registered' | 'saved'

export function MyEvents() {
  const [tab, setTab] = useState<Tab>('registered')
  const { registeredEventIds, savedEventIds, unregister, toggleSaved, resetAllData } = useUserState()

  const registeredEvents = useMemo(
    () =>
      registeredEventIds
        .map((id) => getEventById(id))
        .filter((e): e is NonNullable<typeof e> => !!e)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [registeredEventIds],
  )

  const savedEvents = useMemo(
    () =>
      savedEventIds
        .map((id) => getEventById(id))
        .filter((e): e is NonNullable<typeof e> => !!e)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [savedEventIds],
  )

  const activeEvents = tab === 'registered' ? registeredEvents : savedEvents

  const handleReset = () => {
    if (window.confirm('This will clear all your registrations and bookmarks from this browser. Continue?')) {
      resetAllData()
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900">My Events</h1>
        <p className="text-sm text-slate-500">Everything you've registered for or saved, in one place.</p>
      </div>

      <div className="mt-6 flex gap-2 border-b border-slate-200">
        <TabButton label="Registered" count={registeredEvents.length} active={tab === 'registered'} onClick={() => setTab('registered')} />
        <TabButton label="Saved" count={savedEvents.length} active={tab === 'saved'} onClick={() => setTab('saved')} />
      </div>

      <div className="mt-6">
        {activeEvents.length === 0 ? (
          <EmptyState
            icon={tab === 'registered' ? '🎟️' : '⭐'}
            title={tab === 'registered' ? 'No registrations yet' : 'No saved events yet'}
            description={
              tab === 'registered'
                ? "You haven't registered for any events. Browse what's happening and grab a spot."
                : "Bookmark an event you're unsure about, and it'll show up here."
            }
            action={
              <Link
                to="/"
                className="inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Browse Events
              </Link>
            }
          />
        ) : (
          <div className="flex flex-col gap-4">
            {activeEvents.map((event) => (
              <div
                key={event.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                <EventBanner category={event.category} gradient={event.banner} className="h-24 w-full rounded-lg sm:w-32 sm:shrink-0" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CategoryBadge category={event.category} />
                  </div>
                  <Link to={`/events/${event.id}`} className="mt-1 block font-semibold text-slate-900 hover:text-brand-700">
                    {event.title}
                  </Link>
                  <p className="mt-1 text-sm text-slate-500">
                    📅 {formatDate(event.date)} · 📍 {event.venue}
                  </p>
                  <div className="mt-1">
                    <Countdown targetIso={event.registrationDeadline} compact />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => (tab === 'registered' ? unregister(event.id) : toggleSaved(event.id))}
                  className="shrink-0 rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  {tab === 'registered' ? 'Cancel Registration' : 'Remove Bookmark'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {(registeredEvents.length > 0 || savedEvents.length > 0) && (
        <div className="mt-10 border-t border-slate-200 pt-4 text-center">
          <button type="button" onClick={handleReset} className="text-sm text-slate-400 underline hover:text-red-600">
            Reset My Data
          </button>
        </div>
      )}
    </div>
  )
}

function TabButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-2 border-b-2 px-3 py-2 text-sm font-medium transition ${
        active ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500 hover:text-slate-800'
      }`}
    >
      {label}
      <span className={`rounded-full px-2 py-0.5 text-xs ${active ? 'bg-brand-100 text-brand-700' : 'bg-slate-100 text-slate-500'}`}>
        {count}
      </span>
    </button>
  )
}
