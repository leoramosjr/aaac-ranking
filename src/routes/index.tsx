import { createFileRoute } from '@tanstack/react-router'

import { CommunityStats } from '#/components/aaac/community-stats'
import { HeroSection } from '#/components/aaac/hero-section'
import { MobileNav } from '#/components/aaac/mobile-nav'
import { SiteFooter } from '#/components/aaac/site-footer'
import { SiteHeader } from '#/components/aaac/site-header'
import { TopPlayersPreview } from '#/components/aaac/top-players-preview'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="min-h-screen bg-[#1c1c1c] text-[#eddfe7] selection:bg-[#6deee0] selection:text-[#181117]">
      <div className="tech-grid fixed inset-0" />
      <SiteHeader />
      <main className="relative z-10 flex flex-col pb-20 md:pb-0">
        <HeroSection />
        <CommunityStats />
        <TopPlayersPreview />
      </main>
      <SiteFooter />
      <MobileNav />
    </div>
  )
}
