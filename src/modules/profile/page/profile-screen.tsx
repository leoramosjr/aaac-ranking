import { useQuery } from '@tanstack/react-query'
import {
  CheckCircle2,
  RefreshCw,
  Route as RouteIcon,
  Swords,
  Trophy,
} from 'lucide-react'
import { useEffect, useState } from 'react'

import { getRankEmblemGlowClass } from '#/core/configs/rank-emblems'
import { RecentMatches } from '#/modules/profile/components/recent-matches'
import { profileData } from '#/modules/profile/mocks/profile.mock'
import { mockRiotAccount } from '#/modules/riot/mocks/riot.mock'
import { lookupRiotAccount } from '#/modules/riot/services/riot-api'
import { MobileNav } from '#/shared/components/navigation/mobile-nav'
import { SiteHeader } from '#/shared/components/layouts/site-header'
import { RankEmblem } from '#/shared/components/rank-emblem'
import { RiotProfileIcon } from '#/shared/components/riot-profile-icon'
import { Button } from '#/shared/components/ui/button'
import { Card, CardContent } from '#/shared/components/ui/card'
import {
  readAuthSession,
  saveAuthSession,
} from '#/shared/services/auth-session'

import type { AuthSession } from '#/shared/services/auth-session'
import type {
  RiotLookupAccount,
  RiotLookupResult,
} from '#/modules/riot/types/riot.types'

type ProfileViewModel = Omit<
  typeof profileData,
  'globalRank' | 'laneRank' | 'lane' | 'mostPlayed' | 'recentMatches'
> & {
  globalRank: number | null
  laneRank: number | null
  lane: string | null
  matchHistoryComplete: boolean
  mostPlayed: RiotLookupAccount['mostPlayed']
  recentMatches: RiotLookupAccount['recentMatches']
  platform: 'BR'
  profileIconId: number
  summonerLevel: number
}

function getConnectedProfile(
  account: RiotLookupAccount,
  session: AuthSession | null,
): ProfileViewModel {
  const rankedSolo = account.rankedSolo
  const totalMatches = rankedSolo ? rankedSolo.wins + rankedSolo.losses : 0
  const sessionMatchesAccount =
    session?.riotAccount.gameName.toLowerCase() ===
      account.gameName.toLowerCase() &&
    session.riotAccount.tagLine.toLowerCase() === account.tagLine.toLowerCase()

  return {
    ...profileData,
    riotId: `${account.gameName}#${account.tagLine}`,
    name: sessionMatchesAccount
      ? session.fullName
      : account.gameName === mockRiotAccount.gameName
        ? profileData.name
        : account.gameName,
    course: sessionMatchesAccount
      ? session.course
      : account.gameName === mockRiotAccount.gameName
        ? profileData.course
        : 'Curso não informado',
    globalRank: null,
    laneRank: null,
    lane: account.mainLane,
    matchHistoryComplete: account.matchHistoryComplete,
    mostPlayed: account.mostPlayed,
    recentMatches: account.recentMatches,
    tier: rankedSolo ? `${rankedSolo.tier} ${rankedSolo.division}` : 'Unranked',
    lp: rankedSolo?.leaguePoints ?? 0,
    winRate:
      totalMatches > 0
        ? Math.round((rankedSolo!.wins / totalMatches) * 100)
        : 0,
    wins: rankedSolo?.wins ?? 0,
    losses: rankedSolo?.losses ?? 0,
    platform: account.platform,
    profileIconId: account.profileIconId,
    summonerLevel: account.summonerLevel,
  }
}

function decodePathPart(value: string) {
  try {
    return decodeURIComponent(value).trim()
  } catch {
    return value.trim()
  }
}

function formatCooldown(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60

  return `${minutes.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`
}

