import { ArrowRight, Crosshair } from 'lucide-react'

import { RiotChampionIcon } from '#/shared/components/riot-champion-icon'
import { Card } from '#/shared/components/ui/card'

import type { RecentMatch } from '#/modules/profile/types/profile.types'

type RecentMatchesProps = {
  isComplete?: boolean
  matches: RecentMatch[]
  isDemo?: boolean
}

function MatchAvatar({ match }: { match: RecentMatch }) {
  const initials = match.champion.slice(0, 2).toUpperCase()
  const avatarClass =
    match.outcome === 'victory'
      ? 'from-[#6deee0] via-[#640168] to-[#130c12]'
      : 'from-[#d4c1ce] via-[#3b3239] to-[#130c12]'

  return (
    <RiotChampionIcon
      alt={`Ícone do campeão ${match.champion}`}
      championName={match.champion}
      className={`flex size-10 shrink-0 items-center justify-center overflow-hidden rounded bg-gradient-to-br font-display text-xs font-extrabold text-white ${avatarClass} ${match.outcome === 'defeat' ? 'grayscale' : ''}`}
      fallback={initials}
    />
  )
}

function MatchRow({ match }: { match: RecentMatch }) {
  const isVictory = match.outcome === 'victory'

  return (
    <div className="group relative flex items-center gap-3 overflow-hidden p-4 transition-colors hover:bg-[#3b3239] sm:gap-4">
      <div
        className={`absolute bottom-0 left-0 top-0 w-1 ${isVictory ? 'bg-[#6deee0]' : 'bg-[#8a008e]'}`}
      />
      <MatchAvatar match={match} />
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center justify-between gap-3">
          <span
            className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${isVictory ? 'text-[#6deee0]' : 'text-[#8a008e]'}`}
          >
            {isVictory ? 'Victory' : 'Defeat'}
          </span>
          <span className="whitespace-nowrap text-xs text-[#d4c1ce]">
            {match.duration}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <div className="truncate font-display text-sm font-semibold text-white">
              {match.champion}
            </div>
            <span className="shrink-0 rounded border border-[#6deee0]/30 bg-[#6deee0]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#6deee0]">
              {match.lane ?? 'A definir'}
            </span>
          </div>
          <div className="flex shrink-0 gap-4 text-right">
            <div className="hidden flex-col sm:flex">
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
                CS
              </span>
              <span className="text-xs text-[#d4c1ce]">{match.cs}</span>
            </div>
            <div className="flex w-16 flex-col">
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
                KDA
              </span>
              <span className="text-xs text-white">
                <span className={isVictory ? 'text-[#6deee0]' : ''}>
                  {match.kills}
                </span>
                /
                <span className={!isVictory ? 'text-[#8a008e]' : ''}>
                  {match.deaths}
                </span>
                /{match.assists}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-1 text-xs text-[#d4c1ce] sm:hidden">
          {match.playedAt}
        </div>
      </div>
    </div>
  )
}

export function RecentMatches({
  isComplete = true,
  isDemo = false,
  matches,
}: RecentMatchesProps) {
  return (
    <Card className="flex flex-col overflow-hidden border-[#50434e] bg-[#2f282e] lg:col-span-8">
      <div className="flex items-center justify-between border-b border-[#50434e] p-4 sm:p-5">
        <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4c1ce]">
          Recent matches
        </h2>
        <button
          type="button"
          className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6deee0] transition-colors hover:text-[#ffaaf7] hover:underline"
        >
          Ver todas
          <ArrowRight className="size-3.5" />
        </button>
      </div>
      <div className="flex flex-col divide-y divide-[#50434e]">
        {matches.length > 0 ? (
          matches.map((match) => <MatchRow key={match.id} match={match} />)
        ) : !isComplete && !isDemo ? (
          <div className="px-4 py-8 text-center text-sm leading-6 text-[#d4c1ce] sm:px-5">
            O histórico completo não pôde ser consultado agora. Aguarde o limite
            da Riot API e tente novamente.
          </div>
        ) : (
          <div className="px-4 py-8 text-center text-sm text-[#d4c1ce] sm:px-5">
            Nenhuma partida ranqueada recente encontrada.
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 border-t border-[#50434e] px-4 py-3 text-xs text-[#d4c1ce] sm:px-5">
        <Crosshair className="size-3.5 text-[#6deee0]" />
        {isDemo
          ? 'Dados demonstrativos da temporada atual'
          : 'Ranked Solo/Duo · dados do Match-V5'}
      </div>
    </Card>
  )
}
