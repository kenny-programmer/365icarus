import { Header } from '@/components/header'
import { HeroSection } from '@/components/sections/hero'
import { PartnersSection } from '@/components/sections/partners'
import { FeaturedProfileSection } from '@/components/sections/featured-profile'
import { IndustryConnectionsSection } from '@/components/sections/industry-connections'
import { MilestonesSection } from '@/components/sections/milestones'
import { FeaturesSection } from '@/components/sections/features'
import { TestimonialsSection } from '@/components/sections/testimonials'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <PartnersSection />
      <FeaturedProfileSection />
      <IndustryConnectionsSection />
      <MilestonesSection />
      <FeaturesSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
