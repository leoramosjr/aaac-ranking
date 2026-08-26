import { CommunityStats } from '#/modules/home/components/community-stats'
import { HeroSection } from '#/modules/home/components/hero-section'
import { TopPlayersPreview } from '#/modules/home/components/top-players-preview'
import { MobileNav } from '#/shared/components/navigation/mobile-nav'
import { SiteFooter } from '#/shared/components/layouts/site-footer'
import { SiteHeader } from '#/shared/components/layouts/site-header'

export function HomeScreen() {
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
