import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

import { mockProfilePath } from '#/data/riot'

export const Route = createFileRoute('/profile')({
  beforeLoad: ({ location }) => {
    if (location.pathname.replace(/\/+$/, '') === '/profile') {
      throw redirect({ href: mockProfilePath })
    }
  },
  component: ProfileLayout,
})

function ProfileLayout() {
  return <Outlet />
}
