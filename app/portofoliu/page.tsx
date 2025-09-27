import { Metadata } from 'next'
import PortfolioHero from '@/components/sections/PortfolioHero'
import PortfolioGrid from '@/components/sections/PortfolioGrid'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = {
  title: 'Portofoliu | MOJO The Hair Salon - București',
  description: 'Descoperă transformările noastre în portofoliul MOJO. Tunsori, color, tratamente și nails - fiecare lucrare este o operă de artă.',
  keywords: 'portofoliu salon coafură, transformări păr, balayage, tunsori, nails, MOJO portofoliu',
  openGraph: {
    title: 'Portofoliu | MOJO The Hair Salon - București',
    description: 'Descoperă transformările noastre în portofoliul MOJO. Tunsori, color, tratamente și nails - fiecare lucrare este o operă de artă.',
    images: ['/og-portofoliu.jpg'],
  },
}

export default function PortofoliuPage() {
  return (
    <>
      <PortfolioHero />
      <PortfolioGrid />
      <CTA />
    </>
  )
}
