import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Preloader from '@/components/Preloader'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({ 
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MOJO - The Hair Salon | București',
  description: 'La MOJO pleci de fiecare dată cu magia în păr. Salon premium de coafură, color, tratamente și nails în București.',
  keywords: 'salon coafură București, color balayage, tunsori, tratamente păr, nails, MOJO',
  authors: [{ name: 'MOJO The Hair Salon' }],
  creator: 'MOJO The Hair Salon',
  publisher: 'MOJO The Hair Salon',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://mojo-hair-salon.ro'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MOJO - The Hair Salon | București',
    description: 'La MOJO pleci de fiecare dată cu magia în păr. Salon premium de coafură, color, tratamente și nails în București.',
    url: 'https://mojo-hair-salon.ro',
    siteName: 'MOJO The Hair Salon',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MOJO The Hair Salon - Salon premium de coafură',
      },
    ],
    locale: 'ro_RO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MOJO - The Hair Salon | București',
    description: 'La MOJO pleci de fiecare dată cu magia în păr. Salon premium de coafură, color, tratamente și nails în București.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro" className={`${inter.variable} ${cormorant.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#3d422b" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HairSalon",
              "name": "MOJO The Hair Salon",
              "description": "Salon premium de coafură, color, tratamente și nails în București",
              "url": "https://mojo-hair-salon.ro",
              "telephone": "+40749666649",
              "email": "contact@mojo-hair-salon.ro",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Șoseaua București–Ploiești 24–28",
                "addressLocality": "București",
                "postalCode": "013694",
                "addressCountry": "RO"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "44.4268",
                "longitude": "26.1025"
              },
              "openingHours": [
                "Mo-Fr 09:00-20:00",
                "Sa 09:00-18:00",
                "Su 10:00-16:00"
              ],
              "sameAs": [
                "https://www.instagram.com/mojothehairsalon/",
                "https://www.facebook.com/profile.php?id=61556391118003"
              ],
              "priceRange": "$$",
              "currenciesAccepted": "RON",
              "paymentAccepted": "Cash, Card",
              "areaServed": {
                "@type": "City",
                "name": "București"
              }
            })
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Preloader />
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
