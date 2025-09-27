'use client'

import { motion } from 'framer-motion'
import { Camera, Scissors, Palette, Sparkles, Heart } from 'lucide-react'

const categories = [
  {
    icon: Scissors,
    name: 'Tunsori',
    count: '45+ lucrări',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    icon: Palette,
    name: 'Color',
    count: '60+ lucrări',
    color: 'from-pink-500 to-rose-500'
  },
  {
    icon: Sparkles,
    name: 'Tratamente',
    count: '30+ lucrări',
    color: 'from-purple-500 to-violet-500'
  },
  {
    icon: Heart,
    name: 'Nails',
    count: '40+ lucrări',
    color: 'from-red-500 to-pink-500'
  }
]

export default function PortfolioHero() {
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
            Portofoliul <span className="text-gradient">Nostru</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Fiecare transformare este o operă de artă. Descoperă lucrările noastre și lasă-te inspirat
          </p>
        </motion.div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <category.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-primary mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-neutral-500">
                  {category.count}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg">
            <Camera className="w-5 h-5 text-accent" />
            <span className="text-neutral-600">
              <span className="font-semibold text-primary">175+</span> transformări documentate
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
