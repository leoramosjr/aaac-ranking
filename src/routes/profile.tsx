import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

import { defaultProfilePath } from '#/core/constants/app-routes'

export const Route = createFileRoute('/profile')({
  beforeLoad: ({ location }) => {
    if (location.pathname.replace(/\/+$/, '') === '/profile') {
      throw redirect({ href: defaultProfilePath })
    }
  },
  component: ProfileLayout,
})

function ProfileLayout() {
  return <Outlet />
}
