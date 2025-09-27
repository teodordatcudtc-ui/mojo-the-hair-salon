import { Metadata } from 'next'
import ContactHero from '@/components/sections/ContactHero'
import ContactInfo from '@/components/sections/ContactInfo'
import ContactMap from '@/components/sections/ContactMap'
import ContactForm from '@/components/sections/ContactForm'

export const metadata: Metadata = {
  title: 'Contact | MOJO The Hair Salon - București',
  description: 'Contactează MOJO The Hair Salon. Adresă: Șos. București-Ploiești 24-28, București. Telefon: +40 749 666 649.',
  keywords: 'contact MOJO, adresă salon coafură, telefon salon București, programare coafură',
  openGraph: {
    title: 'Contact | MOJO The Hair Salon - București',
    description: 'Contactează MOJO The Hair Salon. Adresă: Șos. București-Ploiești 24-28, București. Telefon: +40 749 666 649.',
    images: ['/og-contact.jpg'],
  },
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ContactMap />
      <ContactForm />
    </>
  )
}
