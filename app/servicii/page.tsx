import { Metadata } from 'next'
import ServicesHero from '@/components/sections/ServicesHero'
import ServicesGrid from '@/components/sections/ServicesGrid'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = {
  title: 'Servicii | MOJO The Hair Salon - București',
  description: 'Descoperă serviciile noastre premium: tunsori, color, tratamente și nails. Balayage, mid fade, Kérastase și multe altele la MOJO.',
  keywords: 'servicii salon coafură, balayage București, mid fade, tratamente păr, nails, Kérastase',
  openGraph: {
    title: 'Servicii | MOJO The Hair Salon - București',
    description: 'Descoperă serviciile noastre premium: tunsori, color, tratamente și nails. Balayage, mid fade, Kérastase și multe altele la MOJO.',
    images: ['/og-servicii.jpg'],
  },
}

export default function ServiciiPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <CTA />
    </>
  )
}
