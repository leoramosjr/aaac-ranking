import { useQuery } from '@tanstack/react-query'

import { getRanking, getRankingStats } from '#/core/api/endpoints'

import type { RankingQuery } from '#/core/api/types'

export function useRanking(query: RankingQuery = {}) {
  return useQuery({
    queryKey: ['ranking', query],
    queryFn: () => getRanking(query),
  })
}

export function useRankingStats() {
  return useQuery({
    queryKey: ['ranking-stats'],
    queryFn: getRankingStats,
  })
}
