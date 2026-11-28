import { CheckCircle2, RefreshCw, Route as RouteIcon, Swords, Trophy } from 'lucide-react'
import { useEffect, useState } from 'react'

import { ApiError } from '#/core/api/client'
import { getRankEmblemGlowClass } from '#/core/configs/rank-emblems'
import { useChampionCatalog } from '#/core/hooks/use-champion-catalog'
import { toLane } from '#/core/lib/lanes'
import { RecentMatches } from '#/modules/profile/components/recent-matches'
import { useMe, useSyncRiotAccount } from '#/modules/profile/hooks/use-me'
import {
  isAuthenticatedPlayerResponse,
  usePlayerMatches,
  usePlayerProfile,
} from '#/modules/profile/hooks/use-player-profile'
import { MobileNav } from '#/shared/components/navigation/mobile-nav'
import { SiteHeader } from '#/shared/components/layouts/site-header'
import { RankEmblem } from '#/shared/components/rank-emblem'
import { RiotProfileIcon } from '#/shared/components/riot-profile-icon'
import { Button } from '#/shared/components/ui/button'
import { Card, CardContent } from '#/shared/components/ui/card'
import { isAuthenticated } from '#/shared/services/auth-session'

import type { MatchHistoryEntry } from '#/core/api/types'
import type { RecentMatch } from '#/modules/profile/types/profile.types'

function formatMatchDuration(seconds: number) {
  const totalSeconds = Math.max(0, Math.round(seconds))
  const minutes = Math.floor(totalSeconds / 60)
  const remainder = totalSeconds % 60

  return `${minutes}:${remainder.toString().padStart(2, '0')}`
}

function formatPlayedAt(gameStart: string) {
  const timestamp = new Date(gameStart).getTime()
  if (!Number.isFinite(timestamp)) return 'data indisponível'

  const elapsedMinutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60_000))

  if (elapsedMinutes < 1) return 'agora'
  if (elapsedMinutes < 60) return `há ${elapsedMinutes} min`

  const elapsedHours = Math.floor(elapsedMinutes / 60)
  if (elapsedHours < 24) return `há ${elapsedHours} h`

  const elapsedDays = Math.floor(elapsedHours / 24)
  return elapsedDays === 1 ? 'ontem' : `há ${elapsedDays} dias`
}

function toRecentMatch(
  entry: MatchHistoryEntry,
  championName: string | null,
): RecentMatch {
  return {
    id: entry.matchId,
    outcome: entry.win ? 'victory' : 'defeat',
    champion: championName ?? `Campeão ${entry.championId}`,
    duration: formatMatchDuration(entry.gameDuration),
    cs: entry.cs,
    kills: entry.kills,
    deaths: entry.deaths,
    assists: entry.assists,
    lane: toLane(entry.lane),
    playedAt: formatPlayedAt(entry.gameStart),
  }
}

function formatCooldown(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60

  return `${minutes.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`
}

function ProfileMetric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-2 rounded border border-[#50434e] bg-[#3b3239]/50 px-3 py-1.5">
      <span className="size-4 text-[#6deee0] [&>svg]:size-4">{icon}</span>
      <div className="flex flex-col">
        <span className="font-mono text-[9px] font-bold uppercase leading-tight tracking-[0.12em] text-[#d4c1ce]">
          {label}
        </span>
        <span className="font-display text-lg font-extrabold leading-none text-white">
          {value}
        </span>
      </div>
    </div>
  )
}

