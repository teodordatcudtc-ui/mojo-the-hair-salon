import Hero from '@/components/sections/Hero'
import WhyMojo from '@/components/sections/WhyMojo'
import ServicesPreview from '@/components/sections/ServicesPreview'
import PortfolioPreview from '@/components/sections/PortfolioPreview'
import Testimonials from '@/components/sections/Testimonials'
import Brands from '@/components/sections/Brands'
import CTA from '@/components/sections/CTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyMojo />
      <ServicesPreview />
      <PortfolioPreview />
      <Testimonials />
      <Brands />
      <CTA />
    </>
  )
}
