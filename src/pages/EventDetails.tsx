import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getEventById } from '../services/eventService'
import { EventBanner } from '../components/EventBanner'
import { CategoryBadge, RegisteredBadge, TrendingBadge } from '../components/Badge'
import { Countdown } from '../components/Countdown'
import { NotFound } from './NotFound'
import { formatDate, formatTime, getCountdown } from '../utils/date'
import { useUserState } from '../hooks/useUserState'

export function EventDetails() {
  const { eventId } = useParams<{ eventId: string }>()
  const navigate = useNavigate()
  const event = eventId ? getEventById(eventId) : undefined
  const { isRegistered, isSaved, toggleSaved, unregister } = useUserState()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  if (!event) return <NotFound />

  const registered = isRegistered(event.id)
  const saved = isSaved(event.id)
  const deadline = getCountdown(event.registrationDeadline)

  return (
    <div className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-brand-700"
      >
        ← Back
      </button>

      <EventBanner category={event.category} gradient={event.banner} className="h-48 w-full rounded-xl sm:h-64" />

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <CategoryBadge category={event.category} />
        {event.trending && <TrendingBadge />}
        {registered && <RegisteredBadge />}
      </div>

      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">{event.title}</h1>
      <p className="mt-1 text-sm text-slate-500">Organized by {event.organizer}</p>

      <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
        <InfoField label="Date" value={formatDate(event.date)} />
        <InfoField label="Time" value={formatTime(event.date)} />
        <InfoField label="Venue" value={event.venue} />
        <InfoField label="Team Size" value={event.teamSize} />
      </div>

      {deadline.isUrgent && !deadline.isPast && (
        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          ⚠️ Registration deadline is within 24 hours — register now to avoid missing out.
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl bg-slate-100 px-4 py-3">
        <span className="text-sm font-semibold text-slate-700">🏆 Prize: {event.prize}</span>
        <Countdown targetIso={event.registrationDeadline} />
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900">Description</h2>
        <p className="mt-2 whitespace-pre-line text-slate-600">{event.description}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900">Rules</h2>
        <ul className="mt-2 list-inside list-disc space-y-1.5 text-slate-600">
          {event.rules.map((rule, i) => (
            <li key={i}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900">FAQs</h2>
        <div className="mt-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {event.faqs.map((faq, i) => {
            const isOpen = openFaq === i
            return (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-slate-800 hover:bg-slate-50"
                >
                  {faq.question}
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p className="px-4 pb-3 text-sm text-slate-600">{faq.answer}</p>}
              </div>
            )
          })}
        </div>
      </section>

      <div className="sticky bottom-4 mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
        {registered ? (
          <button
            type="button"
            onClick={() => unregister(event.id)}
            className="flex-1 rounded-lg border border-red-300 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            Cancel Registration
          </button>
        ) : deadline.isPast ? (
          <button
            type="button"
            disabled
            className="flex-1 cursor-not-allowed rounded-lg bg-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-500"
          >
            Registration Closed
          </button>
        ) : (
          <Link
            to={`/events/${event.id}/register`}
            className="flex-1 rounded-lg bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Register
          </Link>
        )}
        <button
          type="button"
          onClick={() => toggleSaved(event.id)}
          className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
            saved ? 'border-amber-400 bg-amber-50 text-amber-600' : 'border-slate-300 text-slate-600 hover:bg-slate-50'
          }`}
        >
          {saved ? '★ Saved' : '☆ Save'}
        </button>
      </div>
    </div>
  )
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  )
}
