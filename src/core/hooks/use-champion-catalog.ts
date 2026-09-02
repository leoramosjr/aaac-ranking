import { useQuery } from '@tanstack/react-query'

import { dataDragonVersion } from '#/core/configs/data-dragon'

type ChampionCatalogResponse = {
  data: Record<string, { key: string; id: string; name: string }>
}

async function fetchChampionCatalog(): Promise<Record<number, string>> {
  const response = await fetch(
    `https://ddragon.leagueoflegends.com/cdn/${dataDragonVersion}/data/en_US/champion.json`,
  )
  const payload = (await response.json()) as ChampionCatalogResponse
  const byId: Record<number, string> = {}

  for (const champion of Object.values(payload.data)) {
    byId[Number(champion.key)] = champion.id
  }

  return byId
}

export function useChampionCatalog() {
  return useQuery({
    queryKey: ['champion-catalog', dataDragonVersion],
    queryFn: fetchChampionCatalog,
    staleTime: Infinity,
    gcTime: Infinity,
  })
}

export function useChampionName(championId: number | null | undefined) {
  const { data } = useChampionCatalog()

  if (!championId || !data) return null
  return data[championId] ?? null
}
