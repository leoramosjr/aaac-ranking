/// <reference types="node" />

import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import type { RecentMatch } from '#/modules/profile/types/profile.types'
import type {
  Lane,
  MostPlayedChampion,
  RiotLookupResult,
} from '#/modules/riot/types/riot.types'

const riotIdSchema = z.object({
  gameName: z.string().trim().min(1).max(16),
  tagLine: z
    .string()
    .trim()
    .min(2)
    .max(5)
    .transform((value) => value.replace(/^#/, '')),
})

const regionalBaseUrl = 'https://americas.api.riotgames.com'
const platformBaseUrl = 'https://br1.api.riotgames.com'
const rankedSoloQueueId = 420
const matchPageSize = 100
const matchBatchSize = 10
const matchBatchDelayMs = 1_000

type RiotAccountResponse = {
  gameName: string
  tagLine: string
  puuid: string
}

type RiotSummonerResponse = {
  puuid: string
  profileIconId: number
  summonerLevel: number
}

type RiotLeagueEntry = {
  queueType: string
  tier: string
  rank: string
  leaguePoints: number
  wins: number
  losses: number
}

type RiotMatchResponse = {
  info: {
    queueId: number
    gameDuration: number
    gameEndTimestamp?: number
    participants: Array<{
      championName: string
      puuid: string
      win: boolean
      kills: number
      deaths: number
      assists: number
      totalMinionsKilled: number
      neutralMinionsKilled: number
      teamPosition?: string | null
      individualPosition?: string | null
    }>
  }
}

type RiotMatchDetail = {
  id: string
  match: RiotMatchResponse
}

type MatchHistoryResult = {
  complete: boolean
  mostPlayed: MostPlayedChampion | null
  mainLane: Lane | null
  recentMatches: RecentMatch[]
}

export function normalizeLane(position?: string | null): Lane | null {
  switch (position?.trim().toUpperCase()) {
    case 'TOP':
      return 'TOP'
    case 'JUNGLE':
      return 'JUNGLE'
    case 'MIDDLE':
      return 'MID'
    case 'BOTTOM':
      return 'ADC'
    case 'UTILITY':
      return 'SUPPORT'
    default:
      return null
  }
}

export function getParticipantLane(participant: {
  teamPosition?: string | null
  individualPosition?: string | null
}): Lane | null {
  return (
    normalizeLane(participant.teamPosition) ??
    normalizeLane(participant.individualPosition)
  )
}

function formatMatchDuration(seconds: number) {
  const totalSeconds = Math.max(0, Math.round(seconds))
  const minutes = Math.floor(totalSeconds / 60)
  const remainder = totalSeconds % 60

  return `${minutes}:${remainder.toString().padStart(2, '0')}`
}

function formatPlayedAt(timestamp?: number) {
  if (!timestamp) return 'data indisponível'

  const elapsedMinutes = Math.max(
    0,
    Math.floor((Date.now() - timestamp) / 60_000),
  )

  if (elapsedMinutes < 1) return 'agora'
  if (elapsedMinutes < 60) return `há ${elapsedMinutes} min`

  const elapsedHours = Math.floor(elapsedMinutes / 60)
  if (elapsedHours < 24) return `há ${elapsedHours} h`

  const elapsedDays = Math.floor(elapsedHours / 24)
  return elapsedDays === 1 ? 'ontem' : `há ${elapsedDays} dias`
}

async function getMatchHistory(
  puuid: string,
  apiKey: string,
): Promise<MatchHistoryResult> {
  try {
    const matchIds: Array<string> = []

    for (let start = 0; ; start += matchPageSize) {
      const page = await riotFetch<string[]>(
        regionalBaseUrl,
        `/lol/match/v5/matches/by-puuid/${encodeURIComponent(puuid)}/ids?start=${start}&count=${matchPageSize}&queue=${rankedSoloQueueId}`,
        apiKey,
      )
      matchIds.push(...page)

      if (page.length < matchPageSize) break
    }

    const matchResults: Array<RiotMatchDetail> = []

    for (let start = 0; start < matchIds.length; start += matchBatchSize) {
      const batch = matchIds.slice(start, start + matchBatchSize)
      const batchResults = await Promise.all(
        batch.map((matchId) =>
          riotFetch<RiotMatchResponse>(
            regionalBaseUrl,
            `/lol/match/v5/matches/${encodeURIComponent(matchId)}`,
            apiKey,
          ).then((match) => ({ id: matchId, match })),
        ),
      )
      matchResults.push(...batchResults)

      if (start + matchBatchSize < matchIds.length) {
        await new Promise((resolve) => setTimeout(resolve, matchBatchDelayMs))
      }
    }

    const rankedMatches = matchResults
      .filter(({ match }) => match.info.queueId === rankedSoloQueueId)
      .sort(
        ({ match: left }, { match: right }) =>
          (right.info.gameEndTimestamp ?? 0) -
          (left.info.gameEndTimestamp ?? 0),
      )

    const championStats = new Map<string, { matches: number; wins: number }>()
    const laneStats = new Map<
      Lane,
      { matches: number; firstMatchIndex: number }
    >()

    for (const [index, { match }] of rankedMatches.entries()) {
      const participant = match.info.participants.find(
        (item) => item.puuid === puuid,
      )
      if (!participant) continue

      const lane = getParticipantLane(participant)
      if (lane) {
        const currentLane = laneStats.get(lane) ?? {
          matches: 0,
          firstMatchIndex: index,
        }
        currentLane.matches += 1
        laneStats.set(lane, currentLane)
      }

      const current = championStats.get(participant.championName) ?? {
        matches: 0,
        wins: 0,
      }
      current.matches += 1
      if (participant.win) current.wins += 1
      championStats.set(participant.championName, current)
    }

    const topChampion = [...championStats.entries()]
      .sort(
        ([, left], [, right]) =>
          right.matches - left.matches || right.wins - left.wins,
      )
      .at(0)
    const mostPlayed = topChampion
      ? (() => {
          const [champion, stats] = topChampion
          return {
            champion,
            winRate: Math.round((stats.wins / stats.matches) * 100),
            matches: stats.matches,
          }
        })()
      : null

    const topLane = [...laneStats.entries()]
      .sort(
        ([, left], [, right]) =>
          right.matches - left.matches ||
          left.firstMatchIndex - right.firstMatchIndex,
      )
      .at(0)
    const mainLane = topLane ? topLane[0] : null

    const recentMatches = rankedMatches
      .slice(0, 5)
      .map(({ id, match }) => {
        const participant = match.info.participants.find(
          (item) => item.puuid === puuid,
        )
        if (!participant) return null

        return {
          id,
          outcome: participant.win ? 'victory' : 'defeat',
          champion: participant.championName,
          duration: formatMatchDuration(match.info.gameDuration),
          cs: participant.totalMinionsKilled + participant.neutralMinionsKilled,
          kills: participant.kills,
          deaths: participant.deaths,
          assists: participant.assists,
          lane: getParticipantLane(participant),
          playedAt: formatPlayedAt(match.info.gameEndTimestamp),
        } satisfies RecentMatch
      })
      .filter((match): match is RecentMatch => match !== null)

    return {
      complete: true,
      mostPlayed,
      mainLane,
      recentMatches,
    }
  } catch {
    return {
      complete: false,
      mostPlayed: null,
      mainLane: null,
      recentMatches: [],
    }
  }
}

async function riotFetch<T>(baseUrl: string, path: string, apiKey: string) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: {
      Accept: 'application/json',
      'X-Riot-Token': apiKey,
    },
  })

  if (!response.ok) {
    const error = new Error(`Riot API responded with ${response.status}`)
    const retryAfter = Number(response.headers.get('retry-after'))
    Object.assign(error, {
      statusCode: response.status,
      retryAfterSeconds:
        Number.isFinite(retryAfter) && retryAfter > 0
          ? Math.ceil(retryAfter)
          : undefined,
    })
    throw error
  }

  return (await response.json()) as T
}

