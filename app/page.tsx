import Image from 'next/image'
import Link from 'next/link'
import { BedDouble, Bath, Users, Waves, Wifi, Wind, Sun, Eye } from 'lucide-react'
import Hero from '@/components/Hero'
import Gallery from '@/components/Gallery'
import ReviewCards from '@/components/ReviewCards'
import HostCard from '@/components/HostCard'
import CTASection from '@/components/CTASection'
import BookingWidget from '@/components/BookingWidget'
import listingData from '@/data/listingData.json'

const highlights = [
  { icon: BedDouble, label: `${listingData.rooms.bedrooms} Camere` },
  { icon: Bath, label: `${listingData.rooms.bathrooms} Bagno` },
  { icon: Users, label: `Fino a ${listingData.rooms.maxGuests} ospiti` },
  { icon: Waves, label: '300m dalla spiaggia' },
  { icon: Eye, label: 'Vista mare' },
  { icon: Wifi, label: 'WiFi dedicato' },
  { icon: Wind, label: 'Aria condizionata' },
  { icon: Sun, label: 'Terrazzo con BBQ' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Editorial Section */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Costa Rei, Sardegna</p>
              <h2 className="font-serif text-2xl sm:text-display-md lg:text-display-lg text-ocean mb-6 text-balance">
                La tua vacanza<br />all'insegna della tranquillità
              </h2>
              <div className="divider" />
              <p className="text-stone leading-relaxed mb-6">
                {listingData.description.short}
              </p>
              <p className="text-stone leading-relaxed mb-10 text-sm">
                Due camere, terrazzo con BBQ e vista mare spettacolare. A 300 metri la spiaggia di sabbia bianca di Rei Marina. La Sardegna come si deve vivere: lenta, bella, tutta per te.
              </p>
              <Link href="/villa" className="btn-primary">
                Scopri la villa
              </Link>
            </div>

            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={listingData.images.gallery[0].url}
                  alt="Casa Charlie terrace"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Floating card */}
              <div className="absolute bottom-4 left-4 sm:-bottom-6 sm:-left-6 bg-white shadow-luxury-lg p-4 sm:p-6 max-w-[170px] sm:max-w-[200px]">
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-2">Superhost</p>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-sunset text-xs">★</span>
                  ))}
                </div>
                <p className="font-serif text-lg text-ocean">{listingData.host.rating}</p>
                <p className="text-xs text-stone">{listingData.host.reviewCount} reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Highlights */}
      <section className="bg-white py-16 border-y border-sand-dark">
        <div className="container-luxury">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-0 divide-x divide-y sm:divide-y-0 divide-sand-dark">
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-3 py-8 px-4 text-center group">
                <Icon size={20} className="text-sunset" />
                <p className="text-xs text-ocean font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-3">Gli spazi</p>
              <h2 className="font-serif text-display-md text-ocean">Una casa da ricordare</h2>
            </div>
            <Link href="/gallery" className="btn-ghost hidden sm:flex text-sm">
              Galleria completa →
            </Link>
          </div>

          <Gallery images={listingData.images.gallery} variant="featured" />

          <div className="mt-6 sm:hidden">
            <Link href="/gallery" className="btn-outline w-full text-center">
              Vedi tutte le foto
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-ocean py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={listingData.images.gallery[3].url}
                    alt="Master bedroom"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden mt-8">
                  <Image
                    src={listingData.images.gallery[2].url}
                    alt="Pool"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden col-span-2">
                  <Image
                    src={listingData.images.gallery[4].url}
                    alt="Living room"
                    fill
                    className="object-cover"
                    sizes="50vw"
                  />
                </div>
              </div>
            </div>

            <div className="text-sand">
              <p className="text-xs font-medium tracking-widest uppercase text-sand/50 mb-4">La Casa</p>
              <h2 className="font-serif text-2xl sm:text-display-md text-sand mb-6">
                Pensata per vivere lentamente
              </h2>
              <div className="w-12 h-px bg-sunset mb-8" />
              <p className="text-sand/70 leading-relaxed mb-6 text-sm">
                {listingData.description.house}
              </p>
              <p className="text-sand/70 leading-relaxed mb-10 text-sm">
                {listingData.description.neighborhood}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/villa" className="inline-flex items-center justify-center px-6 py-3 bg-white text-ocean text-xs font-medium tracking-widest uppercase hover:bg-sand transition-colors duration-200">
                  Scopri la casa
                </Link>
                <Link href="/amenities" className="inline-flex items-center justify-center px-6 py-3 border border-sand/30 text-sand text-xs font-medium tracking-widest uppercase hover:border-sand hover:bg-sand/10 transition-colors duration-200">
                  Tutti i servizi
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Preview */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Cosa è incluso</p>
              <h2 className="font-serif text-2xl sm:text-display-md text-ocean mb-6">Tutto quello che ti serve</h2>
              <div className="divider" />
              <p className="text-stone text-sm leading-relaxed mb-8">
                Casa Charlie è dotata di tutto il necessario per una vacanza perfetta: WiFi dedicato, aria condizionata, cucina completamente attrezzata, BBQ sul terrazzo, lenzuola e asciugamani inclusi.
              </p>
              <Link href="/amenities" className="btn-primary">
                Tutti i servizi
              </Link>
            </div>

            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {listingData.amenities.slice(0, 9).map((amenity) => (
                  <div key={amenity.id} className="flex items-center gap-3 py-3 px-4 bg-white border border-sand-dark">
                    <span className="text-sunset text-xs">✓</span>
                    <span className="text-sm text-ocean">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-sand-dark py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-3">Recensioni degli ospiti</p>
              <h2 className="font-serif text-2xl sm:text-display-md text-ocean">
                Cosa dicono i nostri ospiti
              </h2>
              <div className="flex items-center gap-3 mt-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-sunset">★</span>
                  ))}
                </div>
                <span className="font-medium text-ocean">{listingData.host.rating}</span>
                <span className="text-stone text-sm">· {listingData.host.reviewCount} reviews</span>
              </div>
            </div>
          </div>

          <ReviewCards reviews={listingData.reviews} limit={6} />

          <div className="mt-10 text-center">
            <a
              href={listingData.airbnbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Leggi tutte le recensioni su Airbnb
            </a>
          </div>
        </div>
      </section>

      {/* Host Section */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Il tuo host</p>
              <h2 className="font-serif text-2xl sm:text-display-md text-ocean mb-6">Chi siamo</h2>
              <div className="divider" />
              <p className="text-stone text-sm leading-relaxed">
                Benvenuti a Casa Charlie! Siamo sempre disponibili per consigli su spiagge, ristoranti, gite in barca e tutto ciò che rende speciale una vacanza a Costa Rei. La nostra priorità è che vi sentiate a casa.
              </p>
            </div>
            <HostCard />
          </div>
        </div>
      </section>

      {/* Booking Widget */}
      <section className="bg-white py-16 border-y border-sand-dark">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-serif text-display-sm text-ocean mb-3">Verifica disponibilità</h2>
              <p className="text-stone text-sm">A partire da €{listingData.pricing.basePrice}/notte · minimo {listingData.pricing.minimumNights} notti</p>
            </div>
            <BookingWidget variant="inline" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  )
}
