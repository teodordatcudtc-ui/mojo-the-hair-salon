'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Navigation } from 'lucide-react'

const info = [
  {
    icon: MapPin,
    title: 'Adresă',
    content: 'Șoseaua București–Ploiești 24–28\nBucurești, 013694',
    action: 'https://maps.google.com/?q=Șoseaua+București–Ploiești+24–28+București',
    actionText: 'Vezi pe hartă'
  },
  {
    icon: Phone,
    title: 'Telefon',
    content: '+40 749 666 649',
    action: 'tel:+40749666649',
    actionText: 'Sună acum'
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'contact@mojo-hair-salon.ro',
    action: 'mailto:contact@mojo-hair-salon.ro',
    actionText: 'Trimite email'
  },
  {
    icon: Clock,
    title: 'Program',
    content: 'Luni - Vineri: 09:00 - 20:00\nSâmbătă: 09:00 - 18:00\nDuminică: 10:00 - 16:00',
    action: null,
    actionText: null
  }
]

const socialLinks = [
  {
    icon: Instagram,
    name: 'Instagram',
    url: 'https://www.instagram.com/mojo_hair_salon',
    color: 'from-pink-500 to-purple-500'
  },
  {
    icon: Facebook,
    name: 'Facebook',
    url: 'https://www.facebook.com/mojo_hair_salon',
    color: 'from-blue-500 to-indigo-500'
  }
]

export default function ContactInfo() {
  const handleAction = (action: string | null) => {
    if (!action) return
    
    if (action.startsWith('tel:') || action.startsWith('mailto:')) {
      window.location.href = action
    } else {
      window.open(action, '_blank')
    }
  }

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
            Informații de <span className="text-gradient">Contact</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Găsește toate informațiile necesare pentru a ne contacta sau a ne vizita
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {info.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8 text-accent" />
                </div>
                
                <h3 className="text-lg font-serif font-semibold text-primary mb-4">
                  {item.title}
                </h3>
                
                <p className="text-neutral-600 mb-4 whitespace-pre-line leading-relaxed">
                  {item.content}
                </p>
                
                {item.action && (
                  <button
                    onClick={() => handleAction(item.action)}
                    className="text-accent font-medium hover:text-primary transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <span>{item.actionText}</span>
                    <Navigation className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-serif font-semibold text-primary mb-8">
            Urmărește-ne pe Social Media
          </h3>
          
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-16 h-16 bg-gradient-to-br ${social.color} rounded-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300 group`}
              >
                <social.icon className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-12"
        >
          <div className="text-center">
            <h3 className="text-3xl font-serif font-light text-primary mb-6">
              Gata să începi?
            </h3>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Alege metoda cea mai convenabilă pentru tine și rezervă-ți locul la salonul nostru
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/programari"
                className="btn-primary"
              >
                Programează-te Online
              </a>
              <a
                href="tel:+40749666649"
                className="btn-secondary"
              >
                Sună Acum
              </a>
              <a
                href="https://wa.me/40749666649"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
