import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'

import { LeaderboardList } from '#/modules/ranking/components/leaderboard-list'
import { RankingFilters } from '#/modules/ranking/components/ranking-filters'
import { RankingPodium } from '#/modules/ranking/components/ranking-podium'
import { rankingPlayers } from '#/modules/ranking/mocks/ranking.mock'
import { MobileNav } from '#/shared/components/navigation/mobile-nav'
import { SiteHeader } from '#/shared/components/layouts/site-header'

import type {
  RankingFilterKey,
  RankingFiltersState,
} from '#/modules/ranking/components/ranking-filters'
import type { RankingTab } from '#/modules/ranking/types/ranking.types'

const tierValue: Record<string, number> = {
  Challenger: 5,
  Grandmaster: 4,
  Master: 3,
  Diamond: 2,
  Emerald: 1,
}

function matchesElo(playerTier: string, selectedElo: string) {
  if (selectedElo === 'Todos') return true
  const tier = Object.keys(tierValue).find((value) =>
    playerTier.startsWith(value),
  )
  const playerTierValue = tier ? tierValue[tier] : 0

  if (selectedElo === 'Master+') return playerTierValue >= 3
  if (selectedElo === 'Diamond+') return playerTierValue >= 2
  return playerTierValue >= 1
}

const rankingViewCopy: Record<
  RankingTab,
  { title: string; description: string }
> = {
  Geral: {
    title: 'LEADERBOARD',
    description: 'Os melhores jogadores da PUCRS nesta temporada.',
  },
  'Por Lane': {
    title: 'RANKING POR LANE',
    description: 'Compare a elite de cada posição no Rift.',
  },
  'Por Curso': {
    title: 'RANKING POR CURSO',
    description: 'Descubra qual curso está dominando a universidade.',
  },
}

export function RankingScreen() {
  const [activeTab, setActiveTab] = useState<RankingTab>('Geral')
  const [search, setSearch] = useState('')
  const [visibleCount, setVisibleCount] = useState(6)
  const [filters, setFilters] = useState<RankingFiltersState>({
    course: 'Todos',
    lane: 'Todas',
    elo: 'Todos',
  })

  const filteredPlayers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return rankingPlayers.filter((player) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        player.handle.toLowerCase().includes(normalizedSearch) ||
        player.course.toLowerCase().includes(normalizedSearch)
      const matchesCourse =
        filters.course === 'Todos' || player.course === filters.course
      const matchesLane =
        filters.lane === 'Todas' || player.lane === filters.lane

      return (
        matchesSearch &&
        matchesCourse &&
        matchesLane &&
        matchesElo(player.tier, filters.elo)
      )
    })
  }, [filters, search])

  const hasActiveFilters =
    search.trim().length > 0 ||
    filters.course !== 'Todos' ||
    filters.lane !== 'Todas' ||
    filters.elo !== 'Todos'
  const hasActiveContext = activeTab !== 'Geral' || hasActiveFilters
  const podiumPlayers = hasActiveContext
    ? filteredPlayers.slice(0, 3)
    : rankingPlayers.slice(0, 3)
  const listStart = podiumPlayers.length >= 3 ? 3 : 0
  const visiblePlayers = filteredPlayers.slice(
    listStart,
    visibleCount + listStart,
  )

  function handleTabChange(tab: RankingTab) {
    setActiveTab(tab)
    setVisibleCount(6)
  }

  function handleFilterChange(key: RankingFilterKey, value: string) {
    setFilters((current) => ({ ...current, [key]: value }))
    setVisibleCount(6)
  }

  return (
    <div className="min-h-screen bg-[#181117] text-[#eddfe7] selection:bg-[#6deee0] selection:text-[#181117]">
      <div className="tech-grid fixed inset-0" />
      <SiteHeader
        activePage="ranking"
        onSearchChange={setSearch}
        searchValue={search}
      />
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 pb-24 pt-4 sm:px-8 md:pb-8 md:pt-6 lg:px-12">
        <header className="mb-1 flex flex-col gap-2">
          <h1
            className="glitch-text font-display text-2xl font-bold tracking-tight text-[#ffaaf7] md:text-[32px] md:leading-10"
            data-text={rankingViewCopy[activeTab].title}
          >
            {rankingViewCopy[activeTab].title}
          </h1>
          <p className="max-w-2xl text-sm text-[#d4c1ce]">
            {rankingViewCopy[activeTab].description}
          </p>
          <RankingFilters
            activeTab={activeTab}
            filters={filters}
            onFilterChange={handleFilterChange}
            onSearchChange={setSearch}
            onTabChange={handleTabChange}
            search={search}
          />
        </header>

        {podiumPlayers.length >= 3 ? (
          <RankingPodium players={podiumPlayers} />
        ) : null}

        {visiblePlayers.length > 0 ? (
          <LeaderboardList
            hasMore={visibleCount + listStart < filteredPlayers.length}
            onLoadMore={() => setVisibleCount((count) => count + 4)}
            players={visiblePlayers}
          />
        ) : (
          <section className="rounded-sm border border-[#50434e] bg-[#21191f] px-6 py-14 text-center">
            <Search className="mx-auto size-8 text-[#6deee0]" />
            <h2 className="mt-4 font-display text-xl font-bold text-white">
              Nenhum jogador encontrado
            </h2>
            <p className="mt-2 text-sm text-[#d4c1ce]">
              Tente alterar a busca ou os filtros selecionados.
            </p>
          </section>
        )}
      </main>
      <MobileNav activePage="ranking" />
    </div>
  )
}
