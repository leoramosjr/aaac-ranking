import {
  ChevronDown,
  Compass,
  Crosshair,
  Leaf,
  Shield,
  Sparkles,
} from 'lucide-react'

import { getRankEmblemGlowClass } from '#/core/configs/rank-emblems'
import { getAvatarGradient } from '#/core/lib/utils'
import { Badge } from '#/shared/components/ui/badge'
import { Card, CardContent } from '#/shared/components/ui/card'
import { RankEmblem } from '#/shared/components/rank-emblem'
import { RiotProfileIcon } from '#/shared/components/riot-profile-icon'

import type { RankingPlayer } from '#/modules/ranking/types/ranking.types'

type LeaderboardListProps = {
  players: RankingPlayer[]
  onLoadMore: () => void
  hasMore: boolean
}

const laneIcons = {
  TOP: Shield,
  JUNGLE: Leaf,
  MID: Compass,
  ADC: Crosshair,
  SUPPORT: Sparkles,
} as const

function PlayerAvatar({ player }: { player: RankingPlayer }) {
  return (
    <RiotProfileIcon
      alt={`Ícone de perfil de ${player.nickname}`}
      className={`flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#50434e] bg-gradient-to-br font-display text-sm font-extrabold text-white transition-colors group-hover:border-[#6deee0] ${getAvatarGradient(player.nickname)}`}
      fallback={player.nickname.slice(0, 1).toUpperCase()}
    />
  )
}

function LeaderboardRow({ player }: { player: RankingPlayer }) {
  const LaneIcon = player.lane
    ? laneIcons[player.lane as keyof typeof laneIcons]
    : null
  const tierLabel = `${player.tier} ${player.division}`.trim()
  const rankGlowClass = getRankEmblemGlowClass(tierLabel)

  return (
    <Card className="group hover-cyan-glow border-[#50434e] bg-[#2f282e] transition-all">
      <CardContent className="flex min-h-[88px] items-center gap-3 p-3 sm:gap-4 sm:p-3">
        <div className="w-7 shrink-0 text-center font-display text-xl font-extrabold text-[#d4c1ce] transition-colors group-hover:text-[#6deee0] sm:w-8">
          {player.rank}
        </div>
        <PlayerAvatar player={player} />
        <div className="min-w-0 flex-1">
          <div className="truncate font-display text-sm font-bold text-white transition-colors group-hover:text-white sm:text-base">
            {player.nickname}
          </div>
        </div>
        <div className="hidden min-w-40 items-center justify-end gap-2 text-right md:flex">
          <RankEmblem
            alt={`Emblema do elo ${tierLabel}`}
            className={`flex size-16 shrink-0 items-center justify-center overflow-hidden ${rankGlowClass}`}
            tier={tierLabel}
          />
          <div>
            <Badge variant="rank">{tierLabel}</Badge>
            <div className="mt-1 font-mono text-sm text-[#d4c1ce]">
              {player.leaguePoints} LP
            </div>
          </div>
        </div>
        {LaneIcon ? (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#50434e] bg-[#130c12] text-[#6deee0] md:size-auto md:border-0 md:bg-transparent">
            <LaneIcon className="size-4" />
            <span className="sr-only">{player.lane}</span>
          </div>
        ) : null}
        <div className="flex min-w-16 flex-col justify-center text-right sm:min-w-20">
          <div className="font-display text-lg font-extrabold text-[#6deee0]">
            {Math.round(player.winRate * 100)}%
          </div>
          <div className="hidden text-sm text-[#d4c1ce] md:block">
            {player.wins}W {player.losses}L
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function LeaderboardList({
  players,
  onLoadMore,
  hasMore,
}: LeaderboardListProps) {
  return (
    <section id="leaderboard-list" className="mt-8 flex flex-col gap-2">
      <div className="hidden grid-cols-[40px_1fr_120px_120px_100px] gap-4 border-b border-[#50434e] px-6 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#d4c1ce] md:grid">
        <div className="text-center">#</div>
        <div>Player</div>
        <div className="pr-4 text-right">Rank / LP</div>
        <div className="text-center">Lane</div>
        <div className="text-right">Win Rate</div>
      </div>
      {players.map((player) => (
        <LeaderboardRow key={player.nickname} player={player} />
      ))}
      {hasMore ? (
        <button
          type="button"
          onClick={onLoadMore}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-sm border border-[#50434e] bg-[#21191f] py-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4c1ce] transition-all hover:border-[#6deee0] hover:bg-[#6deee0]/5 hover:text-[#6deee0]"
        >
          Carregar mais
          <ChevronDown className="size-4" />
        </button>
      ) : null}
    </section>
  )
}
