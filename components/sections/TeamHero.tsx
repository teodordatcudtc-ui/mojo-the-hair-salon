'use client'

import { motion } from 'framer-motion'
import { Users, Award, Heart, Star } from 'lucide-react'

const stats = [
  {
    icon: Users,
    number: '8+',
    label: 'Profesioniști'
  },
  {
    icon: Award,
    number: '5+',
    label: 'Ani Experiență'
  },
  {
    icon: Heart,
    number: '500+',
    label: 'Clienți Mulțumiți'
  },
  {
    icon: Star,
    number: '5.0',
    label: 'Rating Mediu'
  }
]

export default function TeamHero() {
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
            Echipa <span className="text-gradient">Noastră</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Profesioniști pasionați și experimentați, dedicați să-ți aducă frumusețea la viață
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-neutral-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center max-w-4xl mx-auto"
        >
          <blockquote className="text-2xl md:text-3xl font-serif font-light text-primary italic mb-6">
            "La MOJO, credem că fiecare persoană are propria frumusețe unică. 
            Misiunea noastră este să o evidențiem și să o facă să strălucească."
          </blockquote>
          <p className="text-lg text-neutral-600">
            - Echipa MOJO The Hair Salon
          </p>
        </motion.div>
      </div>
    </section>
  )
}
