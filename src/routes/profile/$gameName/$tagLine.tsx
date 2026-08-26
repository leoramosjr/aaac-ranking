import { createFileRoute } from '@tanstack/react-router'

import { ProfileScreen } from '#/modules/profile/page/profile-screen'

export const Route = createFileRoute('/profile/$gameName/$tagLine')({
  component: ProfileRoute,
})

function ProfileRoute() {
  const { gameName, tagLine } = Route.useParams()

  return <ProfileScreen gameName={gameName} tagLine={tagLine} />
}
