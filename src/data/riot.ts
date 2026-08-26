import type { RiotLookupAccount } from '#/integrations/riot/riot-api'
import { recentMatches } from '#/data/profile'

export const mockRiotId = {
  gameName: 'Yahkiin',
  tagLine: 'BR1',
} as const

export const mockRiotAccount: RiotLookupAccount = {
  ...mockRiotId,
  platform: 'BR',
  profileIconId: 29,
  summonerLevel: 143,
  matchHistoryComplete: true,
  mostPlayed: {
    champion: 'Irelia',
    winRate: 61,
    matches: 48,
  },
  recentMatches,
  rankedSolo: {
    tier: 'Diamond',
    division: 'I',
    leaguePoints: 72,
    wins: 124,
    losses: 90,
  },
}

export function getProfilePath(gameName: string, tagLine: string) {
  return `/profile/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine.replace(/^#/, ''))}`
}

export const mockProfilePath = getProfilePath(
  mockRiotId.gameName,
  mockRiotId.tagLine,
)
