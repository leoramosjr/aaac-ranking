export type RankingTab = 'Geral' | 'Por Lane'

export type RankingPlayer = {
  rank: number
  nickname: string
  tier: string
  division: string
  leaguePoints: number
  lane: string | null
  winRate: number
  wins: number
  losses: number
}
