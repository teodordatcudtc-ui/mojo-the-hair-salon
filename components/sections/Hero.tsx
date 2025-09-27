'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Phone, MessageCircle } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  const handleBookingClick = () => {
    window.location.href = '/programari'
  }

  const handlePhoneClick = () => {
    window.location.href = 'tel:+40749666649'
  }

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/40749666649', '_blank')
  }

  const handleDiscoverClick = () => {
    const nextSection = document.getElementById('why-mojo')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image/Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-transparent z-10" />
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80")'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container-custom text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-light mb-6 leading-tight"
          >
            <span className="block">MOJO</span>
            <span className="block text-2xl md:text-3xl lg:text-4xl font-light mt-2 text-accent">
              The Hair Salon
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl font-light mb-8 text-neutral-200 max-w-2xl mx-auto leading-relaxed"
          >
            La MOJO pleci de fiecare dată cu{' '}
            <span className="text-accent font-medium">magia în păr</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <button
              onClick={handleBookingClick}
              className="btn-primary text-lg px-8 py-4 animate-pulse-glow"
            >
              Programează-te
            </button>
            
            <Link
              href="/servicii"
              className="btn-secondary text-lg px-8 py-4 bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary"
            >
              Vezi Servicii
            </Link>
          </motion.div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm"
          >
            <button
              onClick={handlePhoneClick}
              className="flex items-center space-x-2 text-neutral-200 hover:text-accent transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
              <span>+40 749 666 649</span>
            </button>
            
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center space-x-2 text-neutral-200 hover:text-accent transition-colors duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-white/70 hover:text-white transition-colors duration-200 cursor-pointer"
          onClick={handleDiscoverClick}
        >
          <span className="text-sm mb-2">Descoperă mai mult</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
