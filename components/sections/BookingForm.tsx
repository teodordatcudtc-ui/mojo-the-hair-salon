'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle, Scissors } from 'lucide-react'

const services = [
  'Tunsori & Styling',
  'Color & Highlights',
  'Tratamente Premium',
  'Nails & Manichiură',
  'Consultanță gratuită'
]

const stylists = [
  'Ana Popescu (Color & Balayage)',
  'Mihai Ionescu (Tunsori Masculin)',
  'Elena Dumitrescu (Color Specialist)',
  'Cristina Marinescu (Tratamente)',
  'Alexandra Constantinescu (Nails)',
  'Andrei Popa (Junior Stylist)',
  'Fără preferință'
]

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30'
]

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    stylist: '',
    date: '',
    time: '',
    message: '',
    newsletter: false
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        stylist: '',
        date: '',
        time: '',
        message: '',
        newsletter: false
      })
    }, 3000)
  }

  if (isSubmitted) {
    return (
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-serif font-light text-primary mb-4">
              Programarea a fost trimisă!
            </h2>
            <p className="text-lg text-neutral-600 mb-8">
              Mulțumim pentru încrederea acordată! Te vom contacta în cel mai scurt timp pentru a confirma programarea.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-700">
                <strong>Următorii pași:</strong> Vei primi un apel telefonic sau un mesaj WhatsApp pentru confirmarea programării în următoarele 2 ore.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-6">
              Formular de <span className="text-gradient">Programare</span>
            </h2>
            <p className="text-lg text-neutral-600">
              Completează formularul de mai jos și te vom contacta pentru a confirma programarea
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="card p-8">
              <h3 className="text-xl font-serif font-semibold text-primary mb-6 flex items-center">
                <User className="w-5 h-5 mr-2 text-accent" />
                Informații Personale
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                    Nume complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors duration-200"
                    placeholder="Introdu numele tău complet"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors duration-200"
                    placeholder="+40 7XX XXX XXX"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors duration-200"
                    placeholder="adresa.ta@email.com"
                  />
                </div>
              </div>
            </div>

            {/* Service Selection */}
            <div className="card p-8">
              <h3 className="text-xl font-serif font-semibold text-primary mb-6 flex items-center">
                <Scissors className="w-5 h-5 mr-2 text-accent" />
                Serviciu Dorit
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-neutral-700 mb-2">
                    Tip serviciu *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors duration-200"
                  >
                    <option value="">Selectează serviciul</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label htmlFor="stylist" className="block text-sm font-medium text-neutral-700 mb-2">
                    Stylist preferat
                  </label>
                  <select
                    id="stylist"
                    name="stylist"
                    value={formData.stylist}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors duration-200"
                  >
                    <option value="">Selectează stylistul</option>
                    {stylists.map((stylist) => (
                      <option key={stylist} value={stylist}>
                        {stylist}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Date & Time */}
            <div className="card p-8">
              <h3 className="text-xl font-serif font-semibold text-primary mb-6 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-accent" />
                Data și Ora
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-neutral-700 mb-2">
                    Data preferată *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-neutral-700 mb-2">
                    Ora preferată *
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors duration-200"
                  >
                    <option value="">Selectează ora</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="card p-8">
              <h3 className="text-xl font-serif font-semibold text-primary mb-6 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-accent" />
                Informații Adiționale
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                    Mesaj (opțional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors duration-200"
                    placeholder="Descrie ce îți dorești sau dacă ai întrebări speciale..."
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="newsletter"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-accent border-neutral-300 rounded focus:ring-accent"
                  />
                  <label htmlFor="newsletter" className="ml-2 text-sm text-neutral-600">
                    Vreau să primesc oferte speciale și noutăți prin email
                  </label>
                </div>
              </div>
            </div>

            {/* Honeypot */}
            <input
              type="text"
              name="website"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Se trimite...</span>
                  </div>
                ) : (
                  'Trimite Programarea'
                )}
              </button>
              
              <p className="text-sm text-neutral-500 mt-4">
                * Câmpurile marcate cu asterisc sunt obligatorii
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
