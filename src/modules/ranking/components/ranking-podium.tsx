import { Shield, Star, Swords } from 'lucide-react'

import { getRankEmblemGlowClass } from '#/core/configs/rank-emblems'
import { getAvatarGradient } from '#/core/lib/utils'
import { RankEmblem } from '#/shared/components/rank-emblem'
import { RiotProfileIcon } from '#/shared/components/riot-profile-icon'

import type { RankingPlayer } from '#/modules/ranking/types/ranking.types'

type RankingPodiumProps = {
  players: RankingPlayer[]
}

function PlayerAvatar({
  player,
  position,
}: {
  player: RankingPlayer
  position: number
}) {
  return (
    <RiotProfileIcon
      alt={`Ícone de perfil de ${player.nickname}`}
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-gradient-to-br font-display font-extrabold text-white ${getAvatarGradient(player.nickname)} ${position === 1 ? 'size-24 border-[3px] border-[#8a008e] text-2xl shadow-[0_0_30px_rgba(138,0,142,0.6),0_0_15px_rgba(109,238,224,0.6)] md:size-32' : 'size-20 border-2 border-[#50434e] text-lg shadow-[0_0_20px_rgba(80,67,78,0.5)] md:size-24'}`}
      fallback={player.nickname.slice(0, 1).toUpperCase()}
    />
  )
}

function PodiumPlayer({
  player,
  position,
}: {
  player: RankingPlayer
  position: number
}) {
  const isFirst = position === 1
  const tierLabel = `${player.tier} ${player.division}`.trim()
  const rankGlowClass = getRankEmblemGlowClass(tierLabel)

  return (
    <div
      className={`relative z-10 flex min-w-0 flex-col items-center ${isFirst ? 'w-full' : 'w-full translate-y-6 md:translate-y-8'} ${position === 3 ? 'translate-y-9 md:translate-y-12' : ''}`}
    >
      {isFirst ? (
        <div className="tier-halo absolute inset-0 -z-10 scale-150 rounded-full blur-2xl" />
      ) : null}
      <div
        className={`absolute font-display font-extrabold ${isFirst ? '-top-14 bg-gradient-to-r from-[#8a008e] to-[#6deee0] bg-clip-text text-[48px] text-transparent drop-shadow-[0_0_15px_rgba(138,0,142,0.8)] md:-top-16 md:text-[64px]' : '-top-10 text-4xl text-[#9d8c98] opacity-80 md:-top-12 md:text-5xl'} ${position === 3 ? 'opacity-60' : ''}`}
      >
        #{position}
      </div>
      <div className={`relative ${isFirst ? 'mb-5 mt-4' : 'mb-4'}`}>
        <PlayerAvatar player={player} position={position} />
        <div
          className={`absolute flex items-center justify-center rounded-full p-1.5 ${isFirst ? '-bottom-4 -right-4 border-2 border-[#8a008e] bg-[#640168] p-2 shadow-[0_0_12px_rgba(138,0,142,0.8)]' : '-bottom-3 -right-3 border border-[#50434e] bg-[#130c12]'}`}
        >
          {isFirst ? (
            <Star className="size-4 text-white md:size-5" />
          ) : position === 2 ? (
            <Swords className="size-3.5 text-[#6deee0]" />
          ) : (
            <Shield className="size-3.5 text-[#6deee0]" />
          )}
        </div>
      </div>
      <div className="relative w-full pb-24">
        <RankEmblem
          alt={`Emblema do elo ${tierLabel}`}
          className={`pointer-events-none absolute left-1/2 z-20 flex -translate-x-1/2 items-center justify-center overflow-hidden opacity-95 ${isFirst ? '-bottom-8 size-40' : '-bottom-2 size-32'} ${rankGlowClass}`}
          tier={tierLabel}
        />
        <div
          className={`relative z-10 w-full overflow-hidden rounded-lg border bg-[#2f282e] p-3 text-center md:p-4 ${isFirst ? 'border-[#8a008e]/50 shadow-[0_0_24px_rgba(93,0,96,0.55)]' : 'border-[#50434e]'}`}
        >
          {isFirst ? (
            <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#640168] via-[#8a008e] to-[#6deee0]" />
          ) : null}
          <div
            className={`truncate font-display font-bold ${isFirst ? 'text-xl text-[#ffaaf7] md:text-2xl' : 'text-sm text-white md:text-base'}`}
          >
            {player.nickname}
          </div>
          <div
            className={`mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${isFirst ? 'text-[#8a008e]' : 'text-[#ffaaf7]'}`}
          >
            {tierLabel}
          </div>
          <div className="mt-1 font-mono text-sm text-[#d4c1ce]">
            {player.leaguePoints} LP
          </div>
          <div
            className={`mt-3 rounded-sm py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${isFirst ? 'bg-[#8a008e]/10 text-[#8a008e]' : 'bg-[#3b3239] text-[#6deee0]'}`}
          >
            {Math.round(player.winRate * 100)}% WR
          </div>
          {isFirst ? (
            <div className="mt-2 text-xs text-[#d4c1ce]">
              {player.wins}W {player.losses}L
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export function RankingPodium({ players }: RankingPodiumProps) {
  const [second, first, third] = [players[1], players[0], players[2]]

  return (
    <section className="relative flex min-h-[350px] items-end justify-center gap-2 px-2 pb-12 pt-16 sm:gap-4 md:gap-8">
      <PodiumPlayer player={second} position={2} />
      <PodiumPlayer player={first} position={1} />
      <PodiumPlayer player={third} position={3} />
    </section>
  )
}
