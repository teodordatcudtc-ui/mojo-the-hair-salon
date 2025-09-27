# 📸 Ghid pentru Pozele Site-ului MOJO

## 📁 Structura Foldere

```
public/images/
├── hero/           # Poze pentru secțiunea hero
├── services/       # Poze pentru servicii
├── team/           # Poze pentru echipă
├── portfolio/      # Poze pentru portofoliu
├── testimonials/   # Poze pentru testimoniale
├── brands/         # Logo-uri pentru branduri
├── blog/           # Poze pentru articole blog
└── about/          # Poze pentru pagina despre
```

## 🎯 Poze Necesare

### 1. **HERO** (`/public/images/hero/`)
- **`hero-main.jpg`** - Poza principală pentru hero (1920x1080px)
  - **Unde se folosește**: `components/sections/Hero.tsx` - fundalul principal
  - **Descriere**: Poza salonului sau o imagine atmosferică cu păr frumos

### 2. **SERVICII** (`/public/images/services/`)
- **`tunsori-styling.jpg`** - Pentru serviciul "Tunsori & Styling" (500x400px)
- **`color.jpg`** - Pentru serviciul "Color" (500x400px)  
- **`tratamente.jpg`** - Pentru serviciul "Tratamente Premium" (500x400px)
- **`nails.jpg`** - Pentru serviciul "Nails" (500x400px)

**Unde se folosesc**: `components/sections/ServicesPreview.tsx`

### 3. **ECHIPĂ** (`/public/images/team/`)
- **`ana-popescu.jpg`** - Ana Popescu (400x400px)
- **`mihai-ionescu.jpg`** - Mihai Ionescu (400x400px)
- **`elena-dumitrescu.jpg`** - Elena Dumitrescu (400x400px)
- **`cristina-marinescu.jpg`** - Cristina Marinescu (400x400px)
- **`alexandra-constantinescu.jpg`** - Alexandra Constantinescu (400x400px)
- **`andrei-popa.jpg`** - Andrei Popa (400x400px)

**Unde se folosesc**: `components/sections/TeamGrid.tsx`

### 4. **PORTOFOLIU** (`/public/images/portfolio/`)
- **`portfolio-1.jpg`** - Lucrări de tunsori (600x600px)
- **`portfolio-2.jpg`** - Lucrări de color (600x600px)
- **`portfolio-3.jpg`** - Lucrări de tratamente (600x600px)
- **`portfolio-4.jpg`** - Lucrări de nails (600x600px)
- **`portfolio-5.jpg`** - Lucrări diverse (600x600px)
- **`portfolio-6.jpg`** - Lucrări diverse (600x600px)
- **`portfolio-7.jpg`** - Lucrări diverse (600x600px)
- **`portfolio-8.jpg`** - Lucrări diverse (600x600px)
- **`portfolio-9.jpg`** - Lucrări diverse (600x600px)

**Unde se folosesc**: `components/sections/PortfolioGrid.tsx` și `components/sections/PortfolioPreview.tsx`

### 5. **TESTIMONIALE** (`/public/images/testimonials/`)
- **`client-1.jpg`** - Clientă 1 (150x150px)
- **`client-2.jpg`** - Client 2 (150x150px)
- **`client-3.jpg`** - Clientă 3 (150x150px)
- **`client-4.jpg`** - Clientă 4 (150x150px)
- **`client-5.jpg`** - Clientă 5 (150x150px)
- **`client-6.jpg`** - Client 6 (150x150px)

**Unde se folosesc**: `components/sections/Testimonials.tsx`

### 6. **BRANDURI** (`/public/images/brands/`)
- **`kerastase.png`** - Logo Kérastase (200x80px)
- **`kerasilk.png`** - Logo Kerasilk (200x80px)
- **`loreal.png`** - Logo L'Oréal (200x80px)
- **`schwarzkopf.png`** - Logo Schwarzkopf (200x80px)

**Unde se folosesc**: `components/sections/Brands.tsx`

### 7. **BLOG** (`/public/images/blog/`)
- **`ghid-ingerire-par-colorat.jpg`** - Pentru articolul despre îngrijirea părului colorat (1200x600px)
- **`blog-1.jpg`** - Pentru articolul 1 (600x400px)
- **`blog-2.jpg`** - Pentru articolul 2 (600x400px)
- **`blog-3.jpg`** - Pentru articolul 3 (600x400px)
- **`blog-4.jpg`** - Pentru articolul 4 (600x400px)
- **`blog-5.jpg`** - Pentru articolul 5 (600x400px)
- **`blog-6.jpg`** - Pentru articolul 6 (600x400px)

**Unde se folosesc**: `components/sections/BlogGrid.tsx` și `app/blog/ghid-ingerire-par-colorat/page.tsx`

### 8. **DESPRE** (`/public/images/about/`)
- **`salon-interior.jpg`** - Interiorul salonului (800x600px)
- **`salon-exterior.jpg`** - Exteriorul salonului (800x600px)

**Unde se folosesc**: `components/sections/AboutHero.tsx`

## 📋 Specificații Tehnice

### **Formate Acceptate:**
- **JPG/JPEG** - pentru fotografii
- **PNG** - pentru logo-uri cu fundal transparent
- **WebP** - pentru optimizare (opțional)

### **Dimensiuni Recomandate:**
- **Hero**: 1920x1080px (16:9)
- **Servicii**: 500x400px (5:4)
- **Echipă**: 400x400px (1:1)
- **Portofoliu**: 600x600px (1:1)
- **Testimoniale**: 150x150px (1:1)
- **Branduri**: 200x80px (5:2)
- **Blog**: 1200x600px (2:1)
- **Despre**: 800x600px (4:3)

### **Calitate:**
- **Rezoluție**: minim 72 DPI
- **Compresie**: optimizată pentru web
- **Dimensiune fișier**: sub 500KB per imagine

## 🔄 Cum să Înlocuiești Pozele

1. **Adaugă pozele** în folderele corespunzătoare cu numele exacte
2. **Verifică dimensiunile** conform specificațiilor
3. **Optimizează** pozele pentru web
4. **Testează** site-ul pentru a vedea cum arată

## 📝 Note Importante

- **Toate pozele** trebuie să fie de calitate profesională
- **Pozele pentru echipă** trebuie să fie consistente (același stil, lumină, fundal)
- **Pozele pentru portofoliu** trebuie să arate lucrările tale cele mai bune
- **Logo-urile brandurilor** trebuie să fie oficiale și de calitate înaltă
- **Pozele pentru blog** trebuie să fie relevante pentru conținutul articolelor

## 🎨 Stilul Recomandat

- **Culori**: Paleta site-ului (#3d422b verde, #eab14c auriu)
- **Stil**: Modern, elegant, premium
- **Lumină**: Naturală, caldă
- **Compoziție**: Curată, profesională
- **Calitate**: Înaltă, clară, fără pixelizare