function ProfileIdentity({
  cooldown,
  isUpdating,
  onUpdate,
  profile,
  updateError,
  updatedLabel,
}: {
  cooldown: number
  isUpdating: boolean
  onUpdate: () => void
  profile: ProfileViewModel
  updateError: string
  updatedLabel: string
}) {
  return (
    <Card className="relative overflow-hidden border-[#50434e] bg-[#2f282e] md:col-span-8">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#640168] to-[#1c1c1c] opacity-90" />
      <CardContent className="relative z-10 flex flex-col items-center gap-4 p-5 md:flex-row md:items-start md:p-6 h-fit">
        <div className="relative shrink-0">
          <RiotProfileIcon
            alt={`Ícone de perfil de ${profile.riotId}`}
            className="size-24 overflow-hidden rounded-full border-2 border-[#6deee0] bg-linear-to-br from-[#6deee0] via-[#640168] to-[#130c12] font-display text-2xl font-extrabold text-white shadow-[0_0_20px_rgba(109,238,224,0.48)] md:size-32"
            fallback={profile.riotId.slice(0, 1).toUpperCase()}
            profileIconId={profile.profileIconId}
          />
          <div className="absolute bottom-1 right-1 size-4 animate-pulse rounded-full border-2 border-[#2f282e] bg-[#6deee0]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-center text-center md:items-start md:text-left">
          <div className="mb-2 flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold tracking-tight text-white md:text-[32px] md:leading-10">
              {profile.riotId}
            </h1>
            <CheckCircle2 className="size-4 text-[#6deee0]" />
          </div>
          <div className="mb-3 flex flex-col items-center gap-2 text-sm text-[#d4c1ce] md:flex-row">
            <span>{profile.name}</span>
            <span className="hidden text-[#50434e] md:inline">•</span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#c9cb86]">
              {profile.course}
            </span>
            <span className="hidden text-[#50434e] md:inline">•</span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#d4c1ce]">
              {profile.platform} · Nível {profile.summonerLevel}
            </span>
          </div>
          <div className="mt-1 flex w-full flex-wrap justify-center gap-2 md:justify-start">
            <ProfileMetric
              icon={<Trophy />}
              label="Global rank"
              value={profile.globalRank ? `#${profile.globalRank}` : '—'}
            />
            <ProfileMetric
              icon={<RouteIcon />}
              label="Lane rank"
              value={
                profile.laneRank && profile.lane
                  ? `#${profile.laneRank} ${profile.lane}`
                  : 'Aguardando'
              }
            />
          </div>
        </div>
        <div className="mt-2 flex w-full flex-col items-center gap-2 md:mt-0 md:w-auto md:items-end">
          <div className="flex items-center gap-2">
            <span className="size-2 animate-pulse rounded-full bg-[#6deee0]" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#d4c1ce]">
              {isUpdating ? 'Atualizando dados' : updatedLabel}
            </span>
          </div>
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
      </CardContent>
    </Card>
  )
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

function RankCard({ profile }: { profile: ProfileViewModel }) {
  const rankGlowClass = getRankEmblemGlowClass(profile.tier)

  return (
    <Card className="relative flex flex-col items-center justify-center overflow-visible border-[#50434e] bg-[#2f282e] p-2 shadow-[0_0_28px_rgba(93,0,96,0.45)] md:col-span-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(93,0,96,0.35),_transparent_65%)]" />
      <RankEmblem
        alt={`Emblema do elo ${profile.tier}`}
        className={`relative z-10 mb-3 flex size-24 -translate-y-1 scale-[1.35] items-center justify-center overflow-hidden ${rankGlowClass}`}
        tier={profile.tier}
      />
      <div className="relative z-10 text-center">
        <div className="font-display text-lg font-bold leading-6 tracking-wide text-[#ffaaf7]">
          {profile.tier}
        </div>
        <div className="font-display text-xl font-extrabold leading-7 text-[#6deee0]">
          {profile.lp} LP
        </div>
      </div>
    </Card>
  )
}

function SeasonStats({ profile }: { profile: ProfileViewModel }) {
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
            {profile.winRate}%
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
            W / L
          </span>
          <span className="mt-1 font-display text-lg font-extrabold text-white">
            {profile.wins}
            <span className="text-[#50434e]"> / </span>
            {profile.losses}
          </span>
        </div>
        <div className="col-span-2 mt-1">
          <span className="mb-1 block font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
            Main role
          </span>
          <div className="flex w-max items-center gap-2 rounded border border-[#50434e] bg-[#3b3239] p-2">
            <Swords className="size-5 text-[#6deee0]" />
            <span className="font-display text-sm font-bold text-white">
              {profile.lane ?? 'A definir'}
            </span>
          </div>
        </div>
      </div>
    </Card>
  )
}

