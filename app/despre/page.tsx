import { Metadata } from 'next'
import AboutHero from '@/components/sections/AboutHero'
import AboutStory from '@/components/sections/AboutStory'
import AboutValues from '@/components/sections/AboutValues'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = {
  title: 'Despre Noi | MOJO The Hair Salon - București',
  description: 'Descoperă povestea MOJO The Hair Salon. Pasiunea noastră pentru frumusețe și experiența în coafură, color, tratamente și nails.',
  keywords: 'despre MOJO, poveste salon coafură, echipa MOJO, istoric salon București',
  openGraph: {
    title: 'Despre Noi | MOJO The Hair Salon - București',
    description: 'Descoperă povestea MOJO The Hair Salon. Pasiunea noastră pentru frumusețe și experiența în coafură, color, tratamente și nails.',
    images: ['/og-despre.jpg'],
  },
}

export default function DesprePage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <CTA />
    </>
  )
}
