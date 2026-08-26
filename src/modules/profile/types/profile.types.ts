import type { Lane } from '#/modules/riot/types/riot.types'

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
  lane: Lane | null
  playedAt: string
}
