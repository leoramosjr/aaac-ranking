import { createFileRoute } from '@tanstack/react-router'

import { ProfileScreen } from '#/modules/profile/page/profile-screen'

export const Route = createFileRoute('/profile/$playerId')({
  component: ProfileRoute,
})

function ProfileRoute() {
  const { playerId } = Route.useParams()

  return <ProfileScreen playerId={Number(playerId)} />
}
