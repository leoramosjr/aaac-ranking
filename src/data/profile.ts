export type MatchOutcome = 'victory' | 'defeat'

export type RecentMatch = {
  id: string
  outcome: MatchOutcome
  champion: string
  duration: string
  cs: number
  kills: number
  deaths: number
  assists: number
  playedAt: string
}

export const profileData = {
  riotId: 'Yahkiin#BR1',
  name: 'Leonardo Ramos',
  course: 'Engenharia de Software',
  globalRank: 12,
  laneRank: 3,
  lane: 'MID',
  tier: 'Diamond I',
  lp: 72,
  winRate: 58,
  wins: 124,
  losses: 90,
  mostPlayed: {
    champion: 'Irelia',
    winRate: 61,
    matches: 48,
  },
}

export const recentMatches: RecentMatch[] = [
  {
    id: 'demo-irelia-1',
    outcome: 'victory',
    champion: 'Irelia',
    duration: '32:15',
    cs: 245,
    kills: 12,
    deaths: 3,
    assists: 8,
    playedAt: 'há 2 horas',
  },
  {
    id: 'demo-zed-1',
    outcome: 'defeat',
    champion: 'Zed',
    duration: '28:40',
    cs: 198,
    kills: 4,
    deaths: 6,
    assists: 2,
    playedAt: 'há 5 horas',
  },
  {
    id: 'demo-ahri-1',
    outcome: 'victory',
    champion: 'Ahri',
    duration: '22:10',
    cs: 180,
    kills: 8,
    deaths: 1,
    assists: 12,
    playedAt: 'ontem',
  },
]
