'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, Phone, MessageCircle, MapPin } from 'lucide-react'

const bookingInfo = [
  {
    icon: Calendar,
    title: 'Programează Online',
    description: 'Rezervă-ți locul în câteva click-uri',
    action: 'Formular Online'
  },
  {
    icon: Phone,
    title: 'Sună Acum',
    description: 'Rezervare rapidă prin telefon',
    action: '+40 749 666 649'
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    description: 'Mesaj rapid și convenabil',
    action: 'Trimite Mesaj'
  },
  {
    icon: MapPin,
    title: 'Vino la Salon',
    description: 'Programare directă la recepție',
    action: 'Șos. București-Ploiești 24-28'
  }
]

export default function BookingHero() {
  const handlePhoneClick = () => {
    window.location.href = 'tel:+40749666649'
  }

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/40749666649', '_blank')
  }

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
            Programează-te <span className="text-gradient">Acum</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Alege metoda cea mai convenabilă pentru tine și rezervă-ți locul la salonul nostru premium
          </p>
        </motion.div>

        {/* Booking Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bookingInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 text-center h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <info.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-lg font-serif font-semibold text-primary mb-3">
                  {info.title}
                </h3>
                
                <p className="text-neutral-600 text-sm mb-4 leading-relaxed">
                  {info.description}
                </p>
                
                <div className="mt-auto">
                  {info.title === 'Sună Acum' ? (
                    <button
                      onClick={handlePhoneClick}
                      className="btn-accent w-full"
                    >
                      {info.action}
                    </button>
                  ) : info.title === 'WhatsApp' ? (
                    <button
                      onClick={handleWhatsAppClick}
                      className="btn-accent w-full"
                    >
                      {info.action}
                    </button>
                  ) : (
                    <div className="text-sm font-medium text-accent">
                      {info.action}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Program Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg">
            <Clock className="w-5 h-5 text-accent" />
            <span className="text-neutral-600">
              <span className="font-semibold text-primary">Program:</span> L-V: 09:00-20:00 | S: 09:00-18:00 | D: 10:00-16:00
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
