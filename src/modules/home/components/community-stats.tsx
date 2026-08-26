import {
  Gamepad2,
  GraduationCap,
  MapPin,
  Trophy,
  TrendingUp,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { SectionHeading } from '#/shared/components/section-heading'
import { Card, CardContent } from '#/shared/components/ui/card'

type CommunityStat = {
  value: string
  label: string
  icon: LucideIcon
  featured?: boolean
}

const stats: CommunityStat[] = [
  { value: '247', label: 'Jogadores registrados', icon: Users },
  { value: 'Platina II', label: 'Elo médio global', icon: TrendingUp },
  {
    value: 'Eng. de Software',
    label: 'Curso mais popular',
    icon: GraduationCap,
  },
  { value: 'MID', label: 'Lane mais popular', icon: MapPin },
  { value: "Kai'Sa", label: 'Campeão mais jogado', icon: Gamepad2 },
  {
    value: '18',
    label: 'Jogadores Master+',
    icon: Trophy,
    featured: true,
  },
]

export function CommunityStats() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 md:py-20 lg:px-12"
    >
      <SectionHeading eyebrow="Dados da comunidade" title="Ecossistema PUCRS" />
      <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {stats.map(({ value, label, icon: Icon, featured }) => (
          <Card
            key={label}
            className={
              featured
                ? 'relative overflow-hidden border-[#ffaaf7]/30 bg-[#640168]/20 shadow-[0_0_32px_rgba(138,0,142,0.45)]'
                : 'transition-all hover:border-[#6deee0]/50 hover:shadow-[0_0_18px_rgba(109,238,224,0.12)]'
            }
          >
            {featured ? (
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#640168]/40 to-transparent" />
            ) : null}
            <CardContent className="relative z-10 flex items-center gap-4">
              <div
                className={
                  featured
                    ? 'flex size-12 shrink-0 items-center justify-center rounded-sm bg-[#640168] text-white'
                    : 'flex size-12 shrink-0 items-center justify-center rounded-sm bg-[#3b3239]/60 text-[#6deee0]'
                }
              >
                <Icon className="size-5" />
              </div>
              <div className="min-w-0">
                <div
                  className={
                    value.length > 12
                      ? 'truncate font-display text-lg font-extrabold text-white'
                      : 'font-display text-2xl font-extrabold text-white'
                  }
                >
                  {value}
                </div>
                <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4c1ce]">
                  {label}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
