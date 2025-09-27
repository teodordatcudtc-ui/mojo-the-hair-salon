'use client'

import { motion } from 'framer-motion'
import { BookOpen, Scissors, Palette, Sparkles, Heart, TrendingUp } from 'lucide-react'
import Link from 'next/link'

const categories = [
  {
    icon: Scissors,
    name: 'Tunsori',
    count: '12 articole',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    icon: Palette,
    name: 'Color',
    count: '15 articole',
    color: 'from-pink-500 to-rose-500'
  },
  {
    icon: Sparkles,
    name: 'Tratamente',
    count: '8 articole',
    color: 'from-purple-500 to-violet-500'
  },
  {
    icon: Heart,
    name: 'Nails',
    count: '10 articole',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: TrendingUp,
    name: 'Tendințe',
    count: '6 articole',
    color: 'from-green-500 to-emerald-500'
  }
]

export default function BlogHero() {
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
            Blog <span className="text-gradient">MOJO</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Descoperă cele mai noi tendințe, sfaturi profesionale și ghiduri pentru îngrijirea părului și nails
          </p>
        </motion.div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 text-center">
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

        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-accent">Articol Recomandat</span>
            </div>
            <h2 className="text-3xl font-serif font-light text-primary mb-4">
              Ghidul Complet pentru Îngrijirea Părului Colorat
            </h2>
            <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
              Află cum să îți menții părul colorat sănătos și strălucitor cu aceste sfaturi profesionale de la echipa noastră de experți.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-neutral-500">
                <span>5 min citire</span>
                <span>•</span>
                <span>15 Ianuarie 2024</span>
              </div>
              <Link
                href="/blog/ghid-ingerire-par-colorat"
                className="text-accent font-medium hover:text-primary transition-colors duration-200"
              >
                Citește articolul →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
