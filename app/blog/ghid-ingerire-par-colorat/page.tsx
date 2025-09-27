import { Metadata } from 'next'
import BlogPost from '@/components/sections/BlogPost'

export const metadata: Metadata = {
  title: 'Ghidul Complet pentru Îngrijirea Părului Colorat | MOJO Blog',
  description: 'Află cum să îți menții părul colorat sănătos și strălucitor cu aceste sfaturi profesionale de la echipa MOJO.',
  keywords: 'îngrijire păr colorat, sfaturi păr, balayage, highlights, tratamente păr',
  openGraph: {
    title: 'Ghidul Complet pentru Îngrijirea Părului Colorat | MOJO Blog',
    description: 'Află cum să îți menții părul colorat sănătos și strălucitor cu aceste sfaturi profesionale de la echipa MOJO.',
    images: ['/blog/ghid-ingerire-par-colorat.jpg'],
  },
}

const postData = {
  title: 'Ghidul Complet pentru Îngrijirea Părului Colorat',
  excerpt: 'Află cum să îți menții părul colorat sănătos și strălucitor cu aceste sfaturi profesionale de la echipa MOJO.',
  author: 'Ana Popescu',
  date: '15 Ianuarie 2024',
  readTime: '5 min',
  category: 'Tratamente',
  image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  content: `
# Ghidul Complet pentru Îngrijirea Părului Colorat

Părul colorat necesită o îngrijire specială pentru a menține strălucirea și sănătatea culorii. Iată sfaturile noastre profesionale pentru a-ți păstra părul colorat în perfectă stare.

## 1. Alegerea Șamponului Potrivit

### Șampoane pentru Păr Colorat
- **Sulfate-free**: Evită șampoanele cu sulfați care pot spăla culoarea
- **pH neutru**: Menține echilibrul natural al scalpului
- **Proteine hidratante**: Pentru a repara structura părului

### Produse Recomandate
- Kérastase Chroma Absolu
- L'Oréal Professionnel Vitamino Color
- Schwarzkopf BC Color Freeze

## 2. Rutina de Spălare Corectă

### Frecvența Spălării
- **Părul colorat**: Maximum 2-3 ori pe săptămână
- **Părul foarte colorat**: 1-2 ori pe săptămână
- **Părul tratat cu keratină**: 1 dată pe săptămână

### Tehnica de Spălare
1. **Pregătirea**: Înmoaie părul cu apă călduță
2. **Șamponul**: Aplică o cantitate mică, masaj ușor
3. **Clătirea**: Apă călduță, nu fierbinte
4. **Balsamul**: Aplică pe lungime, nu pe rădăcină

## 3. Tratamente de Hidratare

### Tratamente Săptămânale
- **Măști hidratante**: O dată pe săptămână
- **Tratamente cu uleiuri**: Pentru părul foarte uscat
- **Tratamente cu proteine**: Pentru părul deteriorat

### Produse de Acasă
- **Ulei de cocos**: Pentru hidratare profundă
- **Măști cu avocado**: Pentru părul uscat
- **Tratamente cu miere**: Pentru strălucire naturală

## 4. Protecția împotriva Factorilor Externi

### Protecția Solară
- **Spray-uri cu SPF**: Pentru părul expus la soare
- **Pălării**: Pentru protecție maximă
- **Produse cu filtre UV**: Încorporate în rutina zilnică

### Protecția Termică
- **Seruri termice**: Înainte de folosirea plitei
- **Temperatura moderată**: Nu depăși 180°C
- **Produse cu protecție termică**: Pentru styling zilnic

## 5. Alimentația și Sănătatea Părului

### Vitamine Esențiale
- **Biotina**: Pentru creșterea sănătoasă
- **Vitamina E**: Pentru hidratare
- **Omega-3**: Pentru strălucire naturală

### Alimente Benefice
- **Pește gras**: Somon, sardine
- **Nuci și semințe**: Pentru proteine
- **Verdețuri**: Pentru vitamine și minerale

## 6. Greșeli de Evitat

### Ce NU Să Faci
- ❌ Spălarea prea frecventă
- ❌ Folosirea șampoanelor cu sulfați
- ❌ Exposiția prea lungă la soare
- ❌ Folosirea plitei fără protecție termică
- ❌ Tratamentele cu clor fără protecție

## 7. Când să Mergi la Salon

### Semne că Ai Nevoie de Tratament
- Părul devine uscat și fără viață
- Culoarea se estompează rapid
- Părul devine poros și greu de coafat
- Apar vârfurile despicate

### Tratamente Recomandate
- **Tratament Kérastase**: Pentru regenerare profundă
- **Tratament cu uleiuri**: Pentru hidratare maximă
- **Tratament cu proteine**: Pentru repararea structurii

## Concluzie

Îngrijirea corectă a părului colorat necesită răbdare și constanță. Urmând aceste sfaturi, vei putea menține părul colorat sănătos și strălucitor mult mai mult timp.

Pentru consultanță personalizată sau tratamente profesionale, programează-te la MOJO The Hair Salon!
  `
}

export default function GhidIngerireParColoratPage() {
  return <BlogPost post={postData} />
}
