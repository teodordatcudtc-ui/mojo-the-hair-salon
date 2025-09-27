'use client'

import { motion } from 'framer-motion'
import { Heart, Star, Shield, Users, Award, Sparkles } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Pasiune',
    description: 'Fiecare serviciu este realizat cu pasiune și dragoste pentru frumusețe. Credem că părul este o formă de artă.',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: Star,
    title: 'Excelență',
    description: 'Ne străduim să oferim servicii de cea mai înaltă calitate, folosind doar produse premium și tehnici avansate.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Shield,
    title: 'Încredere',
    description: 'Clienții noștri se simt în siguranță și încrezători în mâinile noastre profesionale și experiente.',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    icon: Users,
    title: 'Comunitate',
    description: 'Construim o comunitate de oameni care își doresc să arate și să se simtă cel mai bine.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Award,
    title: 'Profesionalism',
    description: 'Echipa noastră este formată din profesioniști certificați cu experiență vastă în domeniu.',
    color: 'from-purple-500 to-violet-500'
  },
  {
    icon: Sparkles,
    title: 'Inovație',
    description: 'Suntem mereu la curent cu cele mai noi tendințe și tehnici din industria frumuseții.',
    color: 'from-pink-500 to-rose-500'
  }
]

export default function AboutValues() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
            Valorile <span className="text-gradient">Noastre</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Acestea sunt principiile care ne ghidează în fiecare zi și ne fac să fim diferiți
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-serif font-semibold text-primary mb-4 text-center">
                  {value.title}
                </h3>
                
                <p className="text-neutral-600 leading-relaxed text-center">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-12">
            <h3 className="text-3xl font-serif font-light text-primary mb-6">
              Vrei să faci parte din comunitatea noastră?
            </h3>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Programează-te acum și descoperă de ce clienții noștri se întorc mereu la MOJO
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/programari"
                className="btn-primary"
              >
                Programează-te
              </a>
              <a
                href="tel:+40749666649"
                className="btn-secondary"
              >
                Sună Acum
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
