import { Metadata } from 'next'
import ServiceDetail from '@/components/sections/ServiceDetail'

export const metadata: Metadata = {
  title: 'Mid Fade Masculin | MOJO The Hair Salon - București',
  description: 'Tunsori Mid Fade masculină modernă cu tranziție perfectă între lungimi. Serviciu profesional la MOJO The Hair Salon București.',
  keywords: 'mid fade București, tunsori masculin, fade haircut, barber București',
  openGraph: {
    title: 'Mid Fade Masculin | MOJO The Hair Salon - București',
    description: 'Tunsori Mid Fade masculină modernă cu tranziție perfectă între lungimi. Serviciu profesional la MOJO The Hair Salon București.',
    images: ['/og-mid-fade.jpg'],
  },
}

const serviceData = {
  title: 'Mid Fade Masculin',
  category: 'Tunsori & Styling',
  price: '80 RON',
  duration: '45 minute',
  description: 'Tunsori modernă cu tranziție perfectă între lungimi, ideală pentru un look profesional și elegant.',
  longDescription: 'Mid Fade este o tehnică de tunsori care creează o tranziție graduală și naturală între lungimile de păr. Această tehnică este perfectă pentru bărbații care doresc un look modern, curat și ușor de întreținut.',
  idealFor: [
    'Bărbați care doresc un look modern și profesional',
    'Persoane cu păr gros și dens',
    'Clienți care preferă un stil clasic dar actualizat',
    'Profesioniști care au nevoie de un look curat pentru muncă'
  ],
  process: [
    'Consultanță și analiză a formei feței',
    'Spălare și pregătirea părului',
    'Tăierea părului pe vârf cu lungimea dorită',
    'Crearea tranziției fade pe părțile laterale',
    'Detalizarea și finisarea tăieturii',
    'Styling și fixare cu produse profesionale'
  ],
  maintenance: [
    'Recomandăm o vizită la salon la fiecare 3-4 săptămâni',
    'Folosiți șampon și balsam de calitate',
    'Aplicați produse de styling pentru a menține forma',
    'Evitați spălarea prea frecventă a părului'
  ],
  faqs: [
    {
      question: 'Cât durează o tunsori Mid Fade?',
      answer: 'O tunsori Mid Fade durează aproximativ 45 de minute, incluzând consultanța, tăierea și styling-ul final.'
    },
    {
      question: 'Cât de des trebuie să revin pentru întreținere?',
      answer: 'Pentru a menține forma perfectă, recomandăm o vizită la salon la fiecare 3-4 săptămâni.'
    },
    {
      question: 'Mid Fade este potrivit pentru toate tipurile de păr?',
      answer: 'Da, Mid Fade poate fi adaptat pentru toate tipurile de păr, de la păr fin la păr foarte gros.'
    },
    {
      question: 'Pot alege lungimea părului pe vârf?',
      answer: 'Absolut! Vom discuta împreună lungimea ideală în funcție de forma feței și preferințele tale.'
    }
  ],
  images: [
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  ]
}

export default function MidFadePage() {
  return <ServiceDetail service={serviceData} />
}
