import { createFileRoute } from '@tanstack/react-router'

import { RegisterFlow } from '#/components/aaac/auth/register-flow'

export const Route = createFileRoute('/register')({ component: RegisterRoute })

function RegisterRoute() {
  return <RegisterFlow />
}
