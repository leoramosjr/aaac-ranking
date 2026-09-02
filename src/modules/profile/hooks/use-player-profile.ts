import { useQuery } from '@tanstack/react-query'

import { getPlayerMatches, getPlayerProfile } from '#/core/api/endpoints'
import { isAuthenticated } from '#/shared/services/auth-session'

import type { AuthenticatedPlayerResponse, PublicPlayerResponse } from '#/core/api/types'

export function isAuthenticatedPlayerResponse(
  profile: PublicPlayerResponse | AuthenticatedPlayerResponse,
): profile is AuthenticatedPlayerResponse {
  return 'profile' in profile
}

export function usePlayerProfile(playerId: number) {
  return useQuery({
    queryKey: ['player', playerId, isAuthenticated()],
    queryFn: () => getPlayerProfile(playerId, isAuthenticated()),
    enabled: Number.isFinite(playerId),
    retry: false,
  })
}

export function usePlayerMatches(playerId: number, page = 0, size = 20) {
  return useQuery({
    queryKey: ['player-matches', playerId, page, size],
    queryFn: () => getPlayerMatches(playerId, page, size),
    enabled: Number.isFinite(playerId),
  })
}
