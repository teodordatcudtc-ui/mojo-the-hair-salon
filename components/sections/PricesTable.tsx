'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Clock, Star, Filter, ChevronDown } from 'lucide-react'

const services = [
  // Tunsori & Styling
  {
    category: 'Tunsori & Styling',
    items: [
      { name: 'Mid Fade Masculin', duration: '45 min', price: '80 RON', popular: true },
      { name: 'Tunsori Bob', duration: '60 min', price: '120 RON', popular: false },
      { name: 'Tunsori Asimetrice', duration: '75 min', price: '150 RON', popular: false },
      { name: 'Styling & Coafură', duration: '90 min', price: '200 RON', popular: false },
      { name: 'Tunsori Clasică', duration: '45 min', price: '70 RON', popular: false },
      { name: 'Beard Styling', duration: '30 min', price: '50 RON', popular: false }
    ]
  },
  // Color
  {
    category: 'Color',
    items: [
      { name: 'Balayage', duration: '3 ore', price: '400 RON', popular: true },
      { name: 'Highlights', duration: '2.5 ore', price: '350 RON', popular: true },
      { name: 'Corecție Culoare', duration: '4 ore', price: '500 RON', popular: false },
      { name: 'Colorare Completă', duration: '2 ore', price: '250 RON', popular: false },
      { name: 'Ombré', duration: '3.5 ore', price: '450 RON', popular: false },
      { name: 'Fashion Colors', duration: '2.5 ore', price: '300 RON', popular: false }
    ]
  },
  // Tratamente
  {
    category: 'Tratamente Premium',
    items: [
      { name: 'Tratament Kérastase', duration: '90 min', price: '300 RON', popular: true },
      { name: 'Tratament Kerasilk', duration: '75 min', price: '250 RON', popular: false },
      { name: 'Tratament Scalp', duration: '60 min', price: '200 RON', popular: false },
      { name: 'Tratament Reparare', duration: '120 min', price: '350 RON', popular: false },
      { name: 'Hidratare Profundă', duration: '45 min', price: '150 RON', popular: false },
      { name: 'Keratin Treatment', duration: '3 ore', price: '500 RON', popular: false }
    ]
  },
  // Nails
  {
    category: 'Nails',
    items: [
      { name: 'Manichiură Clasică', duration: '60 min', price: '80 RON', popular: true },
      { name: 'Manichiură Gel', duration: '90 min', price: '120 RON', popular: true },
      { name: 'Pedichiură', duration: '75 min', price: '100 RON', popular: false },
      { name: 'Nail Art', duration: '120 min', price: '150 RON', popular: false },
      { name: 'French Manicure', duration: '90 min', price: '110 RON', popular: false },
      { name: 'Gel Removal', duration: '30 min', price: '40 RON', popular: false }
    ]
  }
]

const categories = ['Toate', 'Tunsori & Styling', 'Color', 'Tratamente Premium', 'Nails']

export default function PricesTable() {
  const [selectedCategory, setSelectedCategory] = useState('Toate')
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  const filteredServices = selectedCategory === 'Toate' 
    ? services 
    : services.filter(service => service.category === selectedCategory)

  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                selectedCategory === category
                  ? 'bg-accent text-white shadow-lg'
                  : 'bg-white text-neutral-600 hover:bg-neutral-50 border border-neutral-200'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span>{category}</span>
            </button>
          ))}
        </motion.div>

        {/* Prices Tables */}
        <div className="space-y-8">
          {filteredServices.map((service, serviceIndex) => (
            <motion.div
              key={service.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: serviceIndex * 0.1 }}
              viewport={{ once: true }}
              className="card overflow-hidden"
            >
              {/* Category Header */}
              <button
                onClick={() => setExpandedCategory(expandedCategory === service.category ? null : service.category)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-neutral-50 transition-colors duration-200"
              >
                <h3 className="text-2xl font-serif font-semibold text-primary">
                  {service.category}
                </h3>
                <ChevronDown
                  className={`w-6 h-6 text-accent transition-transform duration-200 ${
                    expandedCategory === service.category ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Services List */}
              <div className={`transition-all duration-300 ${
                expandedCategory === service.category || selectedCategory !== 'Toate' 
                  ? 'max-h-none opacity-100' 
                  : 'max-h-0 opacity-0 overflow-hidden'
              }`}>
                <div className="divide-y divide-neutral-200">
                  {service.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: itemIndex * 0.05 }}
                      viewport={{ once: true }}
                      className="p-6 hover:bg-neutral-50 transition-colors duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-lg font-semibold text-primary">
                              {item.name}
                            </h4>
                            {item.popular && (
                              <span className="bg-accent text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                                <Star className="w-3 h-3 fill-current" />
                                <span>Popular</span>
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-neutral-500">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{item.duration}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-accent">
                            {item.price}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-serif font-semibold text-primary mb-4">
                Informații Importante
              </h3>
              <ul className="space-y-3 text-neutral-600">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Toate prețurile includ consultanță gratuită</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Produsele de îngrijire sunt incluse în servicii</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Garanție de satisfacție pentru toate serviciile</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span>Plăți acceptate: numerar, card, transfer bancar</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-2xl font-serif font-semibold text-primary mb-4">
                Pachete Speciale
              </h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 border border-accent/20">
                  <h4 className="font-semibold text-primary mb-2">Pachet Complete</h4>
                  <p className="text-sm text-neutral-600 mb-2">
                    Tunsori + Color + Tratament
                  </p>
                  <div className="text-lg font-bold text-accent">
                    -15% reducere
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-4 border border-accent/20">
                  <h4 className="font-semibold text-primary mb-2">Student Discount</h4>
                  <p className="text-sm text-neutral-600 mb-2">
                    Cu carnet de student
                  </p>
                  <div className="text-lg font-bold text-accent">
                    -10% reducere
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
