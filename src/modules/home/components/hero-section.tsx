import { ArrowRight } from 'lucide-react'

import { Badge } from '#/shared/components/ui/badge'
import { buttonVariants } from '#/shared/components/ui/button'
import { cn } from '#/core/lib/utils'
import { BrandMark } from '#/shared/components/brand-mark'

export function HeroSection() {
  return (
    <section className="hero-backdrop relative flex min-h-[640px] items-center justify-center overflow-hidden px-4 py-20 sm:px-8 md:min-h-[720px] lg:px-12">
      <div className="angled-divider" />
      <div className="pointer-events-none absolute right-[-5%] top-[12%] z-0 opacity-[0.12] mix-blend-screen sm:right-[4%] md:top-[8%]">
        <BrandMark compact={false} />
      </div>
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
        <Badge className="mb-4 shadow-[0_0_18px_rgba(109,238,224,0.18)]">
          <span className="mr-1.5 size-2 animate-pulse rounded-full bg-[#6deee0] shadow-[0_0_12px_rgba(109,238,224,0.9)]" />
          Temporada 2024 ao vivo
        </Badge>
        <h1 className="font-display text-[40px] font-extrabold uppercase leading-[1.04] tracking-[-0.06em] text-white sm:text-5xl md:text-[64px]">
          AAAC Ranking
          <span className="mt-3 block text-[#ffaaf7]">
            Descubra quem domina o Rift na PUCRS.
          </span>
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-6 text-[#d4c1ce] md:text-lg">
          O ecossistema competitivo definitivo para estudantes da PUCRS.
          Acompanhe o desempenho, descubra talentos e suba no ranking da
          universidade.
        </p>
        <div className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <a
            href="/ranking"
            className={cn(buttonVariants({ size: 'lg' }), 'shimmer')}
          >
            Ver Ranking
            <ArrowRight className="size-4" />
          </a>
          <a
            className={cn(buttonVariants({ size: 'lg', variant: 'outline' }))}
            href="/register"
          >
            Entrar no Ranking
          </a>
        </div>
      </div>
    </section>
  )
}
