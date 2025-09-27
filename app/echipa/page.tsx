import { Metadata } from 'next'
import TeamHero from '@/components/sections/TeamHero'
import TeamGrid from '@/components/sections/TeamGrid'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = {
  title: 'Echipa | MOJO The Hair Salon - București',
  description: 'Cunoaște echipa noastră de profesioniști în coafură, color, tratamente și nails. Experiență și pasiune pentru frumusețe la MOJO.',
  keywords: 'echipa salon coafură, stilisti București, coloristi, nail art, MOJO echipa',
  openGraph: {
    title: 'Echipa | MOJO The Hair Salon - București',
    description: 'Cunoaște echipa noastră de profesioniști în coafură, color, tratamente și nails. Experiență și pasiune pentru frumusețe la MOJO.',
    images: ['/og-echipa.jpg'],
  },
}

export default function EchipaPage() {
  return (
    <>
      <TeamHero />
      <TeamGrid />
      <CTA />
    </>
  )
}
