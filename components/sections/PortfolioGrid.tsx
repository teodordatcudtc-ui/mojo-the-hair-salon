'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { X } from 'lucide-react'

const portfolioItems = [
  {
    id: 1,
    title: 'Balayage Natural',
    category: 'Color',
    type: 'image',
    image: '/images/portfolio/portofoliu-1.jpg',
    description: 'Highlights naturale cu tehnică balayage franceză'
  },
  {
    id: 2,
    title: 'Mid Fade Perfect',
    category: 'Tunsori',
    type: 'image',
    image: '/images/portfolio/portofoliu-2.jpg',
    description: 'Tunsori masculină modernă cu tranziție perfectă'
  },
  {
    id: 3,
    title: 'Tratament Kérastase',
    category: 'Tratamente',
    type: 'image',
    image: '/images/portfolio/portofoliu-3.jpg',
    description: 'Regenerare profundă cu produse Kérastase premium'
  },
  {
    id: 4,
    title: 'Nails Elegante',
    category: 'Nails',
    type: 'image',
    image: '/images/portfolio/portofoliu-4.jpg',
    description: 'Manichiură gel cu design elegant și durabil'
  },
  {
    id: 5,
    title: 'Highlights Blonde',
    category: 'Color',
    type: 'image',
    image: '/images/portfolio/portofoliu-5.jpg',
    description: 'Meșe blonde pentru un look vibrant și modern'
  },
  {
    id: 6,
    title: 'Tunsori Bob',
    category: 'Tunsori',
    type: 'image',
    image: '/images/portfolio/portofoliu-6.jpg',
    description: 'Tunsori clasică și elegantă pentru toate tipurile de față'
  },
  {
    id: 7,
    title: 'Ombré Effect',
    category: 'Color',
    type: 'image',
    image: '/images/portfolio/portofoliu-7.jpg',
    description: 'Efect ombré dramatic cu tranziție perfectă'
  },
  {
    id: 8,
    title: 'Nail Art Creative',
    category: 'Nails',
    type: 'image',
    image: '/images/portfolio/portofoliu-8.jpg',
    description: 'Design creativ și personalizat pentru unghii'
  },
  {
    id: 9,
    title: 'Tunsori Asimetrice',
    category: 'Tunsori',
    type: 'image',
    image: '/images/portfolio/portofoliu-9.jpg',
    description: 'Design modern și inovator pentru un look unic'
  }
]

export default function PortfolioGrid() {
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null)

  return (
    <section className="section-padding">
      <div className="container-custom">

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.05] h-80">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Subtle border on hover */}
                  <div className="absolute inset-0 border-2 border-accent/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Lightbox Modal */}
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <div className="relative max-w-6xl max-h-[95vh] w-full">
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 hover:scale-110"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-auto max-h-[90vh] object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
