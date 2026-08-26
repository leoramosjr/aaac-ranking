import type { RecentMatch } from '#/modules/profile/types/profile.types'

export type Lane = 'TOP' | 'JUNGLE' | 'MID' | 'ADC' | 'SUPPORT'

export type MostPlayedChampion = {
  champion: string
  winRate: number
  matches: number
}

export type RiotLookupAccount = {
  gameName: string
  tagLine: string
  platform: 'BR'
  profileIconId: number
  summonerLevel: number
  matchHistoryComplete: boolean
  mostPlayed: MostPlayedChampion | null
  mainLane: Lane | null
  recentMatches: RecentMatch[]
  rankedSolo: {
    tier: string
    division: string
    leaguePoints: number
    wins: number
    losses: number
  } | null
}

export type RiotLookupError = {
  status:
    | 'not_configured'
    | 'not_found'
    | 'rate_limited'
    | 'invalid_key'
    | 'unavailable'
  message: string
  retryAfterSeconds?: number
}

export type RiotLookupResult =
  { status: 'found'; account: RiotLookupAccount } | RiotLookupError
