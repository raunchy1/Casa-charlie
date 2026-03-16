import Image from 'next/image'
import Link from 'next/link'

interface CTASectionProps {
  image?: string
  title?: string
  subtitle?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
}

export default function CTASection({
  image = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=85',
  title = 'Prenota la tua fuga in Sardegna',
  subtitle = 'Disponibilità limitata. Riserva le tue date prima che sia tardi.',
  primaryLabel = 'Verifica disponibilità',
  primaryHref = '/availability',
  secondaryLabel = 'Prenota su Airbnb',
  secondaryHref = 'https://www.airbnb.it/rooms/1618165671865799111',
}: CTASectionProps) {
  return (
    <section className="relative py-32 lg:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt="Sardinian coastline"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ocean/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-luxury text-center text-white">
        <div className="w-12 h-px bg-sunset mx-auto mb-8" />
        <h2 className="font-serif text-display-lg lg:text-display-xl text-white mb-6 text-balance">
          {title}
        </h2>
        <p className="text-white/70 text-lg max-w-lg mx-auto mb-12">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-ocean text-xs font-medium tracking-widest uppercase hover:bg-sand transition-colors duration-200"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && (
            <a
              href={secondaryHref}
              target={secondaryHref.startsWith('http') ? '_blank' : undefined}
              rel={secondaryHref.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center justify-center px-8 py-4 border border-white text-white text-xs font-medium tracking-widest uppercase hover:bg-white/10 transition-colors duration-200"
            >
              {secondaryLabel}
            </a>
          )}
        </div>

        {/* Trust indicators */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-16 text-white/50 text-xs tracking-widest uppercase">
          <div className="flex items-center gap-2">
            <span className="text-sunset">★★★★★</span>
            <span>4.97 rating</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/20" />
          <span>86 recensioni</span>
          <div className="hidden sm:block w-px h-4 bg-white/20" />
          <span>Superhost</span>
          <div className="hidden sm:block w-px h-4 bg-white/20" />
          <span>Minimo 3 notti</span>
        </div>
      </div>
    </section>
  )
}
