'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Users, Target } from 'lucide-react'

const timeline = [
  {
    year: '2021',
    title: 'Începutul Poveștii',
    description: 'MOJO The Hair Salon a fost înființat cu o viziune clară: să aducem frumusețea la viață prin servicii premium de coafură.',
    icon: Calendar
  },
  {
    year: '2022',
    title: 'Prima Echipă',
    description: 'Am format prima echipă de profesioniști pasionați, fiecare cu specializări unice în domeniul frumuseții.',
    icon: Users
  },
  {
    year: '2023',
    title: 'Expansiunea Serviciilor',
    description: 'Am extins gama de servicii cu tratamente premium Kérastase și servicii de nails pentru o experiență completă.',
    icon: Target
  },
  {
    year: '2024',
    title: 'Recunoaștere',
    description: 'Am devenit unul dintre saloanele de coafură de referință din București, cu peste 500 de clienți mulțumiți.',
    icon: MapPin
  }
]

export default function AboutStory() {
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
            Povestea <span className="text-gradient">Noastră</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            De la o viziune simplă la unul dintre saloanele de coafură de referință din București
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent to-primary/20"></div>
          
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`w-1/2 ${
                  index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'
                }`}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-accent" />
                      </div>
                      <div className={`${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                        <div className="text-2xl font-serif font-bold text-accent">
                          {item.year}
                        </div>
                        <h3 className="text-lg font-semibold text-primary">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-accent rounded-full border-4 border-white shadow-lg"></div>

                {/* Empty Space */}
                <div className="w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-12">
            <h3 className="text-3xl font-serif font-light text-primary mb-6">
              Misiunea Noastră
            </h3>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Să transformăm fiecare vizită la salon într-o experiență memorabilă, unde frumusețea naturală 
              a fiecărei persoane este evidențiată și îmbunătățită prin tehnici profesionale și produse premium.
            </p>
            <div className="text-lg font-serif font-light text-primary italic">
              "La MOJO, nu doar tăiem părul - creăm încredere și frumusețe."
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
