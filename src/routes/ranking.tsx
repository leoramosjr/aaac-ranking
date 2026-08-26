import { createFileRoute } from '@tanstack/react-router'

import { RankingPage } from '#/components/aaac/ranking/ranking-page'

export const Route = createFileRoute('/ranking')({ component: RankingRoute })

function RankingRoute() {
  return <RankingPage />
}
