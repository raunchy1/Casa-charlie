import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BedDouble, Bath, Users, Waves, MapPin } from 'lucide-react'
import BookingWidget from '@/components/BookingWidget'
import AmenityGrid from '@/components/AmenityGrid'
import CTASection from '@/components/CTASection'
import listingData from '@/data/listingData.json'

export const metadata: Metadata = {
  title: 'La Casa',
  description: `${listingData.rooms.bedrooms} camere, ${listingData.rooms.bathrooms} bagno, terrazzo con BBQ e vista mare panoramica. Scopri ogni dettaglio di Casa Charlie.`,
}

export default function VillaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={listingData.images.gallery[1].url}
            alt="Casa Charlie exterior"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 container-luxury pb-16">
          <div className="flex items-center gap-2 text-white/70 text-xs tracking-widest uppercase mb-3">
            <MapPin size={12} />
            <span>{listingData.location.city}, {listingData.location.region}</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-display-lg lg:text-display-xl text-white">{listingData.title}</h1>
          <p className="text-white/80 text-sm sm:text-lg mt-2">{listingData.subtitle}</p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-sand-dark">
            {[
              { icon: BedDouble, value: listingData.rooms.bedrooms, label: 'Camere' },
              { icon: Bath, value: listingData.rooms.bathrooms, label: 'Bagno' },
              { icon: Users, value: listingData.rooms.maxGuests, label: 'Ospiti max' },
              { icon: Waves, value: '300m', label: 'Dalla spiaggia' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3 py-4 px-4 sm:py-6 sm:px-8">
                <Icon size={20} className="text-sunset flex-shrink-0" />
                <div>
                  <p className="font-serif text-2xl text-ocean leading-none">{value}</p>
                  <p className="text-xs text-stone mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 lg:py-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Description */}
            <div className="lg:col-span-2 space-y-12">
              {/* About */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">La Casa</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">Casa Charlie</h2>
                <div className="divider" />
                <div className="prose prose-sm text-stone space-y-4">
                  {listingData.description.full.split('\n\n').map((para, i) => (
                    <p key={i} className="leading-relaxed">{para}</p>
                  ))}
                </div>
              </div>

              {/* Bedrooms */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Sistemazione notte</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">Camere</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {listingData.rooms.bedroomDetails.map((room) => (
                    <div key={room.name} className="border border-sand-dark p-5">
                      <div className="w-8 h-8 bg-sand flex items-center justify-center mb-3">
                        <BedDouble size={16} className="text-sunset" />
                      </div>
                      <h4 className="font-medium text-ocean text-sm mb-1">{room.name}</h4>
                      <p className="text-xs text-stone mb-2">{room.bedType} · Piano {room.floor}</p>
                      <p className="text-xs text-stone leading-relaxed">{room.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Photos Grid */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Gli spazi</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">Interno ed esterno</h2>
                <div className="grid grid-cols-2 gap-3">
                  {listingData.images.gallery.slice(0, 6).map((image) => (
                    <div key={image.id} className="relative aspect-[4/3] overflow-hidden group">
                      <Image
                        src={image.url}
                        alt={image.alt}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 33vw"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <Link href="/gallery" className="btn-outline text-sm">
                    Galleria completa →
                  </Link>
                </div>
              </div>

              {/* Neighborhood */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Posizione</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">Il quartiere</h2>
                <div className="divider" />
                <p className="text-stone text-sm leading-relaxed mb-6">{listingData.description.neighborhood}</p>
                <div className="relative aspect-video bg-sand-dark overflow-hidden">
                  <iframe
                    src={`https://maps.google.com/maps?q=${listingData.location.coordinates.lat},${listingData.location.coordinates.lng}&z=13&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    title="Villa location"
                  />
                </div>
                <p className="text-xs text-stone mt-3">
                  L&apos;indirizzo esatto viene fornito dopo la conferma della prenotazione.
                </p>
              </div>

              {/* Amenities Preview */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Cosa è incluso</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">Servizi</h2>
                <AmenityGrid amenities={listingData.amenities} variant="compact" showAll={true} />
                <div className="mt-6">
                  <Link href="/amenities" className="btn-outline text-sm">
                    Tutti i servizi →
                  </Link>
                </div>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div>
              <BookingWidget variant="sidebar" />

              <div className="mt-6 p-4 bg-sand border border-sand-dark text-center">
                <p className="text-xs text-stone mb-3">Disponibile anche su</p>
                <a
                  href={listingData.airbnbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium tracking-widest uppercase text-ocean hover:text-sunset transition-colors"
                >
                  Prenota su Airbnb →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
