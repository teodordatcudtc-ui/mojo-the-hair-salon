import { Metadata } from 'next'
import BlogHero from '@/components/sections/BlogHero'
import BlogGrid from '@/components/sections/BlogGrid'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = {
  title: 'Blog | MOJO The Hair Salon - București',
  description: 'Sfaturi de îngrijire a părului, tendințe de coafură și color, ghiduri pentru nails și multe altele în blogul MOJO.',
  keywords: 'blog coafură, sfaturi păr, tendințe color, îngrijire păr, nails tips, MOJO blog',
  openGraph: {
    title: 'Blog | MOJO The Hair Salon - București',
    description: 'Sfaturi de îngrijire a părului, tendințe de coafură și color, ghiduri pentru nails și multe altele în blogul MOJO.',
    images: ['/og-blog.jpg'],
  },
}

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogGrid />
      <CTA />
    </>
  )
}
