export type Page<T> = {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
}

export type Course = {
  id: number
  name: string
}

export type RegisterRequest = {
  fullName: string
  email: string
  password: string
  courseId: number
}

export type RegisterResponse = {
  id: number
  fullName: string
}

export type VerifyEmailRequest = {
  email: string
  code: string
}

export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  token: string
}

export type RiotAccountSummary = {
  gameName: string
  tagLine: string
  region: string
}

export type MeResponse = {
  id: number
  fullName: string
  email: string
  course: Course
  emailVerified: boolean
  rankingEligible: boolean
  riotAccount: RiotAccountSummary | null
}

export type UpdateMeRequest = {
  fullName?: string
  courseId?: number
}

export type LinkRiotAccountRequest = {
  gameName: string
  tagLine: string
  region: string
}

export type RankingEntry = {
  position: number
  nickname: string
  tier: string
  division: string
  leaguePoints: number
  wins: number
  losses: number
  winRate: number
  lane: string | null
  mostPlayedChampionId: number | null
}

export type RankingQuery = {
  page?: number
  size?: number
  search?: string
  courseId?: number
  tier?: string
  role?: string
  championId?: number
  [key: string]: string | number | boolean | undefined | null
}

export type RankingStats = {
  totalRankedPlayers: number
  averageWinRate: number
  tierDistribution: Partial<Record<string, number>>
  roleDistribution: Partial<Record<string, number>>
  topChampions: Array<{ championId: number; playerCount: number }>
}

export type PublicPlayerResponse = {
  nickname: string
  ranked: boolean
  tier: string | null
  division: string | null
  leaguePoints: number | null
  wins: number | null
  losses: number | null
  winRate: number | null
  lane: string | null
  mostPlayedChampionId: number | null
  position: number | null
}

export type AuthenticatedPlayerResponse = {
  id: number
  fullName: string
  tagLine: string
  courseName: string
  profile: PublicPlayerResponse
}

export type MatchHistoryEntry = {
  matchId: string
  gameStart: string
  gameDuration: number
  win: boolean
  championId: number
  lane: string | null
  kills: number
  deaths: number
  assists: number
  cs: number
}
