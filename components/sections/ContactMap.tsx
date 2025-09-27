'use client'

import { motion } from 'framer-motion'
import { MapPin, Navigation, Phone, MessageCircle } from 'lucide-react'

export default function ContactMap() {
  const handleDirections = () => {
    window.open('https://maps.google.com/?q=Șoseaua+București–Ploiești+24–28+București', '_blank')
  }

  const handleCall = () => {
    window.location.href = 'tel:+40749666649'
  }

  const handleWhatsApp = () => {
    window.open('https://wa.me/40749666649', '_blank')
  }

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
            Găsește-ne <span className="text-gradient">Aici</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Suntem ușor de găsit în centrul Bucureștiului, pe Șoseaua București-Ploiești
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-xl"
            >
              {/* Placeholder for actual map - in production, use Google Maps or OpenStreetMap */}
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-center text-white">
                  <MapPin className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-serif font-semibold mb-2">
                    MOJO The Hair Salon
                  </h3>
                  <p className="text-lg opacity-90">
                    Șoseaua București–Ploiești 24–28
                  </p>
                  <p className="opacity-75">
                    București, 013694
                  </p>
                </div>
              </div>
              
              {/* Map Overlay Actions */}
              <div className="absolute top-4 right-4 flex space-x-2">
                <button
                  onClick={handleDirections}
                  className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm font-medium text-primary hover:bg-white transition-colors duration-200 flex items-center space-x-1"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Direcții</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Contact Actions */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-serif font-semibold text-primary mb-4">
                Acțiuni Rapide
              </h3>
              
              <div className="space-y-4">
                <button
                  onClick={handleDirections}
                  className="w-full flex items-center space-x-3 p-4 bg-neutral-50 rounded-lg hover:bg-accent/10 transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors duration-200">
                    <Navigation className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-primary">Obține direcții</div>
                    <div className="text-sm text-neutral-500">Călătorii cu Google Maps</div>
                  </div>
                </button>

                <button
                  onClick={handleCall}
                  className="w-full flex items-center space-x-3 p-4 bg-neutral-50 rounded-lg hover:bg-accent/10 transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors duration-200">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-primary">Sună acum</div>
                    <div className="text-sm text-neutral-500">+40 749 666 649</div>
                  </div>
                </button>

                <button
                  onClick={handleWhatsApp}
                  className="w-full flex items-center space-x-3 p-4 bg-neutral-50 rounded-lg hover:bg-accent/10 transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors duration-200">
                    <MessageCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-primary">WhatsApp</div>
                    <div className="text-sm text-neutral-500">Mesaj rapid</div>
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-serif font-semibold text-primary mb-4">
                Informații Utile
              </h3>
              
              <div className="space-y-3 text-sm text-neutral-600">
                <div>
                  <strong className="text-primary">Parcare:</strong> Disponibilă în fața salonului
                </div>
                <div>
                  <strong className="text-primary">Transport public:</strong> Stația de metrou în apropiere
                </div>
                <div>
                  <strong className="text-primary">Accesibilitate:</strong> Salonul este accesibil pentru persoanele cu dizabilități
                </div>
                <div>
                  <strong className="text-primary">WiFi:</strong> Internet gratuit pentru clienți
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
