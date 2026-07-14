import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Registration, UserState } from '../types/event'
import {
  clearAllData,
  isStorageAvailable,
  readRegistrations,
  readUserState,
  writeRegistrations,
  writeUserState,
} from '../utils/storage'
import { useToast } from './useToast'

interface UserStateContextValue {
  registeredEventIds: string[]
  savedEventIds: string[]
  storageAvailable: boolean
  isRegistered: (eventId: string) => boolean
  isSaved: (eventId: string) => boolean
  register: (eventId: string, details: Omit<Registration, 'eventId' | 'registeredAt'>) => boolean
  unregister: (eventId: string) => void
  toggleSaved: (eventId: string) => void
  getRegistration: (eventId: string) => Registration | undefined
  resetAllData: () => void
}

const UserStateContext = createContext<UserStateContextValue | null>(null)

export function UserStateProvider({ children }: { children: ReactNode }) {
  const { showToast } = useToast()
  const [state, setState] = useState<UserState>(() => readUserState())
  const [registrations, setRegistrations] = useState<Registration[]>(() => readRegistrations())
  const [storageAvailable] = useState(() => isStorageAvailable())

  const persist = useCallback(
    (next: UserState) => {
      const ok = writeUserState(next)
      if (ok) {
        setState(next)
      } else {
        showToast('Could not save — your browser storage may be full or disabled.', 'error')
      }
      return ok
    },
    [showToast],
  )

  const isRegistered = useCallback(
    (eventId: string) => state.registeredEventIds.includes(eventId),
    [state.registeredEventIds],
  )
  const isSaved = useCallback((eventId: string) => state.savedEventIds.includes(eventId), [state.savedEventIds])

  const register = useCallback(
    (eventId: string, details: Omit<Registration, 'eventId' | 'registeredAt'>) => {
      if (state.registeredEventIds.includes(eventId)) {
        showToast('You are already registered for this event.', 'info')
        return true
      }

      const next: UserState = {
        ...state,
        registeredEventIds: [...state.registeredEventIds, eventId],
      }
      const ok = persist(next)
      if (ok) {
        const record: Registration = { ...details, eventId, registeredAt: new Date().toISOString() }
        const nextRegistrations = [...registrations, record]
        if (writeRegistrations(nextRegistrations)) {
          setRegistrations(nextRegistrations)
        }
        showToast('Registration confirmed!', 'success')
      }
      return ok
    },
    [state, registrations, persist, showToast],
  )

  const unregister = useCallback(
    (eventId: string) => {
      const next: UserState = {
        ...state,
        registeredEventIds: state.registeredEventIds.filter((id) => id !== eventId),
      }
      if (persist(next)) {
        const nextRegistrations = registrations.filter((r) => r.eventId !== eventId)
        if (writeRegistrations(nextRegistrations)) setRegistrations(nextRegistrations)
        showToast('Registration cancelled.', 'info')
      }
    },
    [state, registrations, persist, showToast],
  )

  const toggleSaved = useCallback(
    (eventId: string) => {
      const alreadySaved = state.savedEventIds.includes(eventId)
      const next: UserState = {
        ...state,
        savedEventIds: alreadySaved
          ? state.savedEventIds.filter((id) => id !== eventId)
          : [...state.savedEventIds, eventId],
      }
      if (persist(next)) {
        showToast(alreadySaved ? 'Removed from bookmarks.' : 'Event bookmarked.', 'success')
      }
    },
    [state, persist, showToast],
  )

  const getRegistration = useCallback(
    (eventId: string) => registrations.find((r) => r.eventId === eventId),
    [registrations],
  )

  const resetAllData = useCallback(() => {
    if (clearAllData()) {
      setState({ registeredEventIds: [], savedEventIds: [] })
      setRegistrations([])
      showToast('All your data has been cleared.', 'info')
    } else {
      showToast('Could not clear data in this browser.', 'error')
    }
  }, [showToast])

  const value = useMemo<UserStateContextValue>(
    () => ({
      registeredEventIds: state.registeredEventIds,
      savedEventIds: state.savedEventIds,
      storageAvailable,
      isRegistered,
      isSaved,
      register,
      unregister,
      toggleSaved,
      getRegistration,
      resetAllData,
    }),
    [state, storageAvailable, isRegistered, isSaved, register, unregister, toggleSaved, getRegistration, resetAllData],
  )

  return <UserStateContext.Provider value={value}>{children}</UserStateContext.Provider>
}

export function useUserState(): UserStateContextValue {
  const ctx = useContext(UserStateContext)
  if (!ctx) throw new Error('useUserState must be used within a UserStateProvider')
  return ctx
}
