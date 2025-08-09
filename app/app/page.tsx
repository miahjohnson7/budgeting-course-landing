
import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import CourseOutline from '@/components/course-outline'
import BenefitsSection from '@/components/benefits-section'
import UpsellSection from '@/components/upsell-section'
import PricingSection from '@/components/pricing-section'
import BudgetBuddyIntegration from '@/components/budget-buddy-integration'
import Footer from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CourseOutline />
      <BenefitsSection />
      <UpsellSection />
      <PricingSection />
      <BudgetBuddyIntegration />
      <Footer />
    </main>
  )
}
