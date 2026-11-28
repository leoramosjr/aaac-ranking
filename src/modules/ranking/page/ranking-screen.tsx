import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'

import { toApiRole, toLane } from '#/core/lib/lanes'
import { LeaderboardList } from '#/modules/ranking/components/leaderboard-list'
import { RankingFilters } from '#/modules/ranking/components/ranking-filters'
import { RankingPodium } from '#/modules/ranking/components/ranking-podium'
import { useRanking } from '#/modules/ranking/hooks/use-ranking'
import { MobileNav } from '#/shared/components/navigation/mobile-nav'
import { SiteHeader } from '#/shared/components/layouts/site-header'

import type {
  RankingFilterKey,
  RankingFiltersState,
} from '#/modules/ranking/components/ranking-filters'
import type { RankingEntry } from '#/core/api/types'
import type { RankingPlayer } from '#/modules/ranking/types/ranking.types'

const pageSize = 20

function toRankingPlayer(entry: RankingEntry): RankingPlayer {
  return {
    rank: entry.position,
    nickname: entry.nickname,
    tier: entry.tier,
    division: entry.division,
    leaguePoints: entry.leaguePoints,
    lane: toLane(entry.lane),
    winRate: entry.winRate,
    wins: entry.wins,
    losses: entry.losses,
  }
}

export function RankingScreen() {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<RankingFiltersState>({
    lane: 'Todas',
    tier: 'Todos',
  })
  const [page, setPage] = useState(0)
  const [players, setPlayers] = useState<RankingPlayer[]>([])

  const rankingQuery = useRanking({
    page,
    size: pageSize,
    search: search.trim() || undefined,
    role: toApiRole(filters.lane),
    tier: filters.tier !== 'Todos' ? filters.tier : undefined,
  })

  useEffect(() => {
    setPage(0)
  }, [search, filters.lane, filters.tier])

  useEffect(() => {
    if (!rankingQuery.data) return

    setPlayers((current) =>
      page === 0
        ? rankingQuery.data.content.map(toRankingPlayer)
        : [...current, ...rankingQuery.data.content.map(toRankingPlayer)],
    )
  }, [rankingQuery.data, page])

  function handleFilterChange(key: RankingFilterKey, value: string) {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  const podiumPlayers = players.slice(0, 3)
  const listStart = podiumPlayers.length >= 3 ? 3 : 0
  const visiblePlayers = players.slice(listStart)
  const hasMore = rankingQuery.data
    ? page + 1 < rankingQuery.data.totalPages
    : false

  return (
    <div className="min-h-screen bg-[#181117] text-[#eddfe7] selection:bg-[#6deee0] selection:text-[#181117]">
      <div className="tech-grid fixed inset-0" />
      <SiteHeader activePage="ranking" onSearchChange={setSearch} searchValue={search} />
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 pb-24 pt-4 sm:px-8 md:pb-8 md:pt-6 lg:px-12">
        <header className="mb-1 flex flex-col gap-2">
          <h1
            className="glitch-text font-display text-2xl font-bold tracking-tight text-[#ffaaf7] md:text-[32px] md:leading-10"
            data-text="LEADERBOARD"
          >
            LEADERBOARD
          </h1>
          <p className="max-w-2xl text-sm text-[#d4c1ce]">
            Os melhores jogadores da PUCRS nesta temporada.
          </p>
          <RankingFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onSearchChange={setSearch}
            search={search}
          />
        </header>

        {podiumPlayers.length >= 3 ? (
          <RankingPodium players={podiumPlayers} />
        ) : null}

        {visiblePlayers.length > 0 ? (
          <LeaderboardList
            hasMore={hasMore}
            onLoadMore={() => setPage((current) => current + 1)}
            players={visiblePlayers}
          />
        ) : !rankingQuery.isPending ? (
          <section className="rounded-sm border border-[#50434e] bg-[#21191f] px-6 py-14 text-center">
            <Search className="mx-auto size-8 text-[#6deee0]" />
            <h2 className="mt-4 font-display text-xl font-bold text-white">
              Nenhum jogador encontrado
            </h2>
            <p className="mt-2 text-sm text-[#d4c1ce]">
              Tente alterar a busca ou os filtros selecionados.
            </p>
          </section>
        ) : null}
      </main>
      <MobileNav activePage="ranking" />
    </div>
  )
}