function ProfileIdentity({
  riotId,
  name,
  course,
  position,
  lane,
  cooldown,
  isUpdating,
  onUpdate,
  showUpdateButton,
  updateError,
}: {
  riotId: string
  name: string | null
  course: string | null
  position: number | null
  lane: string | null
  cooldown: number
  isUpdating: boolean
  onUpdate: () => void
  showUpdateButton: boolean
  updateError: string
}) {
  return (
    <Card className="relative overflow-hidden border-[#50434e] bg-[#2f282e] md:col-span-8">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#640168] to-[#1c1c1c] opacity-90" />
      <CardContent className="relative z-10 flex flex-col items-center gap-4 p-5 md:flex-row md:items-start md:p-6 h-fit">
        <div className="relative shrink-0">
          <RiotProfileIcon
            alt={`Ícone de perfil de ${riotId}`}
            className="size-24 overflow-hidden rounded-full border-2 border-[#6deee0] bg-linear-to-br from-[#6deee0] via-[#640168] to-[#130c12] font-display text-2xl font-extrabold text-white shadow-[0_0_20px_rgba(109,238,224,0.48)] md:size-32"
            fallback={riotId.slice(0, 1).toUpperCase()}
          />
          <div className="absolute bottom-1 right-1 size-4 animate-pulse rounded-full border-2 border-[#2f282e] bg-[#6deee0]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-center text-center md:items-start md:text-left">
          <div className="mb-2 flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold tracking-tight text-white md:text-[32px] md:leading-10">
              {riotId}
            </h1>
            <CheckCircle2 className="size-4 text-[#6deee0]" />
          </div>
          <div className="mb-3 flex flex-col items-center gap-2 text-sm text-[#d4c1ce] md:flex-row">
            {name ? <span>{name}</span> : null}
            {name && course ? (
              <span className="hidden text-[#50434e] md:inline">•</span>
            ) : null}
            {course ? (
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#c9cb86]">
                {course}
              </span>
            ) : null}
          </div>
          <div className="mt-1 flex w-full flex-wrap justify-center gap-2 md:justify-start">
            <ProfileMetric
              icon={<Trophy />}
              label="Global rank"
              value={position ? `#${position}` : '—'}
            />
            <ProfileMetric
              icon={<RouteIcon />}
              label="Main role"
              value={lane ?? 'A definir'}
            />
          </div>
        </div>
        {showUpdateButton ? (
          <div className="mt-2 flex w-full flex-col items-center gap-2 md:mt-0 md:w-auto md:items-end">
            <Button
              className="w-full bg-[#8a008e] hover:bg-[#640168] md:w-auto"
              disabled={isUpdating || cooldown > 0}
              onClick={onUpdate}
              size="sm"
            >
              <RefreshCw
                className={isUpdating ? 'size-3.5 animate-spin' : 'size-3.5'}
              />
              {isUpdating
                ? 'Atualizando...'
                : cooldown > 0
                  ? `Disponível em ${formatCooldown(cooldown)}`
                  : 'Atualizar dados'}
            </Button>
            {updateError ? (
              <span className="max-w-56 text-center text-[10px] leading-4 text-[#ff9baf] md:text-right">
                {updateError}
              </span>
            ) : null}
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}

function RankCard({ tier, division, leaguePoints }: { tier: string; division: string | null; leaguePoints: number }) {
  const rankGlowClass = getRankEmblemGlowClass(tier)
  const label = division ? `${tier} ${division}` : tier

  return (
    <Card className="relative flex flex-col items-center justify-center overflow-visible border-[#50434e] bg-[#2f282e] p-2 shadow-[0_0_28px_rgba(93,0,96,0.45)] md:col-span-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(93,0,96,0.35),_transparent_65%)]" />
      <RankEmblem
        alt={`Emblema do elo ${label}`}
        className={`relative z-10 mb-3 flex size-24 -translate-y-1 scale-[1.35] items-center justify-center overflow-hidden ${rankGlowClass}`}
        tier={label}
      />
      <div className="relative z-10 text-center">
        <div className="font-display text-lg font-bold leading-6 tracking-wide text-[#ffaaf7]">
          {label}
        </div>
        <div className="font-display text-xl font-extrabold leading-7 text-[#6deee0]">
          {leaguePoints} LP
        </div>
      </div>
    </Card>
  )
}

function SeasonStats({
  winRate,
  wins,
  losses,
  lane,
}: {
  winRate: number
  wins: number
  losses: number
  lane: string | null
}) {
  return (
    <Card className="border-[#50434e] bg-[#2f282e] p-5">
      <h2 className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4c1ce]">
        Season stats
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
            Win rate
          </span>
          <span className="font-display text-2xl font-extrabold text-[#6deee0]">
            {Math.round(winRate * 100)}%
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
            W / L
          </span>
          <span className="mt-1 font-display text-lg font-extrabold text-white">
            {wins}
            <span className="text-[#50434e]"> / </span>
            {losses}
          </span>
        </div>
        <div className="col-span-2 mt-1">
          <span className="mb-1 block font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
            Main role
          </span>
          <div className="flex w-max items-center gap-2 rounded border border-[#50434e] bg-[#3b3239] p-2">
            <Swords className="size-5 text-[#6deee0]" />
            <span className="font-display text-sm font-bold text-white">
              {lane ?? 'A definir'}
            </span>
          </div>
        </div>
      </div>
    </Card>
  )
}

function MostPlayed({ championName }: { championName: string | null }) {
  return (
    <Card className="relative flex min-h-40 flex-col justify-end overflow-hidden border-[#6deee0] bg-[#2f282e] p-5 shadow-[0_0_15px_rgba(109,238,224,0.28)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,_rgba(109,238,224,0.35),_transparent_35%),linear-gradient(135deg,_rgba(100,1,104,0.75),_rgba(24,17,23,0.2))]" />
      <div className="pointer-events-none absolute right-8 top-5 font-display text-7xl font-extrabold text-[#6deee0]/10">
        {championName?.charAt(0).toUpperCase() ?? '?'}
      </div>
      <div className="relative z-10 flex items-end justify-between gap-3">
        <div>
          <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffaaf7]">
            Most played
          </span>
          <h3 className="font-display text-xl font-bold text-white">
            {championName ?? 'Sem dados'}
          </h3>
        </div>
      </div>
    </Card>
  )
}

function ProfileLoadingState() {
  return (
    <section
      aria-label="Carregando perfil"
      className="grid grid-cols-1 gap-3 md:grid-cols-12"
    >
      <Card className="shimmer h-52 border-[#50434e] bg-[#2f282e] md:col-span-8" />
      <Card className="shimmer h-52 border-[#50434e] bg-[#2f282e] md:col-span-4" />
      <Card className="shimmer h-56 border-[#50434e] bg-[#2f282e] lg:col-span-4" />
      <Card className="shimmer h-56 border-[#50434e] bg-[#2f282e] lg:col-span-8" />
    </section>
  )
}

function ProfileErrorState({
  message,
  onRetry,
}: {
  message: string
  onRetry: () => void
}) {
  return (
    <Card className="border-[#ff9baf]/40 bg-[#2f282e] p-6 text-center">
      <div className="mx-auto flex max-w-lg flex-col items-center gap-3">
        <RefreshCw className="size-8 text-[#ff9baf]" />
        <h1 className="font-display text-xl font-bold text-white">
          Não foi possível carregar este perfil
        </h1>
        <p className="text-sm leading-6 text-[#d4c1ce]">{message}</p>
        <Button onClick={onRetry} variant="outline">
          <RefreshCw className="size-4" />
          Tentar novamente
        </Button>
      </div>
    </Card>
  )
}

export function ProfileScreen({ playerId }: { playerId: number }) {
  const profileQuery = usePlayerProfile(playerId)
  const matchesQuery = usePlayerMatches(playerId)
  const meQuery = useMe()
  const { data: championCatalog } = useChampionCatalog()
  const syncMutation = useSyncRiotAccount()
  const [cooldown, setCooldown] = useState(0)
  const [updateError, setUpdateError] = useState('')

  const isOwner = isAuthenticated() && meQuery.data?.id === playerId

  useEffect(() => {
    if (cooldown === 0) return
    const timer = window.setInterval(() => {
      setCooldown((current) => Math.max(0, current - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [cooldown])

  async function handleUpdate() {
    if (syncMutation.isPending || cooldown > 0) return

    setUpdateError('')
    try {
      await syncMutation.mutateAsync()
      await profileQuery.refetch()
      await matchesQuery.refetch()
      setCooldown(120)
    } catch (error) {
      setUpdateError(
        error instanceof ApiError
          ? error.message
          : 'Não foi possível sincronizar agora. Tente novamente.',
      )
    }
  }

  const nameFor = (championId: number | null) =>
    championId && championCatalog ? (championCatalog[championId] ?? null) : null

  if (profileQuery.isPending) {
    return (
      <div className="min-h-screen bg-[#181117] text-[#eddfe7]">
        <SiteHeader activePage="profile" />
        <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-4 px-4 pb-24 pt-4 sm:px-8 md:pb-8 md:pt-6 lg:px-12">
          <ProfileLoadingState />
        </main>
        <MobileNav activePage="profile" />
      </div>
    )
  }

  const profile = profileQuery.data
  const authenticatedProfile =
    profile && isAuthenticatedPlayerResponse(profile) ? profile : null
  const publicProfile = profile
    ? isAuthenticatedPlayerResponse(profile)
      ? profile.profile
      : profile
    : null

  if (!publicProfile) {
    return (
      <div className="min-h-screen bg-[#181117] text-[#eddfe7]">
        <SiteHeader activePage="profile" />
        <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-4 px-4 pb-24 pt-4 sm:px-8 md:pb-8 md:pt-6 lg:px-12">
          <ProfileErrorState
            message={
              profileQuery.error instanceof ApiError
                ? profileQuery.error.message
                : 'Este jogador não foi encontrado.'
            }
            onRetry={() => void profileQuery.refetch()}
          />
        </main>
        <MobileNav activePage="profile" />
      </div>
    )
  }

  const mainLane = toLane(publicProfile.lane)
  const riotId = authenticatedProfile
    ? `${publicProfile.nickname}#${authenticatedProfile.tagLine}`
    : publicProfile.nickname
  const recentMatches = (matchesQuery.data?.content ?? []).map((entry) =>
    toRecentMatch(entry, nameFor(entry.championId)),
  )

  return (
    <div className="min-h-screen bg-[#181117] text-[#eddfe7] selection:bg-[#6deee0] selection:text-[#181117]">
      <div className="tech-grid fixed inset-0" />
      <SiteHeader activePage="profile" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-4 px-4 pb-24 pt-4 sm:px-8 md:pb-8 md:pt-6 lg:px-12">
        <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#9d8c98]">
          <span>Perfil</span>
          <span className="text-[#50434e]">/</span>
          <span className="text-[#6deee0]">{riotId}</span>
        </div>
        <section className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <ProfileIdentity
            cooldown={cooldown}
            course={authenticatedProfile?.courseName ?? null}
            isUpdating={syncMutation.isPending}
            lane={mainLane}
            name={authenticatedProfile?.fullName ?? null}
            onUpdate={() => void handleUpdate()}
            position={publicProfile.position}
            riotId={riotId}
            showUpdateButton={isOwner}
            updateError={updateError}
          />
          {publicProfile.ranked && publicProfile.tier ? (
            <RankCard
              division={publicProfile.division}
              leaguePoints={publicProfile.leaguePoints ?? 0}
              tier={publicProfile.tier}
            />
          ) : (
            <Card className="flex items-center justify-center border-[#50434e] bg-[#2f282e] p-6 text-center font-display text-lg font-bold text-[#d4c1ce] md:col-span-4">
              Unranked
            </Card>
          )}
        </section>
        <section className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <SeasonStats
              lane={mainLane}
              losses={publicProfile.losses ?? 0}
              winRate={publicProfile.winRate ?? 0}
              wins={publicProfile.wins ?? 0}
            />
            <MostPlayed championName={nameFor(publicProfile.mostPlayedChampionId)} />
          </div>
          <RecentMatches isComplete matches={recentMatches} />
        </section>
      </main>
      <MobileNav activePage="profile" />
    </div>
  )
}
