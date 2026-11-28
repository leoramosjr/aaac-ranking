import { ArrowRight, Crown } from 'lucide-react'

import { getAvatarGradient } from '#/core/lib/utils'
import { useRanking } from '#/modules/ranking/hooks/use-ranking'
import { SectionHeading } from '#/shared/components/section-heading'
import { Badge } from '#/shared/components/ui/badge'
import { Card, CardContent } from '#/shared/components/ui/card'

import type { RankingEntry } from '#/core/api/types'

function PlayerAvatar({ player }: { player: RankingEntry }) {
  return (
    <div
      className={`flex size-12 shrink-0 items-center justify-center rounded-full border border-[#d4c1ce]/40 bg-gradient-to-br font-display text-sm font-extrabold text-white shadow-[0_0_16px_rgba(109,238,224,0.18)] ${getAvatarGradient(player.nickname)} ${player.position === 1 ? 'size-16 border-2 border-[#6deee0] shadow-[0_0_20px_rgba(109,238,224,0.55)]' : ''}`}
    >
      {player.nickname.slice(0, 2).toUpperCase()}
    </div>
  )
}

function PlayerRow({ player }: { player: RankingEntry }) {
  const isFirst = player.position === 1
  const tierLabel = `${player.tier} ${player.division}`.trim()

  return (
    <Card
      className={
        isFirst
          ? 'halo-challenger relative z-20 overflow-hidden border-2 border-[#6deee0] bg-[#2f282e]/80'
          : 'relative z-10 overflow-hidden border-[#50434e]/70 bg-[#2f282e] transition-all hover:border-[#ffaaf7]/50'
      }
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#6deee0]/10 via-transparent to-transparent opacity-60" />
      <CardContent className="relative z-10 flex items-center justify-between gap-3 p-3 sm:p-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div
            className={`w-6 shrink-0 text-center font-display text-xl font-extrabold italic ${isFirst ? 'text-[#6deee0] drop-shadow-[0_0_8px_rgba(109,238,224,0.8)]' : 'text-[#d4c1ce]'}`}
          >
            {player.position}
          </div>
          <PlayerAvatar player={player} />
          <div className="min-w-0">
            <div className="truncate font-display text-base font-bold uppercase text-white sm:text-lg">
              {player.nickname}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <Badge variant={isFirst ? 'default' : 'rank'}>{tierLabel}</Badge>
          <span className="font-mono text-sm font-bold text-white">
            {player.leaguePoints} LP
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export function TopPlayersPreview() {
  const rankingQuery = useRanking({ page: 0, size: 3 })
  const topPlayers = rankingQuery.data?.content ?? []

  return (
    <section
      id="top-players"
      className="mx-auto w-full max-w-7xl border-t-2 border-[#6deee0]/20 px-4 py-16 sm:px-8 md:py-20 lg:px-12"
    >
      <SectionHeading
        eyebrow="Leaderboard ao vivo"
        title="Top 3 players"
        description="A elite atual da universidade."
        action={
          <a
            href="/ranking"
            className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6deee0] transition-colors hover:text-[#ffaaf7]"
          >
            Ver ranking completo
            <ArrowRight className="size-4" />
          </a>
        }
      />
      {topPlayers.length > 0 ? (
        <div className="mt-10 flex flex-col gap-2">
          {topPlayers.map((player) => (
            <PlayerRow key={player.nickname} player={player} />
          ))}
        </div>
      ) : !rankingQuery.isPending ? (
        <p className="mt-10 text-sm text-[#d4c1ce]">
          Ainda não há jogadores ranqueados na comunidade.
        </p>
      ) : null}
      <div className="mt-6 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4c1ce]">
        <Crown className="size-4 text-[#6deee0]" />
        Dados da temporada atual
      </div>
    </section>
  )
}
