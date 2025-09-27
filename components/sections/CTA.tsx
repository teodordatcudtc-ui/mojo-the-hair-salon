'use client'

import { motion } from 'framer-motion'
import { Phone, MessageCircle, Calendar } from 'lucide-react'

export default function CTA() {
  const handleBookingClick = () => {
    window.location.href = '/programari'
  }

  const handlePhoneClick = () => {
    window.location.href = 'tel:+40749666649'
  }

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/40749666649', '_blank')
  }

  return (
    <section className="section-padding bg-gradient-to-br from-primary via-primary to-accent relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-texture"></div>
      </div>
      
      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent/50 to-accent"></div>
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-white bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20 shadow-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
            Gata să-ți <span className="text-accent">Transformi</span> Părul?
          </h2>
          <p className="text-xl text-neutral-200 max-w-3xl mx-auto leading-relaxed mb-12">
            Programează-te acum și lasă-te îngrijiți de profesioniștii noștri. 
            Experiența MOJO te așteaptă!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button
              onClick={handleBookingClick}
              className="bg-accent text-white px-8 py-4 rounded-full font-medium hover:bg-accent/90 transition-all duration-300 hover:scale-105 flex items-center space-x-2 text-lg"
            >
              <Calendar className="w-5 h-5" />
              <span>Programează-te Online</span>
            </button>
            
            <button
              onClick={handlePhoneClick}
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center space-x-2 text-lg"
            >
              <Phone className="w-5 h-5" />
              <span>Sună Acum</span>
            </button>
            
            <button
              onClick={handleWhatsAppClick}
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center space-x-2 text-lg"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
            </button>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Telefon</h3>
              <p className="text-neutral-200">+40 749 666 649</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">WhatsApp</h3>
              <p className="text-neutral-200">Răspundem rapid</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Program</h3>
              <p className="text-neutral-200">L-V: 09:00-20:00</p>
              <p className="text-neutral-200">S: 09:00-18:00</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
