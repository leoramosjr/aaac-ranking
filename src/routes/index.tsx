import { createFileRoute } from '@tanstack/react-router'

import { HomeScreen } from '#/modules/home/page/home-screen'

export const Route = createFileRoute('/')({ component: HomeScreen })
