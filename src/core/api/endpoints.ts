import { apiFetch } from '#/core/api/client'

import type {
  AuthenticatedPlayerResponse,
  Course,
  LinkRiotAccountRequest,
  LoginRequest,
  LoginResponse,
  MatchHistoryEntry,
  MeResponse,
  Page,
  PublicPlayerResponse,
  RankingEntry,
  RankingQuery,
  RankingStats,
  RegisterRequest,
  RegisterResponse,
  RiotAccountSummary,
  UpdateMeRequest,
  VerifyEmailRequest,
} from '#/core/api/types'

export function getCourses() {
  return apiFetch<Course[]>('/api/courses')
}

export function register(data: RegisterRequest) {
  return apiFetch<RegisterResponse>('/api/auth/register', {
    method: 'POST',
    body: data,
  })
}

export function verifyEmail(data: VerifyEmailRequest) {
  return apiFetch<void>('/api/auth/verify-email', {
    method: 'POST',
    body: data,
  })
}

export function resendVerification(email: string) {
  return apiFetch<void>('/api/auth/resend-verification', {
    method: 'POST',
    body: { email },
  })
}

export function login(data: LoginRequest) {
  return apiFetch<LoginResponse>('/api/auth/login', {
    method: 'POST',
    body: data,
  })
}

export function getMe() {
  return apiFetch<MeResponse>('/api/me', { authenticated: true })
}

export function updateMe(data: UpdateMeRequest) {
  return apiFetch<MeResponse>('/api/me', {
    method: 'PATCH',
    body: data,
    authenticated: true,
  })
}

export function toggleRankingParticipation() {
  return apiFetch<MeResponse>('/api/me/ranking', {
    method: 'PATCH',
    authenticated: true,
  })
}

export function linkRiotAccount(data: LinkRiotAccountRequest) {
  return apiFetch<RiotAccountSummary>('/api/me/riot-account/link', {
    method: 'POST',
    body: data,
    authenticated: true,
  })
}

export function syncRiotAccount() {
  return apiFetch<RiotAccountSummary>('/api/me/riot-account/sync', {
    method: 'POST',
    authenticated: true,
  })
}

export function unlinkRiotAccount() {
  return apiFetch<void>('/api/me/riot-account/unlink', {
    method: 'DELETE',
    authenticated: true,
  })
}

export function getRanking(query: RankingQuery = {}) {
  return apiFetch<Page<RankingEntry>>('/api/ranking', { query })
}

export function getRankingStats() {
  return apiFetch<RankingStats>('/api/ranking/stats')
}

export function getPlayerProfile(playerId: number, authenticated: boolean) {
  return apiFetch<PublicPlayerResponse | AuthenticatedPlayerResponse>(
    `/api/players/${playerId}`,
    { authenticated },
  )
}

export function getPlayerMatches(
  playerId: number,
  page = 0,
  size = 20,
) {
  return apiFetch<Page<MatchHistoryEntry>>(`/api/players/${playerId}/matches`, {
    query: { page, size },
  })
}
