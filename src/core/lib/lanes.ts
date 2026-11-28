// O backend devolve a lane no formato `teamPosition` da Riot (MIDDLE, BOTTOM,
// UTILITY); a interface usa MID, ADC e SUPPORT.
export type Lane = 'TOP' | 'JUNGLE' | 'MID' | 'ADC' | 'SUPPORT'

const lanesByApiRole: Record<string, Lane> = {
  TOP: 'TOP',
  JUNGLE: 'JUNGLE',
  MIDDLE: 'MID',
  BOTTOM: 'ADC',
  UTILITY: 'SUPPORT',
}

export function toLane(apiRole: string | null | undefined): Lane | null {
  return apiRole ? (lanesByApiRole[apiRole] ?? null) : null
}

export function toApiRole(lane: string): string | undefined {
  return Object.keys(lanesByApiRole).find((role) => lanesByApiRole[role] === lane)
}
