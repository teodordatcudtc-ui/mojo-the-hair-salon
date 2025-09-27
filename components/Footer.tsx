import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, ArrowRight } from 'lucide-react'

const quickLinks = [
  { name: 'Servicii', href: '/servicii' },
  { name: 'Echipă', href: '/echipa' },
  { name: 'Portofoliu', href: '/portofoliu' },
  { name: 'Prețuri', href: '/preturi' },
  { name: 'Programări', href: '/programari' },
  { name: 'Despre', href: '/despre' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]


const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/mojothehairsalon/', icon: Instagram },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61556391118003', icon: Facebook },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white relative">
      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent/50"></div>
      
      {/* Main Footer Content */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Contact & Program */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-serif font-semibold mb-4">Contact & Program</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-neutral-200">
                      Șoseaua București–Ploiești 24–28<br />
                      București, 013694
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                  <a 
                    href="tel:+40749666649"
                    className="text-sm text-neutral-200 hover:text-accent transition-colors duration-200"
                  >
                    +40 749 666 649
                  </a>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                  <a 
                    href="mailto:contact@mojo-hair-salon.ro"
                    className="text-sm text-neutral-200 hover:text-accent transition-colors duration-200"
                  >
                    contact@mojo-hair-salon.ro
                  </a>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-white font-medium">
                    <p className="text-white/90">Luni - Vineri: 09:00 - 20:00</p>
                    <p className="text-white/90">Sâmbătă: 09:00 - 18:00</p>
                    <p className="text-white/90">Duminică: 10:00 - 16:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Linkuri */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-serif font-semibold mb-4">Linkuri Rapide</h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-200 hover:text-accent transition-colors duration-200 flex items-center group"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social & Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-serif font-semibold mb-4">Urmărește-ne</h3>
              <div className="flex space-x-4 mb-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-accent/20 rounded-full hover:bg-accent/30 transition-colors duration-200 group"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5 text-accent group-hover:scale-110 transition-transform duration-200" />
                  </a>
                ))}
              </div>
              
              <h4 className="text-lg font-serif font-semibold mb-3">Newsletter</h4>
              <p className="text-sm text-neutral-200 mb-4">
                Primește cele mai noi trenduri și oferte speciale
              </p>
              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="Adresa ta de email"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
                <input
                  type="text"
                  name="website"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="w-full bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors duration-200 font-medium"
                >
                  Abonează-te
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-white font-medium">
              <p className="text-white/90">&copy; {currentYear} MOJO The Hair Salon. Toate drepturile rezervate.</p>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <Link href="/politica-confidentialitate" className="text-neutral-200 hover:text-accent transition-colors duration-200">
                Politica de Confidențialitate
              </Link>
              <Link href="/termeni-si-conditii" className="text-neutral-200 hover:text-accent transition-colors duration-200">
                Termeni și Condiții
              </Link>
              <Link href="/cookies" className="text-neutral-200 hover:text-accent transition-colors duration-200">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