export const lookupRiotAccount = createServerFn({ method: 'POST' })
  .validator((input) => riotIdSchema.parse(input))
  .handler(async ({ data }): Promise<RiotLookupResult> => {
    const apiKey = process.env.RIOT_API_KEY?.trim()

    if (!apiKey) {
      return {
        status: 'not_configured',
        message:
          'A integração ainda não está configurada neste ambiente. Adicione RIOT_API_KEY no servidor para consultar contas reais.',
      }
    }

    try {
      const account = await riotFetch<RiotAccountResponse>(
        regionalBaseUrl,
        `/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(data.gameName)}/${encodeURIComponent(data.tagLine)}`,
        apiKey,
      )
      const summoner = await riotFetch<RiotSummonerResponse>(
        platformBaseUrl,
        `/lol/summoner/v4/summoners/by-puuid/${encodeURIComponent(account.puuid)}`,
        apiKey,
      )
      const entries = await riotFetch<RiotLeagueEntry[]>(
        platformBaseUrl,
        `/lol/league/v4/entries/by-puuid/${encodeURIComponent(account.puuid)}`,
        apiKey,
      )
      const rankedSolo = entries.find(
        (entry) => entry.queueType === 'RANKED_SOLO_5x5',
      )
      const matchHistory = await getMatchHistory(account.puuid, apiKey)

      return {
        status: 'found',
        account: {
          gameName: account.gameName,
          tagLine: account.tagLine,
          platform: 'BR',
          profileIconId: summoner.profileIconId,
          summonerLevel: summoner.summonerLevel,
          matchHistoryComplete: matchHistory.complete,
          mostPlayed: matchHistory.mostPlayed,
          mainLane: matchHistory.mainLane,
          recentMatches: matchHistory.recentMatches,
          rankedSolo: rankedSolo
            ? {
                tier: rankedSolo.tier,
                division: rankedSolo.rank,
                leaguePoints: rankedSolo.leaguePoints,
                wins: rankedSolo.wins,
                losses: rankedSolo.losses,
              }
            : null,
        },
      }
    } catch (error) {
      const statusCode =
        typeof error === 'object' && error !== null && 'statusCode' in error
          ? Number(error.statusCode)
          : 0
      const retryAfterSeconds =
        typeof error === 'object' &&
        error !== null &&
        'retryAfterSeconds' in error
          ? Number(error.retryAfterSeconds)
          : undefined

      if (statusCode === 404) {
        return {
          status: 'not_found',
          message:
            'Nenhuma conta foi encontrada com esse Riot ID no servidor BR.',
        }
      }

      if (statusCode === 401 || statusCode === 403) {
        return {
          status: 'invalid_key',
          message:
            'A autenticação da Riot API falhou. Verifique se RIOT_API_KEY está configurada, válida e não expirada no servidor.',
        }
      }

      if (statusCode === 429) {
        return {
          status: 'rate_limited',
          message:
            'A Riot API atingiu o limite de requisições. Aguarde alguns instantes e tente novamente.',
          retryAfterSeconds:
            retryAfterSeconds && retryAfterSeconds > 0
              ? retryAfterSeconds
              : undefined,
        }
      }

      return {
        status: 'unavailable',
        message:
          'Não foi possível consultar a Riot API agora. Tente novamente em instantes.',
      }
    }
  })