function MostPlayed({ profile }: { profile: ProfileViewModel }) {
  const mostPlayed = profile.mostPlayed

  return (
    <Card className="relative flex min-h-40 flex-col justify-end overflow-hidden border-[#6deee0] bg-[#2f282e] p-5 shadow-[0_0_15px_rgba(109,238,224,0.28)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,_rgba(109,238,224,0.35),_transparent_35%),linear-gradient(135deg,_rgba(100,1,104,0.75),_rgba(24,17,23,0.2))]" />
      <div className="pointer-events-none absolute right-8 top-5 font-display text-7xl font-extrabold text-[#6deee0]/10">
        {mostPlayed?.champion.charAt(0).toUpperCase() ?? '?'}
      </div>
      <div className="relative z-10 flex items-end justify-between gap-3">
        <div>
          <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffaaf7]">
            Most played
          </span>
          <h3 className="font-display text-xl font-bold text-white">
            {mostPlayed?.champion ?? 'Sem dados'}
          </h3>
        </div>
        <div className="text-right">
          {mostPlayed ? (
            <>
              <div className="font-display text-lg font-extrabold text-[#6deee0]">
                {mostPlayed.winRate}% WR
              </div>
              <div className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
                {mostPlayed.matches} matches
              </div>
            </>
          ) : (
            <div className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
              Sem dados da conta
            </div>
          )}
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

function getResultMessage(
  result: RiotLookupResult | undefined,
  queryError: Error | null,
) {
  if (queryError) return 'A consulta ao servidor falhou. Tente novamente.'
  if (result && result.status !== 'found') return result.message
  return 'A Riot API não retornou dados para este Riot ID.'
}

export function ProfileScreen({
  gameName,
  tagLine,
}: {
  gameName: string
  tagLine: string
}) {
  const normalizedGameName = decodePathPart(gameName)
  const normalizedTagLine = decodePathPart(tagLine).replace(/^#/, '')
  const isMockProfile =
    normalizedGameName.toLowerCase() ===
      mockRiotAccount.gameName.toLowerCase() &&
    normalizedTagLine.toLowerCase() === mockRiotAccount.tagLine.toLowerCase()
  const riotQuery = useQuery({
    queryKey: ['riot-profile', normalizedGameName, normalizedTagLine],
    queryFn: () =>
      lookupRiotAccount({
        data: {
          gameName: normalizedGameName,
          tagLine: normalizedTagLine,
        },
      }),
    enabled: Boolean(normalizedGameName && normalizedTagLine),
    retry: false,
    staleTime: 120_000,
  })
  const [connectedSession, setConnectedSession] = useState<AuthSession | null>(
    null,
  )
  const [lastSuccessfulAccount, setLastSuccessfulAccount] =
    useState<RiotLookupAccount | null>(null)
  const [cooldown, setCooldown] = useState(0)
  const [updatedLabel, setUpdatedLabel] = useState('Aguardando consulta')
  const [updateError, setUpdateError] = useState('')
  const apiResult = riotQuery.data
  const isUsingDemoFallback =
    isMockProfile && apiResult?.status === 'not_configured'
  const fetchedAccount =
    apiResult?.status === 'found' ? apiResult.account : null
  const account = fetchedAccount?.matchHistoryComplete
    ? fetchedAccount
    : (lastSuccessfulAccount ??
      fetchedAccount ??
      (isUsingDemoFallback ? mockRiotAccount : null))
  const profile = account
    ? getConnectedProfile(account, connectedSession)
    : null

  useEffect(() => {
    setConnectedSession(readAuthSession())
  }, [])

  useEffect(() => {
    setLastSuccessfulAccount(null)
    setCooldown(0)
    setUpdateError('')
    setUpdatedLabel('Aguardando consulta')
  }, [normalizedGameName, normalizedTagLine])

  useEffect(() => {
    if (apiResult?.status === 'found') {
      if (apiResult.account.matchHistoryComplete) {
        setLastSuccessfulAccount(apiResult.account)
      }
      setUpdatedLabel('Atualizado agora')
    } else if (isUsingDemoFallback) {
      setUpdatedLabel('Dados demonstrativos')
    }
  }, [apiResult, isUsingDemoFallback])

  useEffect(() => {
    if (cooldown === 0) return

    const timer = window.setInterval(() => {
      setCooldown((current) => Math.max(0, current - 1))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [cooldown])

  async function handleUpdate() {
    if (riotQuery.isFetching || cooldown > 0) return

    setUpdateError('')

    const refreshIntervalMs = 120_000
    const elapsedSinceQuery = Date.now() - riotQuery.dataUpdatedAt
    if (riotQuery.dataUpdatedAt > 0 && elapsedSinceQuery < refreshIntervalMs) {
      setCooldown(Math.ceil((refreshIntervalMs - elapsedSinceQuery) / 1000))
      setUpdatedLabel('Atualizado recentemente')
      return
    }

    const result = await riotQuery.refetch()
    const nextResult = result.data

    if (nextResult?.status === 'found') {
      if (!nextResult.account.matchHistoryComplete) {
        setCooldown(120)
        setUpdatedLabel(
          lastSuccessfulAccount
            ? 'Últimos dados mantidos'
            : 'Histórico indisponível',
        )
        setUpdateError(
          'O perfil foi atualizado, mas o histórico de partidas não pôde ser consultado agora.',
        )
        return
      }

      if (connectedSession) {
        const nextSession = {
          ...connectedSession,
          riotAccount: nextResult.account,
        }
        saveAuthSession(nextSession)
        setConnectedSession(nextSession)
      }
      setCooldown(120)
      setUpdatedLabel('Atualizado agora')
    } else if (nextResult?.status === 'not_configured' && isMockProfile) {
      setCooldown(120)
      setUpdatedLabel('Dados demonstrativos')
    } else if (nextResult?.status === 'rate_limited') {
      setCooldown(nextResult.retryAfterSeconds ?? 120)
      setUpdateError(nextResult.message)
      setUpdatedLabel('Últimos dados mantidos')
    } else {
      setUpdateError(getResultMessage(nextResult, result.error))
      setUpdatedLabel('Últimos dados mantidos')
    }
  }

  return (
    <div className="min-h-screen bg-[#181117] text-[#eddfe7] selection:bg-[#6deee0] selection:text-[#181117]">
      <div className="tech-grid fixed inset-0" />
      <SiteHeader activePage="profile" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-4 px-4 pb-24 pt-4 sm:px-8 md:pb-8 md:pt-6 lg:px-12">
        <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#9d8c98]">
          <span>Perfil</span>
          <span className="text-[#50434e]">/</span>
          <span className="text-[#6deee0]">
            {normalizedGameName}#{normalizedTagLine}
          </span>
        </div>
        {riotQuery.isPending ? <ProfileLoadingState /> : null}
        {!riotQuery.isPending && profile ? (
          <>
            {isUsingDemoFallback ? (
              <div className="rounded-sm border border-[#c9cb86]/40 bg-[#c9cb86]/10 px-4 py-3 text-xs leading-5 text-[#e5e1b5]">
                API da Riot ainda não configurada neste ambiente. Exibindo os
                dados demonstrativos do perfil para manter o protótipo
                navegável.
              </div>
            ) : null}
            <section className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <ProfileIdentity
                cooldown={cooldown}
                isUpdating={riotQuery.isFetching}
                onUpdate={() => void handleUpdate()}
                profile={profile}
                updateError={updateError}
                updatedLabel={updatedLabel}
              />
              <RankCard profile={profile} />
            </section>
            <section className="grid grid-cols-1 gap-3 lg:grid-cols-12">
              <div className="flex flex-col gap-3 lg:col-span-4">
                <SeasonStats profile={profile} />
                <MostPlayed profile={profile} />
              </div>
              <RecentMatches
                isComplete={profile.matchHistoryComplete}
                isDemo={isUsingDemoFallback}
                matches={profile.recentMatches}
              />
            </section>
          </>
        ) : null}
        {!riotQuery.isPending && !profile ? (
          <ProfileErrorState
            message={getResultMessage(apiResult, riotQuery.error)}
            onRetry={() => void riotQuery.refetch()}
          />
        ) : null}
      </main>
      <MobileNav activePage="profile" />
    </div>
  )
}
