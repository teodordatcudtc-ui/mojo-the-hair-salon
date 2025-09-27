'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Ana Maria',
    service: 'Balayage',
    rating: 5,
    text: 'Rezultatul este exact ce îmi doream! Echipă profesionistă și atenție la detalii. Recomand cu încredere!',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 2,
    name: 'Mihai',
    service: 'Mid Fade',
    rating: 5,
    text: 'Cel mai bun salon din București! Mid fade-ul meu arată perfect și durează mult. Mulțumesc MOJO!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 3,
    name: 'Elena',
    service: 'Tratament Kérastase',
    rating: 5,
    text: 'Părul meu nu a arătat niciodată atât de bine! Tratamentul Kérastase este incredibil.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 4,
    name: 'Cristina',
    service: 'Nails',
    rating: 5,
    text: 'Manichiura mea este perfectă! Atenția la detalii și calitatea serviciului sunt excepționale.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 5,
    name: 'Alexandra',
    service: 'Color',
    rating: 5,
    text: 'Balayage-ul meu arată natural și frumos! Echipă foarte profesionistă și salonul este elegant.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 6,
    name: 'Andrei',
    service: 'Tunsori',
    rating: 5,
    text: 'Serviciu excelent! Tunsura mea arată perfect și echipa este foarte prietenoasă.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  }
]

export default function Testimonials() {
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
            Ce Spun <span className="text-gradient">Clienții</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Experiențele reale ale clienților noștri vorbește despre calitatea serviciilor noastre
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <div className="card p-6 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary/60" />
                </div>
                
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-primary fill-current" />
                  ))}
                </div>
                
                {/* Text */}
                <p className="text-neutral-700 mb-6 leading-relaxed flex-grow">
                  "{testimonial.text}"
                </p>
                
                {/* Author */}
                <div className="flex items-center space-x-4 mt-auto">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-primary">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-neutral-500">
                      {testimonial.service}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center"
        >
          <div>
            <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">
              500+
            </div>
            <p className="text-neutral-600">Clienți Mulțumiți</p>
          </div>
          
          <div>
            <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">
              5.0
            </div>
            <p className="text-neutral-600">Rating Mediu</p>
          </div>
          
          <div>
            <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">
              3+
            </div>
            <p className="text-neutral-600">Ani Experiență</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
