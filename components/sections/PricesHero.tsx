'use client'

import { motion } from 'framer-motion'
import { DollarSign, Clock, Star, Shield } from 'lucide-react'

const features = [
  {
    icon: DollarSign,
    title: 'Prețuri Transparente',
    description: 'Toate prețurile sunt afișate clar, fără surprize'
  },
  {
    icon: Clock,
    title: 'Durată Estimată',
    description: 'Timpul necesar pentru fiecare serviciu'
  },
  {
    icon: Star,
    title: 'Calitate Premium',
    description: 'Produse și tehnici de cea mai bună calitate'
  },
  {
    icon: Shield,
    title: 'Garanție Serviciu',
    description: 'Suntem mulțumiți de rezultat sau refacem gratuit'
  }
]

export default function PricesHero() {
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
            Prețuri <span className="text-gradient">Transparente</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Calitate premium la prețuri corecte. Toate serviciile noastre includ consultanță gratuită și garanție de satisfacție.
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
