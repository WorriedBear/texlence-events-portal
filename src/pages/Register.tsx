import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getEventById } from '../services/eventService'
import { NotFound } from './NotFound'
import { useUserState } from '../hooks/useUserState'
import { useToast } from '../hooks/useToast'

interface FormErrors {
  name?: string
  email?: string
  phone?: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^\d{10}$/

export function Register() {
  const { eventId } = useParams<{ eventId: string }>()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { isRegistered, register } = useUserState()
  const event = eventId ? getEventById(eventId) : undefined

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [teamName, setTeamName] = useState('')
  const [teamMembers, setTeamMembers] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})

  const alreadyRegistered = event ? isRegistered(event.id) : false
  const isTeamEvent = event ? !event.teamSize.toLowerCase().includes('individual') : false

  useEffect(() => {
    if (event && alreadyRegistered) {
      showToast('You are already registered for this event.', 'info')
      navigate('/my-events', { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event, alreadyRegistered])

  if (!event) return <NotFound />
  if (alreadyRegistered) return null

  const validate = (): boolean => {
    const next: FormErrors = {}
    if (!name.trim()) next.name = 'Full name is required.'
    if (!email.trim()) next.email = 'Email is required.'
    else if (!EMAIL_REGEX.test(email.trim())) next.email = 'Enter a valid email address.'
    if (!phone.trim()) next.phone = 'Phone number is required.'
    else if (!PHONE_REGEX.test(phone.trim())) next.phone = 'Enter a valid 10-digit phone number.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const ok = register(event.id, {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      teamName: teamName.trim() || undefined,
      teamMembers: teamMembers.trim() || undefined,
    })

    if (ok) navigate('/my-events')
  }

  return (
    <div className="mx-auto max-w-lg">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-brand-700"
      >
        ← Back to event
      </button>

      <h1 className="text-2xl font-bold text-slate-900">Register for {event.title}</h1>
      <p className="mt-1 text-sm text-slate-500">
        📅 {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} ·
        📍 {event.venue}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6">
        <Field label="Full Name" htmlFor="name" error={errors.name}>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={inputClass(errors.name)}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputClass(errors.email)}
          />
        </Field>

        <Field label="Phone Number" htmlFor="phone" error={errors.phone}>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={inputClass(errors.phone)}
            placeholder="10-digit mobile number"
          />
        </Field>

        {isTeamEvent && (
          <>
            <Field label="Team Name (optional)" htmlFor="teamName">
              <input
                id="teamName"
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className={inputClass()}
              />
            </Field>

            <Field label="Team Members (optional)" htmlFor="teamMembers">
              <textarea
                id="teamMembers"
                value={teamMembers}
                onChange={(e) => setTeamMembers(e.target.value)}
                rows={2}
                placeholder={`Names of other members (max team size: ${event.teamSize})`}
                className={inputClass()}
              />
            </Field>
          </>
        )}

        <button
          type="submit"
          className="mt-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Confirm Registration
        </button>
      </form>
    </div>
  )
}

function inputClass(error?: string) {
  return `w-full rounded-lg border px-3 py-2 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 ${
    error
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-300 focus:border-brand-500 focus:ring-brand-100'
  }`
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
