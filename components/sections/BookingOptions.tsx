'use client'

import { motion } from 'framer-motion'
import { Scissors, Palette, Sparkles, Heart, Clock, Star } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    name: 'Tunsori & Styling',
    duration: '45-90 min',
    price: '70-200 RON',
    popular: true
  },
  {
    icon: Palette,
    name: 'Color & Highlights',
    duration: '2-4 ore',
    price: '250-500 RON',
    popular: true
  },
  {
    icon: Sparkles,
    name: 'Tratamente Premium',
    duration: '60-120 min',
    price: '150-350 RON',
    popular: false
  },
  {
    icon: Heart,
    name: 'Nails & Manichiură',
    duration: '60-120 min',
    price: '80-150 RON',
    popular: false
  }
]

const stylists = [
  {
    name: 'Ana Popescu',
    specialty: 'Color & Balayage',
    experience: '8 ani',
    rating: 5.0,
    available: true
  },
  {
    name: 'Mihai Ionescu',
    specialty: 'Tunsori Masculin',
    experience: '6 ani',
    rating: 5.0,
    available: true
  },
  {
    name: 'Elena Dumitrescu',
    specialty: 'Color Specialist',
    experience: '7 ani',
    rating: 5.0,
    available: false
  },
  {
    name: 'Cristina Marinescu',
    specialty: 'Tratamente Premium',
    experience: '5 ani',
    rating: 5.0,
    available: true
  }
]

export default function BookingOptions() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-light text-center mb-12">
            Serviciile <span className="text-gradient">Noastre</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  {service.popular && (
                    <span className="bg-accent text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span>Popular</span>
                    </span>
                  )}
                </div>
                
                <h3 className="text-lg font-serif font-semibold text-primary mb-2">
                  {service.name}
                </h3>
                
                <div className="space-y-2 text-sm text-neutral-600">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-accent" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="font-semibold text-accent">
                    {service.price}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stylists */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-light text-center mb-12">
            Stylistii <span className="text-gradient">Noștri</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stylists.map((stylist, index) => (
              <motion.div
                key={stylist.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/30 to-primary/20 rounded-full flex items-center justify-center border-2 border-primary/20">
                    <span className="text-primary font-semibold text-lg">
                      {stylist.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    stylist.available 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {stylist.available ? 'Disponibil' : 'Ocupat'}
                  </div>
                </div>
                
                <h3 className="text-lg font-serif font-semibold text-primary mb-1">
                  {stylist.name}
                </h3>
                
                <p className="text-sm text-accent font-medium mb-2">
                  {stylist.specialty}
                </p>
                
                <div className="flex items-center justify-between text-sm text-neutral-600">
                  <span>{stylist.experience}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-accent fill-current" />
                    <span>{stylist.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Booking Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-8"
        >
          <h3 className="text-2xl font-serif font-semibold text-primary text-center mb-6">
            Sfaturi pentru Programare
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">Programează-te cu timp</h4>
              <p className="text-sm text-neutral-600">
                Rezervă-ți locul cu cel puțin 24h înainte pentru a avea mai multe opțiuni
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">Alege stylistul potrivit</h4>
              <p className="text-sm text-neutral-600">
                Fiecare stylist are specializări diferite - alege-l pe cel potrivit pentru tine
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">Descrie-ți dorințele</h4>
              <p className="text-sm text-neutral-600">
                Cu cât ne spui mai multe despre ce îți dorești, cu atât rezultatul va fi mai bun
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
