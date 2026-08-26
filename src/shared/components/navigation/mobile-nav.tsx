import { BarChart3, Home, UserRound, Users } from 'lucide-react'

import { defaultProfilePath } from '#/core/constants/app-routes'

const items: Array<{
  label: string
  icon: typeof Home
  href: string
  page?: 'home' | 'ranking' | 'profile'
}> = [
  { label: 'Home', icon: Home, href: '/', page: 'home' },
  { label: 'Ranking', icon: BarChart3, href: '/ranking', page: 'ranking' },
  {
    label: 'Players',
    icon: Users,
    href: '/ranking#leaderboard-list',
    page: 'ranking',
  },
  {
    label: 'Profile',
    icon: UserRound,
    href: defaultProfilePath,
    page: 'profile',
  },
]

type MobileNavProps = {
  activePage?: 'home' | 'ranking' | 'profile'
}

export function MobileNav({ activePage = 'home' }: MobileNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around rounded-t-xl border-t border-[#6deee0]/20 bg-[#21191f]/90 px-2 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.22)] backdrop-blur md:hidden">
      {items.map(({ label, icon: Icon, href, page }) => {
        const active = page === activePage && label !== 'Players'

        return (
          <a
            key={label}
            href={href}
            className={
              active
                ? 'flex min-w-16 flex-col items-center justify-center rounded-full bg-[#6deee0]/10 px-3 py-1 text-[#6deee0] shadow-[0_0_12px_rgba(109,238,224,0.2)]'
                : 'flex min-w-16 flex-col items-center justify-center text-[#d4c1ce] transition-colors hover:text-[#6deee0]'
            }
          >
            <Icon className="size-5" />
            <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em]">
              {label}
            </span>
          </a>
        )
      })}
    </nav>
  )
}
