'use client'

import { motion } from 'framer-motion'
import { Instagram, Facebook, Award, Scissors, Palette, Sparkles, Heart } from 'lucide-react'

const teamMembers = [
  {
    name: 'COCO',
    role: 'Owner - MOJO The Hair Salon',
    experience: '10+ ani experiență',
    specialties: ['Management', 'Color Expert', 'Creative Director', 'Business Development'],
    description: 'Fondatoarea salonului MOJO, COCO aduce pasiunea și experiența pentru a crea un spațiu unic de frumusețe.',
    image: '/images/team/coco.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Award
  },
  {
    name: 'Andrei Moldoveanu',
    role: 'Tehnician Unghii',
    experience: '5 ani experiență',
    specialties: ['Manichiură Gel', 'Nail Art', 'Pedichiură', 'French Manicure'],
    description: 'Specialist în toate tehnicile de manichiură și pedichiură, Andrei creează unghii perfecte și durabile.',
    image: '/images/team/andrei-moldoveanu.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Heart
  },
  {
    name: 'Andreea',
    role: 'Tehnician Unghii',
    experience: '4 ani experiență',
    specialties: ['Manichiură Clasică', 'Nail Art Creative', 'Spa Treatments', 'Nail Repair'],
    description: 'Creatoare de designuri unice pentru unghii, Andreea aduce creativitate și precizie în fiecare lucrare.',
    image: '/images/team/andreea.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Heart
  },
  {
    name: 'Petru',
    role: 'Hair Stylist',
    experience: '6 ani experiență',
    specialties: ['Tunsori Femei', 'Styling', 'Blow Dry', 'Hair Care'],
    description: 'Specialistă în tunsori și styling pentru femei, Pentru creează look-uri elegante și moderne.',
    image: '/images/team/petru.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Scissors
  },
  {
    name: 'Robert',
    role: 'Frizer & Hair Stylist',
    experience: '8 ani experiență',
    specialties: ['Tunsori Masculin', 'Mid Fade', 'Beard Styling', 'Classic Cuts'],
    description: 'Expert în tunsori masculine moderne și clasice, Robert aduce precizie și stil în fiecare serviciu.',
    image: '/images/team/robert.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Scissors
  },
  {
    name: 'Ioana',
    role: 'Receptioner',
    experience: '3 ani experiență',
    specialties: ['Customer Service', 'Programări', 'Consultanță', 'Recepție'],
    description: 'Prima persoană pe care o întâmpini la MOJO, Ioana te ajută cu programările și îți oferă consultanță personalizată.',
    image: '/images/team/ioana.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Award
  },
  {
    name: 'Andrei Stoica',
    role: 'Hair Stylist',
    experience: '7 ani experiență',
    specialties: ['Color Expert', 'Balayage', 'Highlights', 'Tratamente Premium'],
    description: 'Specialist în color și tratamente premium, Andrei transformă părul cu tehnică și creativitate.',
    image: '/images/team/andrei-stoica.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Palette
  },
  {
    name: 'Ana Maria',
    role: 'Hair Stylist',
    experience: '5 ani experiență',
    specialties: ['Tunsori Bob', 'Styling', 'Hair Care', 'Blow Dry'],
    description: 'Creatoare de tunsori moderne și elegante, Ana Maria aduce stil și sofisticare în fiecare look.',
    image: '/images/team/ana-maria.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Scissors
  },
  {
    name: 'Alin Levadaru',
    role: 'Hair Stylist',
    experience: '6 ani experiență',
    specialties: ['Tunsori Asimetrice', 'Creative Cuts', 'Styling', 'Hair Art'],
    description: 'Artist al părului, Alin creează tunsori unice și inovatoare pentru clienții care doresc ceva special.',
    image: '/images/team/alin-levadaru.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Sparkles
  },
  {
    name: 'Gabi',
    role: 'Ucenic',
    experience: 'În formare',
    specialties: ['Învățare', 'Asistență', 'Hair Care', 'Tehnici de bază'],
    description: 'Tânărul nostru ucenic, Gabi învață meseria cu pasiune și devotament, aducând energie proaspătă în echipă.',
    image: '/images/team/gabi.jpg',
    social: {
      instagram: 'https://www.instagram.com/mojothehairsalon/',
      facebook: 'https://www.facebook.com/profile.php?id=61556391118003'
    },
    icon: Scissors
  }
]

export default function TeamGrid() {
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
            Cunoaște <span className="text-gradient">Echipa</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Fiecare membru al echipei noastre aduce experiență, pasiune și creativitate în fiecare serviciu
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group h-full"
            >
              <div className="card-hover overflow-hidden h-full flex flex-col">
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Social Links */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-2">
                      <a
                        href={member.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors duration-200"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                      <a
                        href={member.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors duration-200"
                      >
                        <Facebook className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Role Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center">
                      <member.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-accent font-medium">
                        {member.experience}
                      </div>
                    </div>
                  </div>

                  {/* Name & Role */}
                  <h3 className="text-xl font-serif font-semibold text-primary mb-2">
                    {member.name}
                  </h3>
                  <p className="text-accent font-medium mb-4">
                    {member.role}
                  </p>

                  {/* Description */}
                  <p className="text-neutral-600 text-sm leading-relaxed mb-4 flex-grow">
                    {member.description}
                  </p>

                  {/* Specialties */}
                  <div className="mt-auto">
                    <h4 className="text-sm font-semibold text-primary mb-2">
                      Specializări:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, specialtyIndex) => (
                        <span
                          key={specialtyIndex}
                          className="text-xs bg-neutral-100 text-neutral-600 px-2 py-1 rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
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
          className="text-center mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-12"
        >
          <h3 className="text-3xl font-serif font-light mb-4">
            Vrei să lucrezi cu un stylist anume?
          </h3>
          <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
            Poți specifica preferința ta la programare sau să ne contactezi pentru recomandări personalizate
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
              Sună pentru Consultație
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
