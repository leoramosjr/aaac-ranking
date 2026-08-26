import { createFileRoute } from '@tanstack/react-router'

import { ProfilePage } from '#/components/aaac/profile/profile-page'

export const Route = createFileRoute('/profile/$gameName/$tagLine')({
  component: ProfileRoute,
})

function ProfileRoute() {
  const { gameName, tagLine } = Route.useParams()

  return <ProfilePage gameName={gameName} tagLine={tagLine} />
}
