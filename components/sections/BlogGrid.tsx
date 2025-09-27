'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, User, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const blogPosts = [
  {
    id: 1,
    title: 'Ghidul Complet pentru Îngrijirea Părului Colorat',
    excerpt: 'Află cum să îți menții părul colorat sănătos și strălucitor cu aceste sfaturi profesionale.',
    category: 'Tratamente',
    readTime: '5 min',
    date: '15 Ianuarie 2024',
    author: 'Ana Popescu',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    featured: true,
    slug: 'ghid-ingerire-par-colorat'
  },
  {
    id: 2,
    title: 'Tendințele de Color 2024: Ce Culori vor fi la Modă',
    excerpt: 'Descoperă cele mai noi tendințe de color pentru 2024 și cum să le adaptezi pentru stilul tău.',
    category: 'Color',
    readTime: '7 min',
    date: '12 Ianuarie 2024',
    author: 'Elena Dumitrescu',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    featured: false,
    slug: 'tendinte-color-2024'
  },
  {
    id: 3,
    title: 'Mid Fade: Tunsori Masculină Modernă și Elegantă',
    excerpt: 'Totul despre mid fade - de la istoric la tehnici moderne și cum să îl întreții acasă.',
    category: 'Tunsori',
    readTime: '6 min',
    date: '10 Ianuarie 2024',
    author: 'Mihai Ionescu',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    featured: false,
    slug: 'mid-fade-tunsori-masculina'
  },
  {
    id: 4,
    title: 'Nail Art pentru Începători: Ghid Pas cu Pas',
    excerpt: 'Învață cum să îți faci nail art acasă cu aceste tehnici simple și eficiente.',
    category: 'Nails',
    readTime: '8 min',
    date: '8 Ianuarie 2024',
    author: 'Alexandra Constantinescu',
    image: 'https://images.unsplash.com/photo-1604654891980-b6b8b0b8b8b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    featured: false,
    slug: 'nail-art-pentru-incepatori'
  },
  {
    id: 5,
    title: 'Balayage vs Highlights: Care este Diferența?',
    excerpt: 'Comparația completă între balayage și highlights pentru a alege cea mai bună opțiune pentru tine.',
    category: 'Color',
    readTime: '6 min',
    date: '5 Ianuarie 2024',
    author: 'Elena Dumitrescu',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    featured: false,
    slug: 'balayage-vs-highlights'
  },
  {
    id: 6,
    title: 'Tratamente Kérastase: Beneficii și Aplicație',
    excerpt: 'Descoperă beneficiile tratamentelor Kérastase și cum să le aplici corect pentru rezultate optime.',
    category: 'Tratamente',
    readTime: '9 min',
    date: '3 Ianuarie 2024',
    author: 'Cristina Marinescu',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    featured: false,
    slug: 'tratamente-kerastase-beneficii'
  }
]

export default function BlogGrid() {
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
            Articole <span className="text-gradient">Recente</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Sfaturi profesionale, ghiduri detaliate și cele mai noi tendințe din lumea frumuseții
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group h-full"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 overflow-hidden h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                  {post.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                        Recomandat
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-serif font-semibold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                    {post.title}
                  </h3>
                  
                  <p className="text-neutral-600 mb-4 leading-relaxed text-sm flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-sm text-neutral-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Read More */}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-accent font-medium hover:text-primary transition-colors duration-200 group-hover:translate-x-2 transition-transform duration-300"
                  >
                    <span>Citește articolul</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="btn-primary">
            Încarcă Mai Multe Articole
          </button>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-12"
        >
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-3xl font-serif font-light text-primary mb-4">
              Abonează-te la Newsletter
            </h3>
            <p className="text-lg text-neutral-600 mb-8">
              Primește cele mai noi articole, sfaturi și oferte speciale direct în inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              />
              <button className="btn-primary">
                Abonează-te
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
