'use client'

import { motion } from 'framer-motion'
import { Heart, Star, Users, Award } from 'lucide-react'

const stats = [
  {
    icon: Users,
    number: '500+',
    label: 'Clienți Mulțumiți'
  },
  {
    icon: Star,
    number: '5.0',
    label: 'Rating Mediu'
  },
  {
    icon: Award,
    number: '3+',
    label: 'Ani Experiență'
  },
  {
    icon: Heart,
    number: '100%',
    label: 'Pasiune'
  }
]

export default function AboutHero() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 via-neutral-50 to-accent/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-light mb-6">
              Despre <span className="text-gradient">MOJO</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              La MOJO, credem că fiecare persoană are propria frumusețe unică. 
              Misiunea noastră este să o evidențiem și să o facă să strălucească.
            </p>
            <blockquote className="text-2xl font-serif font-light text-primary italic border-l-4 border-accent pl-6 mb-8">
              "La MOJO pleci de fiecare dată cu magia în păr."
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="MOJO The Hair Salon"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-neutral-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
