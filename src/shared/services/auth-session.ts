import { clearToken, getToken, saveToken } from '#/core/api/client'

export function isAuthenticated() {
  return Boolean(getToken())
}

export function startSession(token: string) {
  saveToken(token)
}

export function endSession() {
  clearToken()
}
