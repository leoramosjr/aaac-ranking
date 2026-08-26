import { createFileRoute } from '@tanstack/react-router'

import { RankingScreen } from '#/modules/ranking/page/ranking-screen'

export const Route = createFileRoute('/ranking')({ component: RankingScreen })
