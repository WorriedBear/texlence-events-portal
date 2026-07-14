import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SearchBar } from '../components/SearchBar'
import { FilterBar } from '../components/FilterBar'
import { EventCard } from '../components/EventCard'
import { EmptyState } from '../components/EmptyState'
import { EventGridSkeleton } from '../components/Skeletons'
import { EventBanner } from '../components/EventBanner'
import { CategoryBadge, TrendingBadge } from '../components/Badge'
import { Countdown } from '../components/Countdown'
import { CATEGORIES, filterEvents, getAllEvents, getNearestEvent } from '../services/eventService'
import { formatDate } from '../utils/date'
import { useDebounce } from '../hooks/useDebounce'
import type { EventCategory } from '../types/event'

export function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<EventCategory | 'All'>('All')
  const debouncedQuery = useDebounce(query, 200)

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 350)
    return () => window.clearTimeout(timeout)
  }, [])

  const allEvents = useMemo(() => getAllEvents(), [])
  const featured = useMemo(() => getNearestEvent(), [])
  const filtered = useMemo(
    () => filterEvents(allEvents, { query: debouncedQuery, category }),
    [allEvents, debouncedQuery, category],
  )

  const clearFilters = () => {
    setQuery('')
    setCategory('All')
  }

  return (
    <div className="flex flex-col gap-10">
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white sm:p-10">
        <h1 className="text-2xl font-bold sm:text-3xl">What's happening at XLRI</h1>
        <p className="mt-2 max-w-xl text-brand-100">
          Discover, search, and register for every TeXLence event — hackathons, workshops, and case competitions —
          in one place.
        </p>

        {featured && (
          <div className="mt-6 flex flex-col overflow-hidden rounded-xl bg-white text-slate-900 shadow-lg sm:flex-row">
            <EventBanner category={featured.category} gradient={featured.banner} className="h-40 w-full sm:h-auto sm:w-56" />
            <div className="flex flex-1 flex-col gap-2 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <CategoryBadge category={featured.category} />
                {featured.trending && <TrendingBadge />}
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">Nearest Event</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{featured.title}</h2>
              <p className="text-sm text-slate-500">
                📅 {formatDate(featured.date)} · 📍 {featured.venue}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <Countdown targetIso={featured.registrationDeadline} />
                <Link
                  to={`/events/${featured.id}`}
                  className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Search + Filters */}
      <section className="flex flex-col gap-4">
        <SearchBar value={query} onChange={setQuery} />
        <FilterBar categories={CATEGORIES} active={category} onChange={setCategory} />
      </section>

      {/* Results */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Upcoming Events</h2>
          {!isLoading && <span className="text-sm text-slate-500">{filtered.length} event(s) found</span>}
        </div>

        {isLoading ? (
          <EventGridSkeleton />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon="🔍"
            title="No events match your search"
            description="Try a different keyword or clear your filters to see everything happening at XLRI."
            action={
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Clear Filters
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
