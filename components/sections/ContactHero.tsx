'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'

const contactMethods = [
  {
    icon: Phone,
    title: 'Telefon',
    value: '+40 749 666 649',
    action: 'tel:+40749666649',
    description: 'Sună pentru programare rapidă'
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: 'Trimite mesaj',
    action: 'https://wa.me/40749666649',
    description: 'Mesaj rapid și convenabil'
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'contact@mojo-hair-salon.ro',
    action: 'mailto:contact@mojo-hair-salon.ro',
    description: 'Pentru întrebări detaliate'
  },
  {
    icon: MapPin,
    title: 'Adresă',
    value: 'Șos. București-Ploiești 24-28',
    action: 'https://maps.google.com/?q=Șoseaua+București–Ploiești+24–28+București',
    description: 'București, 013694'
  }
]

export default function ContactHero() {
  const handleAction = (action: string) => {
    if (action.startsWith('tel:') || action.startsWith('mailto:')) {
      window.location.href = action
    } else {
      window.open(action, '_blank')
    }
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
            Contactează-ne <span className="text-gradient">Acum</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Suntem aici să îți răspundem la întrebări și să te ajutăm să rezervezi serviciul perfect pentru tine
          </p>
        </motion.div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <button
                onClick={() => handleAction(method.action)}
                className="w-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 text-left"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <method.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-lg font-serif font-semibold text-primary mb-2">
                  {method.title}
                </h3>
                
                <p className="text-accent font-medium mb-2">
                  {method.value}
                </p>
                
                <p className="text-sm text-neutral-500">
                  {method.description}
                </p>
              </button>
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
