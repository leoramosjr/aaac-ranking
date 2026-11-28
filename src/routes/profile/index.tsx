import { createFileRoute } from '@tanstack/react-router'

import { MyProfileScreen } from '#/modules/profile/page/my-profile-screen'

export const Route = createFileRoute('/profile/')({
  component: MyProfileScreen,
})
