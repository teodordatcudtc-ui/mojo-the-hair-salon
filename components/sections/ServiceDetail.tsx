'use client'

import { motion } from 'framer-motion'
import { Clock, DollarSign, CheckCircle, ChevronDown, ChevronUp, ArrowRight, Star } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

interface ServiceDetailProps {
  service: {
    title: string
    category: string
    price: string
    duration: string
    description: string
    longDescription: string
    idealFor: string[]
    process: string[]
    maintenance: string[]
    faqs: Array<{
      question: string
      answer: string
    }>
    images: string[]
  }
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-gradient-to-br from-primary/5 via-neutral-50 to-accent/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              <span className="text-sm font-medium text-primary">{service.category}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-serif font-light mb-6">
              {service.title}
            </h1>
            
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed mb-8">
              {service.description}
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3">
                <Clock className="w-5 h-5 text-accent" />
                <span className="font-medium text-primary">{service.duration}</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3">
                <DollarSign className="w-5 h-5 text-accent" />
                <span className="font-medium text-primary">{service.price}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Images */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {service.images.map((image, index) => (
                <div key={index} className="relative h-80 rounded-2xl overflow-hidden">
                  <Image
                    src={image}
                    alt={`${service.title} - Imagine ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </motion.div>

            {/* Right Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Description */}
              <div>
                <h2 className="text-2xl font-serif font-semibold text-primary mb-4">
                  Despre Serviciu
                </h2>
                <p className="text-neutral-600 leading-relaxed">
                  {service.longDescription}
                </p>
              </div>

              {/* Ideal For */}
              <div>
                <h3 className="text-xl font-serif font-semibold text-primary mb-4">
                  Pentru cine este ideal
                </h3>
                <ul className="space-y-2">
                  {service.idealFor.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-neutral-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process */}
              <div>
                <h3 className="text-xl font-serif font-semibold text-primary mb-4">
                  Procesul serviciului
                </h3>
                <div className="space-y-3">
                  {service.process.map((step, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-accent">{index + 1}</span>
                      </div>
                      <span className="text-neutral-600">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Maintenance */}
              <div>
                <h3 className="text-xl font-serif font-semibold text-primary mb-4">
                  Întreținere
                </h3>
                <ul className="space-y-2">
                  {service.maintenance.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Star className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-neutral-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-serif font-semibold text-primary mb-4">
              Întrebări Frecvente
            </h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Răspunsuri la cele mai comune întrebări despre acest serviciu
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {service.faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-neutral-50 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-neutral-100 transition-colors duration-200"
                >
                  <span className="font-semibold text-primary">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-accent" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-accent" />
                  )}
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-4"
                  >
                    <p className="text-neutral-600 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-serif font-semibold text-primary mb-4">
              Vrei să rezervezi acest serviciu?
            </h2>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Programează-te acum și lasă-te în mâinile experților noștri
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/programari"
                className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center space-x-2"
              >
                <span>Programează-te</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="tel:+40749666649"
                className="btn-secondary text-lg px-8 py-4"
              >
                Sună pentru Consultație
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
