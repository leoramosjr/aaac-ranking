import type { RiotLookupAccount } from '#/modules/riot/types/riot.types'

const storageKey = 'aaac-ranking-session'

export type AuthSession = {
  fullName: string
  email: string
  course: string
  riotAccount: RiotLookupAccount
  createdAt: string
}

export function saveAuthSession(session: AuthSession) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(storageKey, JSON.stringify(session))
  }
}

export function readAuthSession(): AuthSession | null {
  if (typeof window === 'undefined') return null

  const stored = window.localStorage.getItem(storageKey)
  if (!stored) return null

  try {
    return JSON.parse(stored) as AuthSession
  } catch {
    window.localStorage.removeItem(storageKey)
    return null
  }
}
