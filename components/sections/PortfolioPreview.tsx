'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const portfolioItems = [
  {
    id: 1,
    title: 'Balayage Natural',
    category: 'Color',
    image: '/images/portfolio/portofoliu-1.jpg',
    type: 'image'
  },
  {
    id: 2,
    title: 'Mid Fade Perfect',
    category: 'Tunsori',
    image: '/images/portfolio/portofoliu-2.jpg',
    type: 'image'
  },
  {
    id: 3,
    title: 'Tratament Kérastase',
    category: 'Tratamente',
    image: '/images/portfolio/portofoliu-3.jpg',
    type: 'image'
  },
  {
    id: 4,
    title: 'Nails Elegante',
    category: 'Nails',
    image: '/images/portfolio/portofoliu-4.jpg',
    type: 'image'
  },
  {
    id: 5,
    title: 'Highlights Blonde',
    category: 'Color',
    image: '/images/portfolio/portofoliu-5.jpg',
    type: 'image'
  },
  {
    id: 6,
    title: 'Tunsori Bob',
    category: 'Tunsori',
    image: '/images/portfolio/portofoliu-6.jpg',
    type: 'image'
  }
]

export default function PortfolioPreview() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
            Portofoliul <span className="text-gradient">Nostru</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Descoperă transformările noastre și lasă-te inspirat pentru următoarea ta vizită
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {portfolioItems.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <Link href="/portofoliu" className="block">
                  <div className="relative overflow-hidden h-80">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Subtle border on hover */}
                    <div className="absolute inset-0 border-2 border-accent/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="/portofoliu"
            className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
          >
            <span>Vezi Portofoliul Complet</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
