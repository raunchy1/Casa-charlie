import Link from 'next/link'
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react'

const footerLinks = [
  {
    title: 'The Villa',
    links: [
      { label: 'Overview', href: '/villa' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Amenities', href: '/amenities' },
      { label: 'Reviews', href: '/#reviews' },
    ],
  },
  {
    title: 'Sardinia',
    links: [
      { label: 'Explore', href: '/explore' },
      { label: 'Beaches', href: '/explore#beaches' },
      { label: 'Experiences', href: '/explore#experiences' },
      { label: 'Restaurants', href: '/explore#restaurants' },
    ],
  },
  {
    title: 'Bookings',
    links: [
      { label: 'Check Availability', href: '/availability' },
      { label: 'Book Direct', href: '/book' },
      { label: 'Book on Airbnb', href: 'https://www.airbnb.it/rooms/1618165671865799111', external: true },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-ocean text-sand">
      {/* Main Footer */}
      <div className="container-luxury py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="font-serif text-2xl text-sand block mb-4">
              Casa Charlie
            </Link>
            <p className="text-sand/70 text-sm leading-relaxed max-w-xs mb-8">
              A luxury Mediterranean villa in Costa Smeralda, Sardinia. Sea views, private pool, and the slow beauty of island life.
            </p>

            <div className="space-y-2 text-sm text-sand/70">
              <div className="flex items-center gap-3">
                <MapPin size={14} className="text-sunset flex-shrink-0" />
                <span>Porto Cervo, Costa Smeralda, Sardinia</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-sunset flex-shrink-0" />
                <a href="mailto:hello@casacharlie.it" className="hover:text-sand transition-colors">
                  hello@casacharlie.it
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-sunset flex-shrink-0" />
                <a href="tel:+39012345678" className="hover:text-sand transition-colors">
                  +39 012 345 678
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-sand/20 flex items-center justify-center text-sand/60 hover:text-sand hover:border-sand transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-sand/20 flex items-center justify-center text-sand/60 hover:text-sand hover:border-sand transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-medium tracking-widest uppercase text-sand/40 mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-sand/70 hover:text-sand transition-colors duration-200"
                      >
                        {link.label} ↗
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-sand/70 hover:text-sand transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-sand/10">
        <div className="container-luxury py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-sand/40">
            © {new Date().getFullYear()} Casa Charlie. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-sand/40">
            <Link href="/contact" className="hover:text-sand/70 transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-sand/70 transition-colors">Terms of Use</Link>
            <a
              href="https://www.airbnb.it/rooms/1618165671865799111"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sand/70 transition-colors"
            >
              View on Airbnb
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
