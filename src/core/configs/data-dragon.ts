const fallbackDataDragonVersion = '16.17.1'

export const dataDragonVersion =
  import.meta.env.VITE_DDRAGON_VERSION?.trim() || fallbackDataDragonVersion

export function getProfileIconUrl(profileIconId: number) {
  return `https://ddragon.leagueoflegends.com/cdn/${dataDragonVersion}/img/profileicon/${encodeURIComponent(profileIconId)}.png`
}

const championKeyAliases: Record<string, string> = {
  'Aurelion Sol': 'AurelionSol',
  "Bel'Veth": 'Belveth',
  "Cho'Gath": 'Chogath',
  'Dr. Mundo': 'DrMundo',
  'Jarvan IV': 'JarvanIV',
  "Kai'Sa": 'Kaisa',
  "Kha'Zix": 'Khazix',
  "K'Sante": 'KSante',
  'Lee Sin': 'LeeSin',
  'Master Yi': 'MasterYi',
  'Miss Fortune': 'MissFortune',
  'Nunu & Willump': 'Nunu',
  "Rek'Sai": 'RekSai',
  'Tahm Kench': 'TahmKench',
  'Twisted Fate': 'TwistedFate',
  "Vel'Koz": 'Velkoz',
  'Xin Zhao': 'XinZhao',
  Wukong: 'MonkeyKing',
}

export function getChampionIconUrl(championName: string) {
  const normalizedName = championName.trim()
  if (!normalizedName) return null

  const championKey =
    championKeyAliases[normalizedName] ??
    normalizedName.replace(/[^a-zA-Z0-9]/g, '')

  return `https://ddragon.leagueoflegends.com/cdn/${dataDragonVersion}/img/champion/${encodeURIComponent(championKey)}.png`
}
