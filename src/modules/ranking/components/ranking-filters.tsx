import { Check, ChevronDown, Search } from 'lucide-react'
import { useState } from 'react'

import {
  rankingCourses,
  rankingElos,
  rankingLanes,
} from '#/modules/ranking/constants/ranking.constants'
import { Input } from '#/shared/components/ui/input'

import type { RankingTab } from '#/modules/ranking/types/ranking.types'

export type RankingFilterKey = 'course' | 'lane' | 'elo'

export type RankingFiltersState = {
  course: string
  lane: string
  elo: string
}

type RankingFiltersProps = {
  activeTab: RankingTab
  filters: RankingFiltersState
  search: string
  onSearchChange: (value: string) => void
  onTabChange: (tab: RankingTab) => void
  onFilterChange: (key: RankingFilterKey, value: string) => void
}

const tabs: RankingTab[] = ['Geral', 'Por Lane', 'Por Curso']

const filterOptions: Record<RankingFilterKey, string[]> = {
  course: rankingCourses,
  lane: rankingLanes,
  elo: rankingElos,
}

const filterLabels: Record<RankingFilterKey, string> = {
  course: 'Curso',
  lane: 'Lane',
  elo: 'Elo',
}

export function RankingFilters({
  activeTab,
  filters,
  search,
  onSearchChange,
  onTabChange,
  onFilterChange,
}: RankingFiltersProps) {
  const [openFilter, setOpenFilter] = useState<RankingFilterKey | null>(null)

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex w-fit gap-1 rounded-sm border border-[#50434e] bg-[#2f282e] p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={activeTab === tab}
            onClick={() => onTabChange(tab)}
            className={
              activeTab === tab
                ? 'rounded-sm border border-[#8a008e] bg-[#640168] px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_10px_rgba(138,0,142,0.4)]'
                : 'rounded-sm px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#d4c1ce] transition-colors hover:bg-[#3b3239] hover:text-[#ffaaf7]'
            }
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex w-full gap-2 overflow-visible pb-1 md:w-auto md:pb-0">
        <div className="relative flex min-w-0 flex-1 md:hidden">
          <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 text-[#d4c1ce]" />
          <Input
            aria-label="Buscar jogador"
            className="pl-8"
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Buscar jogador"
            value={search}
          />
        </div>
        {(['course', 'lane', 'elo'] as RankingFilterKey[]).map((key) => (
          <div key={key} className="relative">
            <button
              type="button"
              aria-expanded={openFilter === key}
              onClick={() => setOpenFilter(openFilter === key ? null : key)}
              className="flex min-h-9 items-center gap-1 whitespace-nowrap rounded-sm border border-[#50434e] bg-[#2f282e] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#eddfe7] transition-colors hover:border-[#6deee0]"
            >
              {filterLabels[key]}
              <ChevronDown className="size-3.5" />
            </button>
            {openFilter === key ? (
              <div className="absolute right-0 top-11 z-40 min-w-48 rounded-sm border border-[#50434e] bg-[#21191f] p-1 shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
                {filterOptions[key].map((option) => {
                  const selected = filters[key] === option

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        onFilterChange(key, option)
                        setOpenFilter(null)
                      }}
                      className="flex w-full items-center justify-between gap-4 rounded-sm px-3 py-2 text-left text-sm text-[#d4c1ce] transition-colors hover:bg-[#3b3239] hover:text-[#6deee0]"
                    >
                      {option}
                      {selected ? (
                        <Check className="size-4 text-[#6deee0]" />
                      ) : null}
                    </button>
                  )
                })}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}
