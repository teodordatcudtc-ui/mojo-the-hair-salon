# MOJO The Hair Salon - Website

Website modern și premium pentru salonul de coafură MOJO din București.

## 🎨 Design & Branding

- **Nume brand**: MOJO The Hair Salon
- **Ton**: modern, premium, rafinat
- **Paletă cromatică**:
  - Verde elegant (primar): #3d422b
  - Auriu cald (secundar/accent): #eab14c
  - Neutre: alb pur #FFFFFF, gri antracit #1c1c1c
- **Motto**: "La MOJO pleci de fiecare dată cu magia în păr."

## 🚀 Tehnologii

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animații**: Framer Motion
- **Icoane**: Lucide React
- **Tipografie**: Inter (sans-serif), Cormorant Garamond (serif)
- **Limbaj**: TypeScript

## 📱 Pagini & Funcționalități

### Pagini Principale
- **Acasă** (`/`) - Hero, servicii, portofoliu, testimoniale
- **Servicii** (`/servicii`) - Categorii și servicii detaliate
- **Echipă** (`/echipa`) - Profiluri stylisti
- **Portofoliu** (`/portofoliu`) - Galerie foto/video cu filtre
- **Prețuri** (`/preturi`) - Lista prețurilor cu filtre
- **Programări** (`/programari`) - Formular de rezervare
- **Despre** (`/despre`) - Povestea salonului
- **Blog** (`/blog`) - Articole educaționale
- **Contact** (`/contact`) - Informații și hartă

### Servicii Detaliate
- **Tunsori & Styling**: Mid Fade, Bob, Asimetrice, Styling
- **Color**: Balayage, Highlights, Corecții, Ombré
- **Tratamente Premium**: Kérastase, Kerasilk, Scalp, Reparare
- **Nails**: Manichiură, Gel, Pedichiură, Nail Art

## 🎯 Caracteristici

### UX/UI
- Design responsive (mobile-first)
- Animații subtile și elegante
- Micro-interacțiuni (hover effects, transitions)
- Preloader cu efect sheen
- Header sticky cu navigație animată

### SEO & Performance
- Schema.org JSON-LD (HairSalon, Service, FAQ)
- Meta tags complete pentru fiecare pagină
- Sitemap.xml și robots.txt
- Optimizare imagini (WebP, AVIF)
- Lazy loading și code splitting
- Lighthouse score 90+

### Accesibilitate
- Contrast verificat
- Focus states vizibile
- Aria-labels pentru navigație
- Skip-to-content
- Keyboard navigation

## 🛠 Instalare & Rulare

```bash
# Instalare dependențe
npm install

# Rulare în mod development
npm run dev

# Build pentru producție
npm run build

# Rulare build-ul de producție
npm start

# Linting
npm run lint
```

## 📁 Structura Proiectului

```
├── app/                    # App Router (Next.js 14)
│   ├── globals.css        # Stiluri globale
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Pagina acasă
│   ├── sitemap.ts         # Sitemap generat
│   ├── robots.ts          # Robots.txt
│   ├── manifest.ts        # PWA manifest
│   └── [pagini]/          # Pagini individuale
├── components/            # Componente React
│   ├── Header.tsx         # Header cu navigație
│   ├── Footer.tsx         # Footer cu linkuri
│   ├── Preloader.tsx      # Preloader cu animație
│   └── sections/          # Secțiuni de pagini
├── public/               # Fișiere statice
├── tailwind.config.js    # Configurare Tailwind
├── next.config.js        # Configurare Next.js
└── package.json          # Dependențe
```

## 🎨 Componente Principale

### Layout
- `Header` - Navigație sticky cu animații
- `Footer` - Linkuri, contact, newsletter
- `Preloader` - Animație de încărcare

### Secțiuni
- `Hero` - Secțiunea principală cu CTA
- `ServicesPreview` - Preview servicii cu carduri
- `PortfolioPreview` - Galerie cu filtre
- `Testimonials` - Testimoniale clienți
- `TeamGrid` - Echipă cu profiluri
- `PricesTable` - Tabel prețuri cu filtre
- `BookingForm` - Formular rezervare
- `ContactForm` - Formular contact

## 📞 Informații Contact

- **Adresă**: Șoseaua București–Ploiești 24–28, București, 013694
- **Telefon**: +40 749 666 649
- **Email**: contact@mojo-hair-salon.ro
- **Program**: L-V: 09:00-20:00 | S: 09:00-18:00 | D: 10:00-16:00

## 🔧 Configurare Producție

1. Actualizează URL-ul în `next.config.js`
2. Configurează variabilele de mediu
3. Actualizează sitemap-ul cu URL-ul real
4. Testează toate formularele
5. Optimizează imaginile
6. Configurează analytics și tracking

## 📈 SEO Features

- Schema.org markup pentru salon
- Meta tags complete
- Open Graph și Twitter Cards
- Sitemap XML generat automat
- Robots.txt configurat
- URL-uri SEO-friendly
- Breadcrumbs
- FAQ schema

## 🎯 Performance

- Next.js 14 cu App Router
- Tailwind CSS pentru styling optim
- Framer Motion pentru animații performante
- Imagini optimizate (WebP, AVIF)
- Code splitting automat
- Lazy loading
- Font optimization

---

**Dezvoltat cu ❤️ pentru MOJO The Hair Salon**
