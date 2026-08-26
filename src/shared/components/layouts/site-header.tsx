import { Bell, Menu, Search, Settings, X } from 'lucide-react'
import { useState } from 'react'

import { defaultProfilePath } from '#/core/constants/app-routes'
import { BrandMark } from '#/shared/components/brand-mark'
import { Button } from '#/shared/components/ui/button'
import { Input } from '#/shared/components/ui/input'

const navigation = [
  { label: 'Ranking', href: '/ranking' },
  { label: 'Players', href: '/ranking#leaderboard-list' },
  { label: 'About', href: '/#about' },
]

type SiteHeaderProps = {
  activePage?: 'home' | 'ranking' | 'profile'
  searchValue?: string
  onSearchChange?: (value: string) => void
}

export function SiteHeader({
  activePage = 'home',
  searchValue = '',
  onSearchChange,
}: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#6deee0]/20 bg-[#181117]/85 backdrop-blur-md">
      <div className="hidden h-16 items-center justify-between px-6 md:flex lg:px-8">
        <div className="flex items-center gap-8">
          <a
            href="/"
            aria-label="AAAC Raposas — início"
            className="flex items-center"
          >
            <BrandMark />
          </a>
          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-6"
          >
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={
                  (item.label === 'Ranking' && activePage === 'ranking') ||
                  (item.label === 'Players' && activePage === 'profile')
                    ? 'flex h-16 items-center border-b-2 border-[#6deee0] font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#ffaaf7]'
                    : 'flex h-16 items-center font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4c1ce] transition-colors hover:text-[#6deee0]'
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {onSearchChange ? (
            <div className="relative hidden w-48 md:block">
              <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 text-[#d4c1ce]" />
              <Input
                aria-label="Buscar jogador"
                className="pl-8"
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Buscar..."
                value={searchValue}
              />
            </div>
          ) : null}
          <div className="flex items-center gap-2">
            <Button aria-label="Notificações" size="icon" variant="ghost">
              <Bell className="size-4" />
            </Button>
            <Button aria-label="Configurações" size="icon" variant="ghost">
              <Settings className="size-4" />
            </Button>
          </div>
          <a
            href={defaultProfilePath}
            className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#ffaaf7] transition-colors hover:text-[#6deee0]"
          >
            Profile
          </a>
        </div>
      </div>

      <div className="flex h-14 items-center justify-between px-4 md:hidden">
        <a href="/" aria-label="AAAC Raposas — início">
          <BrandMark compact />
        </a>
        <Button
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setIsOpen((open) => !open)}
          size="icon"
          variant="ghost"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {isOpen ? (
        <nav
          aria-label="Navegação mobile"
          className="border-t border-[#6deee0]/10 bg-[#21191f] px-4 py-3 md:hidden"
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block border-b border-[#50434e]/40 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4c1ce] last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
