'use client'

import { motion } from 'framer-motion'

const brands = [
  {
    name: 'Kérastase',
    logo: '/images/brands/kerastase.jpg',
    description: 'Tratamente premium pentru păr'
  },
  {
    name: 'Kerasilk',
    logo: '/images/brands/kerasilk.jpg',
    description: 'Produse de îngrijire profesională'
  },
  {
    name: 'L\'Oréal Professionnel',
    logo: '/images/brands/loreal.jpg',
    description: 'Color și styling profesional'
  },
  {
    name: 'Schwarzkopf',
    logo: '/images/brands/schwarzkopf.jpg',
    description: 'Produse de color și îngrijire'
  }
]

export default function Brands() {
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
            Branduri <span className="text-gradient">Premium</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Lucrăm doar cu cele mai bune branduri din industrie pentru a-ți oferi rezultate excepționale
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 border border-primary/20">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="h-8 mx-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                </div>
                <h3 className="text-sm font-medium text-primary mb-2">
                  {brand.name}
                </h3>
                <p className="text-xs text-neutral-500 mb-3">
                  {brand.description}
                </p>
                <div className="w-8 h-1 bg-primary rounded-full mx-auto"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
