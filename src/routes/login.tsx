import { createFileRoute } from '@tanstack/react-router'

import { LoginScreen } from '#/modules/auth/page/login-screen'

export const Route = createFileRoute('/login')({ component: LoginScreen })
