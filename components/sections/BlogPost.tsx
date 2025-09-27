'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, User, ArrowLeft, Share2 } from 'lucide-react'
import Link from 'next/link'

interface BlogPostProps {
  post: {
    title: string
    excerpt: string
    author: string
    date: string
    readTime: string
    category: string
    image: string
    content: string
  }
}

export default function BlogPost({ post }: BlogPostProps) {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 via-neutral-50 to-accent/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            {/* Back Button */}
            <Link
              href="/blog"
              className="inline-flex items-center text-primary hover:text-accent transition-colors duration-200 mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              <span>Înapoi la Blog</span>
            </Link>

            {/* Category */}
            <div className="mb-4">
              <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-serif font-light mb-6 text-primary">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-500 mb-8">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime} citire</span>
              </div>
              <button className="flex items-center space-x-2 text-accent hover:text-primary transition-colors duration-200">
                <Share2 className="w-4 h-4" />
                <span>Distribuie</span>
              </button>
            </div>

            {/* Featured Image */}
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="prose prose-lg max-w-none">
              <div 
                dangerouslySetInnerHTML={{ 
                  __html: post.content
                    .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-serif font-semibold text-primary mb-6">$1</h1>')
                    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-serif font-semibold text-primary mb-4 mt-8">$1</h2>')
                    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-serif font-semibold text-primary mb-3 mt-6">$1</h3>')
                    .replace(/^#### (.*$)/gim, '<h4 class="text-lg font-serif font-semibold text-primary mb-2 mt-4">$1</h4>')
                    .replace(/^\*\* (.*$)/gim, '<p class="text-lg font-medium text-primary mb-4">$1</p>')
                    .replace(/^- (.*$)/gim, '<li class="text-neutral-600 mb-2">$1</li>')
                    .replace(/^- ❌ (.*$)/gim, '<li class="text-red-600 mb-2">❌ $1</li>')
                    .replace(/^- ✅ (.*$)/gim, '<li class="text-green-600 mb-2">✅ $1</li>')
                    .replace(/\n\n/g, '</p><p class="text-neutral-600 leading-relaxed mb-4">')
                    .replace(/^(?!<[h|l])/gm, '<p class="text-neutral-600 leading-relaxed mb-4">')
                    .replace(/<p class="text-neutral-600 leading-relaxed mb-4"><\/p>/g, '')
                }}
              />
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-8 text-center"
            >
              <h3 className="text-2xl font-serif font-semibold text-primary mb-4">
                Ai Întrebări despre Îngrijirea Părului?
              </h3>
              <p className="text-lg text-neutral-600 mb-6">
                Echipa noastră de experți este aici să te ajute cu sfaturi personalizate
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/programari"
                  className="btn-primary"
                >
                  Programează Consultație
                </Link>
                <Link
                  href="/contact"
                  className="btn-secondary"
                >
                  Contactează-ne
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
