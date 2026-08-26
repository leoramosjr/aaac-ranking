import { createFileRoute } from '@tanstack/react-router'

import { RegisterScreen } from '#/modules/auth/page/register-screen'

export const Route = createFileRoute('/register')({ component: RegisterScreen })
