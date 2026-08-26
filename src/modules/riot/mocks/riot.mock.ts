import { recentMatches } from '#/modules/profile/mocks/profile.mock'

import type { RiotLookupAccount } from '#/modules/riot/types/riot.types'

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
  mainLane: 'MID',
  recentMatches,
  rankedSolo: {
    tier: 'Diamond',
    division: 'I',
    leaguePoints: 72,
    wins: 124,
    losses: 90,
  },
}
