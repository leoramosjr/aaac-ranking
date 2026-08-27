const rankEmblemKeys = new Set([
  'iron',
  'bronze',
  'silver',
  'gold',
  'platinum',
  'emerald',
  'diamond',
  'master',
  'grandmaster',
  'challenger',
  'unranked',
])

const rankGlowClasses: Record<string, string> = {
  bronze: 'drop-shadow-[0_0_14px_rgba(205,127,50,0.72)]',
  challenger: 'drop-shadow-[0_0_16px_rgba(247,231,171,0.78)]',
  diamond: 'drop-shadow-[0_0_14px_rgba(91,179,255,0.72)]',
  emerald: 'drop-shadow-[0_0_14px_rgba(82,229,152,0.72)]',
  gold: 'drop-shadow-[0_0_14px_rgba(247,203,74,0.72)]',
  grandmaster: 'drop-shadow-[0_0_16px_rgba(255,101,89,0.72)]',
  iron: 'drop-shadow-[0_0_12px_rgba(198,198,198,0.62)]',
  master: 'drop-shadow-[0_0_16px_rgba(204,130,255,0.76)]',
  platinum: 'drop-shadow-[0_0_14px_rgba(104,215,201,0.72)]',
  silver: 'drop-shadow-[0_0_12px_rgba(190,196,204,0.68)]',
  unranked: 'drop-shadow-[0_0_12px_rgba(138,0,142,0.5)]',
}

const rankScaleClasses: Record<string, string> = {
  bronze: 'scale-[3.4]',
  challenger: 'scale-[2.8]',
  diamond: 'scale-[3.1]',
  emerald: 'scale-[3]',
  gold: 'scale-[2.9]',
  grandmaster: 'scale-[2.8]',
  iron: 'scale-[5]',
  master: 'scale-[2.9]',
  platinum: 'scale-[2.8]',
  silver: 'scale-[3.1]',
  unranked: 'scale-100',
}

function getRankEmblemKey(tier: string) {
  const key = tier.trim().split(/\s+/)[0]?.toLowerCase()

  return key && rankEmblemKeys.has(key) ? key : null
}

export function getRankEmblemPath(tier: string) {
  const key = getRankEmblemKey(tier)

  return key ? `/assets/ranks/${key}.png` : null
}

export function getRankEmblemGlowClass(tier: string) {
  const key = getRankEmblemKey(tier) ?? 'unranked'

  return rankGlowClasses[key]
}

export function getRankEmblemScaleClass(tier: string) {
  const key = getRankEmblemKey(tier) ?? 'unranked'

  return rankScaleClasses[key]
}
