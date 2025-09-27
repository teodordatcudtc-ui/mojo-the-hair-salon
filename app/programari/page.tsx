import { Metadata } from 'next'
import BookingHero from '@/components/sections/BookingHero'
import BookingForm from '@/components/sections/BookingForm'
import BookingOptions from '@/components/sections/BookingOptions'

export const metadata: Metadata = {
  title: 'Programări | MOJO The Hair Salon - București',
  description: 'Programează-te online la MOJO The Hair Salon. Servicii premium de coafură, color, tratamente și nails în București.',
  keywords: 'programare salon coafură, rezervare online, MOJO programări, salon București',
  openGraph: {
    title: 'Programări | MOJO The Hair Salon - București',
    description: 'Programează-te online la MOJO The Hair Salon. Servicii premium de coafură, color, tratamente și nails în București.',
    images: ['/og-programari.jpg'],
  },
}

export default function ProgramariPage() {
  return (
    <>
      <BookingHero />
      <BookingOptions />
      <BookingForm />
    </>
  )
}
