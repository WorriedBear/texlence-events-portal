export type EventCategory =
  | 'AI'
  | 'Coding'
  | 'Design'
  | 'Product'
  | 'Workshop'
  | 'Case Competition'

export interface EventFaq {
  question: string
  answer: string
}

export interface TeXLenceEvent {
  id: string
  title: string
  description: string
  category: EventCategory
  /** ISO 8601 date-time — when the event itself takes place */
  date: string
  /** ISO 8601 date-time — registration cutoff; countdown targets this */
  registrationDeadline: string
  venue: string
  organizer: string
  teamSize: string
  prize: string
  banner: string
  rules: string[]
  faqs: EventFaq[]
  trending?: boolean
}

/** Shape persisted to Local Storage under texlence_user_state_v1 */
export interface UserState {
  registeredEventIds: string[]
  savedEventIds: string[]
}

export interface Registration {
  eventId: string
  name: string
  email: string
  phone: string
  teamName?: string
  teamMembers?: string
  registeredAt: string
}
