'use client'

import { motion } from 'framer-motion'
import { Scissors, Palette, Sparkles, Heart } from 'lucide-react'

const serviceCategories = [
  {
    icon: Scissors,
    title: 'Tunsori & Styling',
    description: 'De la mid fade masculin la tunsori feminine sofisticate',
    count: '15+ servicii'
  },
  {
    icon: Palette,
    title: 'Color',
    description: 'Balayage, highlights și corecții de culoare profesionale',
    count: '12+ servicii'
  },
  {
    icon: Sparkles,
    title: 'Tratamente Premium',
    description: 'Kérastase și Kerasilk pentru regenerare completă',
    count: '8+ servicii'
  },
  {
    icon: Heart,
    title: 'Nails',
    description: 'Manichiură și pedichiură cu atenție la detalii',
    count: '10+ servicii'
  }
]

export default function ServicesHero() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 via-neutral-50 to-accent/5">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-serif font-light mb-6">
            Serviciile <span className="text-gradient">Noastre</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            O gamă completă de servicii premium pentru a-ți transforma părul în cea mai frumoasă versiune
          </p>
        </motion.div>

        {/* Service Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group h-full"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 h-full flex flex-col">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <category.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-serif font-semibold mb-3 text-primary">
                  {category.title}
                </h3>
                
                <p className="text-neutral-600 mb-4 leading-relaxed flex-grow">
                  {category.description}
                </p>
                
                <div className="text-sm font-medium text-accent mt-auto">
                  {category.count}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
