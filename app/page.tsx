import Navbar from "../navbar"
import { RefinedHeroParticles } from "../components/refined-hero-particles"
import PricingSection from "../components/pricing-section"
import FAQSection from "../components/faq-section"
import AboutSection from "../components/about-section"
import Footer from "../components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <RefinedHeroParticles />
      <AboutSection />
      <PricingSection />
      <FAQSection />
      <Footer />
    </div>
  )
}
