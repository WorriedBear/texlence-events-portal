import { events } from '../data/events'
import type { EventCategory, TeXLenceEvent } from '../types/event'

export const CATEGORIES: EventCategory[] = [
  'AI',
  'Coding',
  'Design',
  'Product',
  'Workshop',
  'Case Competition',
]

/**
 * Thin data-access layer over the seed data. Every page reads events through
 * these functions rather than importing src/data/events directly, so a
 * future swap to a real API only touches this file.
 */
export function getAllEvents(): TeXLenceEvent[] {
  return [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

export function getEventById(id: string): TeXLenceEvent | undefined {
  return events.find((event) => event.id === id)
}

export function getNearestEvent(): TeXLenceEvent | undefined {
  return getAllEvents().find((event) => new Date(event.date).getTime() > Date.now()) ?? getAllEvents()[0]
}

export interface EventFilters {
  query?: string
  category?: EventCategory | 'All'
}

export function filterEvents(all: TeXLenceEvent[], { query, category }: EventFilters): TeXLenceEvent[] {
  const q = query?.trim().toLowerCase() ?? ''

  return all.filter((event) => {
    const matchesCategory = !category || category === 'All' || event.category === category
    if (!matchesCategory) return false

    if (!q) return true
    return (
      event.title.toLowerCase().includes(q) ||
      event.category.toLowerCase().includes(q) ||
      event.description.toLowerCase().includes(q)
    )
  })
}
