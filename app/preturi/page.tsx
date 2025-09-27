import { Metadata } from 'next'
import PricesHero from '@/components/sections/PricesHero'
import PricesTable from '@/components/sections/PricesTable'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = {
  title: 'Prețuri | MOJO The Hair Salon - București',
  description: 'Prețuri transparente pentru toate serviciile MOJO: tunsori, color, tratamente și nails. Calitate premium la prețuri corecte.',
  keywords: 'prețuri salon coafură, costuri tunsori, preț balayage, tratamente păr, nails București',
  openGraph: {
    title: 'Prețuri | MOJO The Hair Salon - București',
    description: 'Prețuri transparente pentru toate serviciile MOJO: tunsori, color, tratamente și nails. Calitate premium la prețuri corecte.',
    images: ['/og-preturi.jpg'],
  },
}

export default function PreturiPage() {
  return (
    <>
      <PricesHero />
      <PricesTable />
      <CTA />
    </>
  )
}
