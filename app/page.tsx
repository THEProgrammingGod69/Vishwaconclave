import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { DomainsSection } from "@/components/domains-section"
import { WhyVCSection } from "@/components/why-vc-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <DomainsSection />
      <WhyVCSection />
      <Footer />
    </main>
  )
}
