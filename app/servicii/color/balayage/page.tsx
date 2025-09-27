import { Metadata } from 'next'
import ServiceDetail from '@/components/sections/ServiceDetail'

export const metadata: Metadata = {
  title: 'Balayage | MOJO The Hair Salon - București',
  description: 'Balayage profesional cu tehnică franceză pentru highlights naturale și durabile. Serviciu premium la MOJO The Hair Salon București.',
  keywords: 'balayage București, highlights naturale, color păr, tehnică franceză, colorare profesională',
  openGraph: {
    title: 'Balayage | MOJO The Hair Salon - București',
    description: 'Balayage profesional cu tehnică franceză pentru highlights naturale și durabile. Serviciu premium la MOJO The Hair Salon București.',
    images: ['/og-balayage.jpg'],
  },
}

const serviceData = {
  title: 'Balayage',
  category: 'Color',
  price: '400 RON',
  duration: '3 ore',
  description: 'Tehnică franceză pentru highlights naturale și durabile, care creează un efect de lumină naturală în păr.',
  longDescription: 'Balayage este o tehnică de colorare franceză care creează highlights foarte naturale și durabile. Spre deosebire de highlights-urile tradiționale, balayage-ul se aplică manual, per meșă, pentru a crea un efect de lumină naturală care pare că vine din soare. Această tehnică este perfectă pentru cei care doresc un look natural, elegant și ușor de întreținut.',
  idealFor: [
    'Persoane care doresc highlights naturale și durabile',
    'Clienți cu păr întunecat care vor să-l lumineze',
    'Cei care preferă un look elegant și sofisticat',
    'Persoane care nu pot veni la salon foarte des pentru întreținere'
  ],
  process: [
    'Consultanță și analiză a culorii actuale a părului',
    'Spălare și pregătirea părului pentru colorare',
    'Aplicarea produselor de protecție pe scalp',
    'Aplicarea manuală a culorii per meșă (balayage)',
    'Timp de așteptare pentru dezvoltarea culorii',
    'Clătirea și aplicarea tratamentelor de protecție',
    'Tăierea și styling-ul final'
  ],
  maintenance: [
    'Folosiți șampoane și balsamuri pentru păr colorat',
    'Aplicați tratamente de hidratare săptămânal',
    'Evitați expunerea prea lungă la soare',
    'Recomandăm o vizită la salon la fiecare 8-10 săptămâni'
  ],
  faqs: [
    {
      question: 'Cât durează un serviciu de Balayage?',
      answer: 'Un serviciu complet de Balayage durează aproximativ 3 ore, incluzând consultanța, aplicarea culorii, timpul de dezvoltare și styling-ul final.'
    },
    {
      question: 'Balayage-ul este dăunător pentru păr?',
      answer: 'Nu, balayage-ul este o tehnică mai blândă decât highlights-urile tradiționale, deoarece nu folosește folie și permite un control mai bun asupra procesului de colorare.'
    },
    {
      question: 'Cât de des trebuie să revin pentru întreținere?',
      answer: 'Balayage-ul este foarte durabil și poate fi întreținut la fiecare 8-10 săptămâni, în funcție de creșterea părului și de preferințele tale.'
    },
    {
      question: 'Pot face Balayage pe păr deja colorat?',
      answer: 'Da, dar este necesară o consultanță pentru a evalua starea actuală a părului și pentru a planifica procesul de colorare.'
    }
  ],
  images: [
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1594736797933-d0c29d4b8a6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  ]
}

export default function BalayagePage() {
  return <ServiceDetail service={serviceData} />
}
