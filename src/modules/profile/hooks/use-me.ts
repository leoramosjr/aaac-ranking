import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import {
  getMe,
  linkRiotAccount,
  syncRiotAccount,
  toggleRankingParticipation,
  unlinkRiotAccount,
  updateMe,
} from '#/core/api/endpoints'
import { isAuthenticated } from '#/shared/services/auth-session'

const meQueryKey = ['me']

export function useMe() {
  return useQuery({
    queryKey: meQueryKey,
    queryFn: getMe,
    enabled: isAuthenticated(),
    retry: false,
  })
}

export function useUpdateMe() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateMe,
    onSuccess: (data) => queryClient.setQueryData(meQueryKey, data),
  })
}

export function useToggleRankingParticipation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: toggleRankingParticipation,
    onSuccess: (data) => queryClient.setQueryData(meQueryKey, data),
  })
}

export function useLinkRiotAccount() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: linkRiotAccount,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: meQueryKey }),
  })
}

export function useSyncRiotAccount() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: syncRiotAccount,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: meQueryKey }),
  })
}

export function useUnlinkRiotAccount() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: unlinkRiotAccount,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: meQueryKey }),
  })
}
