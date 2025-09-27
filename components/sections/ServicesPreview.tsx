'use client'

import { motion } from 'framer-motion'
import { Scissors, Palette, Sparkles, Heart, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'Tunsori & Styling',
    description: 'De la mid fade masculin la tunsori feminine sofisticate',
    href: '/servicii/tunsori',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    popular: true
  },
  {
    icon: Palette,
    title: 'Color',
    description: 'Balayage, highlights și corecții de culoare profesionale',
    href: '/servicii/color',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    popular: true
  },
  {
    icon: Sparkles,
    title: 'Tratamente Premium',
    description: 'Kérastase și Kerasilk pentru regenerare completă',
    href: '/servicii/tratamente',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    popular: false
  },
  {
    icon: Heart,
    title: 'Nails',
    description: 'Manichiură și pedichiură cu atenție la detalii',
    href: '/servicii/nails',
    image: 'https://images.unsplash.com/photo-1604654891980-b6b8b0b8b8b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    popular: false
  }
]

export default function ServicesPreview() {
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
            Serviciile <span className="text-gradient">Noastre</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            O gamă completă de servicii premium pentru a-ți transforma părul în cea mai frumoasă versiune
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-3xl transform group-hover:scale-105 transition-transform duration-500"></div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full opacity-30 group-hover:opacity-70 transition-opacity duration-300"></div>
              
              {/* Main Card */}
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-white/60 shadow-lg group-hover:shadow-xl transition-all duration-500 overflow-hidden h-full flex flex-col w-full">
                {/* Service Number */}
                <div className="absolute top-4 left-4 text-4xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors duration-300">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Service Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Service Info */}
                <div className="flex-grow text-center">
                  <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-neutral-600 leading-relaxed mb-6 text-sm">
                    {service.description}
                  </p>
                  
                  {/* Service Features */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      </div>
                      <span className="text-sm text-primary font-medium">Profesional</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      </div>
                      <span className="text-sm text-primary font-medium">Premium</span>
                    </div>
                  </div>
                </div>

                {/* Price */}
                <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-4 border border-primary/20">
                  <div className="text-center">
                    <div className="text-xl font-bold text-primary mb-1">De la 80 RON</div>
                    <div className="text-sm text-neutral-500 uppercase tracking-wider">per serviciu</div>
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="mt-3 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 border border-primary/10">
            <h3 className="text-2xl font-serif font-semibold text-primary mb-4">
              Vrei să vezi toate serviciile noastre?
            </h3>
            <p className="text-neutral-600 mb-6 max-w-2xl mx-auto">
              Descoperă gama completă de servicii premium pentru părul tău
            </p>
            <a
              href="/servicii"
              className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
            >
              <span>Vezi Toate Serviciile</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
