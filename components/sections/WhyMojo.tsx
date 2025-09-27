'use client'

import { motion } from 'framer-motion'
import { Scissors, Palette, Sparkles, Heart } from 'lucide-react'

const pillars = [
  {
    icon: Palette,
    title: 'Expertiză Color',
    description: 'Tehnici avansate de balayage, highlights și corecții de culoare pentru un rezultat natural și durabil.',
    color: 'from-pink-500 to-rose-500'
  },
  {
    icon: Scissors,
    title: 'Tunsori Precise',
    description: 'De la mid fade masculin la tunsori feminine sofisticate, fiecare tăietură este o operă de artă.',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    icon: Sparkles,
    title: 'Tratamente Premium',
    description: 'Produse Kérastase și Kerasilk pentru regenerare completă și protecție profesională.',
    color: 'from-purple-500 to-violet-500'
  },
  {
    icon: Heart,
    title: 'Nails Perfecte',
    description: 'Manichiură și pedichiură cu atenție la detalii, pentru un look complet și elegant.',
    color: 'from-red-500 to-pink-500'
  }
]

export default function WhyMojo() {
  return (
    <section id="why-mojo" className="section-padding bg-neutral-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
            De ce <span className="text-gradient">MOJO</span>?
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Experiența noastră premium și atenția la detalii te fac să te simți special la fiecare vizită
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <pillar.icon className="w-10 h-10 text-primary" />
                </div>
                <div className="absolute inset-0 w-20 h-20 mx-auto bg-gradient-to-br from-primary/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <h3 className="text-xl font-serif font-semibold mb-4 text-primary">
                {pillar.title}
              </h3>
              
              <p className="text-neutral-600 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
