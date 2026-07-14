import type { Registration, UserState } from '../types/event'

const USER_STATE_KEY = 'texlence_user_state_v1'
const REGISTRATIONS_KEY = 'texlence_registrations_v1'

const EMPTY_STATE: UserState = { registeredEventIds: [], savedEventIds: [] }

function isValidUserState(value: unknown): value is UserState {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  return Array.isArray(v.registeredEventIds) && Array.isArray(v.savedEventIds)
}

/** Reads user state from Local Storage. Falls back to an empty state on missing/corrupt data. */
export function readUserState(): UserState {
  try {
    const raw = window.localStorage.getItem(USER_STATE_KEY)
    if (!raw) return { ...EMPTY_STATE }
    const parsed = JSON.parse(raw)
    return isValidUserState(parsed) ? parsed : { ...EMPTY_STATE }
  } catch {
    return { ...EMPTY_STATE }
  }
}

/** Writes user state to Local Storage. Returns false (instead of throwing) if the write fails. */
export function writeUserState(state: UserState): boolean {
  try {
    window.localStorage.setItem(USER_STATE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export function readRegistrations(): Registration[] {
  try {
    const raw = window.localStorage.getItem(REGISTRATIONS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeRegistrations(registrations: Registration[]): boolean {
  try {
    window.localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations))
    return true
  } catch {
    return false
  }
}

/** Clears all TeXLence data from Local Storage (used by "Reset My Data"). */
export function clearAllData(): boolean {
  try {
    window.localStorage.removeItem(USER_STATE_KEY)
    window.localStorage.removeItem(REGISTRATIONS_KEY)
    return true
  } catch {
    return false
  }
}

/** Quick capability check so the UI can warn the user up front (private browsing, storage disabled, etc). */
export function isStorageAvailable(): boolean {
  try {
    const testKey = '__texlence_storage_test__'
    window.localStorage.setItem(testKey, '1')
    window.localStorage.removeItem(testKey)
    return true
  } catch {
    return false
  }
}
