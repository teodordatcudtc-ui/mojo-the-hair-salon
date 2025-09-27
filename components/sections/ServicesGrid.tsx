'use client'

import { motion } from 'framer-motion'
import { Clock, Star } from 'lucide-react'

const services = [
  // Tunsori & Styling
  {
    category: 'Tunsori & Styling',
    items: [
      {
        title: 'Mid Fade Masculin',
        description: 'Tunsori modernă cu tranziție perfectă între lungimi',
        duration: '45 min',
        price: '80 RON',
        popular: true,
        href: '/servicii/tunsori/mid-fade'
      },
      {
        title: 'Tunsori Bob',
        description: 'Tunsori clasică și elegantă pentru toate tipurile de față',
        duration: '60 min',
        price: '120 RON',
        popular: false,
        href: '/servicii/tunsori/bob'
      },
      {
        title: 'Tunsori Asimetrice',
        description: 'Design modern și inovator pentru un look unic',
        duration: '75 min',
        price: '150 RON',
        popular: false,
        href: '/servicii/tunsori/asimetrice'
      },
      {
        title: 'Styling & Coafură',
        description: 'Coafură pentru evenimente speciale și ocazii',
        duration: '90 min',
        price: '200 RON',
        popular: false,
        href: '/servicii/tunsori/styling'
      }
    ]
  },
  // Color
  {
    category: 'Color',
    items: [
      {
        title: 'Balayage',
        description: 'Tehnică franceză pentru highlights naturale și durabile',
        duration: '3 ore',
        price: '400 RON',
        popular: true,
        href: '/servicii/color/balayage'
      },
      {
        title: 'Highlights',
        description: 'Meșe blonde sau colorate pentru un look vibrant',
        duration: '2.5 ore',
        price: '350 RON',
        popular: true,
        href: '/servicii/color/highlights'
      },
      {
        title: 'Corecție Culoare',
        description: 'Corectarea culorilor nedorite sau degradate',
        duration: '4 ore',
        price: '500 RON',
        popular: false,
        href: '/servicii/color/corectie'
      },
      {
        title: 'Colorare Completă',
        description: 'Colorare uniformă cu culori naturale sau fashion',
        duration: '2 ore',
        price: '250 RON',
        popular: false,
        href: '/servicii/color/colorare-completa'
      }
    ]
  },
  // Tratamente
  {
    category: 'Tratamente Premium',
    items: [
      {
        title: 'Tratament Kérastase',
        description: 'Regenerare profundă cu produse Kérastase premium',
        duration: '90 min',
        price: '300 RON',
        popular: true,
        href: '/servicii/tratamente/kerastase'
      },
      {
        title: 'Tratament Kerasilk',
        description: 'Îngrijire și protecție cu tehnologia Kerasilk',
        duration: '75 min',
        price: '250 RON',
        popular: false,
        href: '/servicii/tratamente/kerasilk'
      },
      {
        title: 'Tratament Scalp',
        description: 'Curățare și hidratare profundă a scalpului',
        duration: '60 min',
        price: '200 RON',
        popular: false,
        href: '/servicii/tratamente/scalp'
      },
      {
        title: 'Tratament Reparare',
        description: 'Repararea părului deteriorat și fragilizat',
        duration: '120 min',
        price: '350 RON',
        popular: false,
        href: '/servicii/tratamente/reparare'
      }
    ]
  },
  // Nails
  {
    category: 'Nails',
    items: [
      {
        title: 'Manichiură Clasică',
        description: 'Manichiură tradițională cu lac de unghii',
        duration: '60 min',
        price: '80 RON',
        popular: true,
        href: '/servicii/nails/manichiura-clasica'
      },
      {
        title: 'Manichiură Gel',
        description: 'Manichiură cu gel pentru durabilitate maximă',
        duration: '90 min',
        price: '120 RON',
        popular: true,
        href: '/servicii/nails/manichiura-gel'
      },
      {
        title: 'Pedichiură',
        description: 'Îngrijire completă a picioarelor și unghiilor',
        duration: '75 min',
        price: '100 RON',
        popular: false,
        href: '/servicii/nails/pedichiura'
      },
      {
        title: 'Nail Art',
        description: 'Design personalizat și creativ pentru unghii',
        duration: '120 min',
        price: '150 RON',
        popular: false,
        href: '/servicii/nails/nail-art'
      }
    ]
  }
]

export default function ServicesGrid() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {services.map((category, categoryIndex) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-light mb-4">
                {category.category}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {category.items.map((service, serviceIndex) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: serviceIndex * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-3xl transform group-hover:scale-105 transition-transform duration-500"></div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full opacity-40 group-hover:opacity-80 transition-opacity duration-300"></div>
                  
                  {/* Main Card */}
                  <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg group-hover:shadow-xl transition-all duration-500 overflow-hidden w-80">
                    {/* Popular Badge */}
                    {service.popular && (
                      <div className="absolute top-4 right-4 z-10">
                        <div className="bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-1 shadow-lg">
                          <Star className="w-3 h-3 fill-current" />
                          <span>HOT</span>
                        </div>
                      </div>
                    )}

                    {/* Service Number */}
                    <div className="absolute top-3 left-3 text-4xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors duration-300">
                      {String(serviceIndex + 1).padStart(2, '0')}
                    </div>

                    {/* Service Content */}
                    <div className="relative z-10 mt-6">
                      {/* Title */}
                      <h3 className="text-lg font-serif font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                        {service.title}
                      </h3>

                      {/* Duration */}
                      <div className="flex items-center space-x-2 text-primary/70 mb-3 text-sm">
                        <Clock className="w-3 h-3" />
                        <span className="font-medium">{service.duration}</span>
                      </div>

                      {/* Description */}
                      <p className="text-neutral-600 leading-relaxed mb-4 text-xs">
                        {service.description}
                      </p>

                      {/* Price */}
                      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-3 mb-4 border border-primary/20">
                        <div className="text-center">
                          <div className="text-xl font-bold text-primary mb-1">
                            {service.price}
                          </div>
                          <div className="text-xs text-neutral-500 uppercase tracking-wider">per serviciu</div>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-primary/20 rounded-full flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          </div>
                          <span className="text-xs text-primary font-medium">Profesional</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-primary/20 rounded-full flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          </div>
                          <span className="text-xs text-primary font-medium">Premium</span>
                        </div>
                      </div>

                      {/* Bottom Accent */}
                      <div className="mt-4 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 rounded-3xl p-12 border border-primary/20 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-4 left-4 w-32 h-32 bg-primary rounded-full"></div>
              <div className="absolute bottom-4 right-4 w-24 h-24 bg-accent rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary rounded-full"></div>
            </div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              
              <h3 className="text-3xl font-serif font-semibold text-primary mb-4">
                Nu știi ce serviciu îți trebuie?
              </h3>
              <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                Contactează-ne pentru o consultație gratuită și îți vom recomanda serviciile perfecte pentru părul tău
              </p>
              
              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-center space-x-3 text-primary">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="font-medium">Consultare gratuită</span>
                </div>
                <div className="flex items-center space-x-3 text-primary">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="font-medium">Produse premium</span>
                </div>
                <div className="flex items-center space-x-3 text-primary">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="font-medium">Rezultat garantat</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+40749666649"
                  className="btn-primary text-lg px-8 py-4"
                >
                  Sună Acum
                </a>
                <a
                  href="https://wa.me/40749666649"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-lg px-8 py-4"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
