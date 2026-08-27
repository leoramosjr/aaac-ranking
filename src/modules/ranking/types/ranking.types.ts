export type RankingTab = 'Geral' | 'Por Lane' | 'Por Curso'

export type RankingPlayer = {
  rank: number
  handle: string
  course: string
  tier: string
  lp: number
  lane: string
  profileIconId?: number | null
  winRate: number
  wins: number
  losses: number
  initials: string
  avatarClass: string
}
