import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BedDouble, Bath, Users, Waves, MapPin } from 'lucide-react'
import BookingWidget from '@/components/BookingWidget'
import AmenityGrid from '@/components/AmenityGrid'
import CTASection from '@/components/CTASection'
import listingData from '@/data/listingData.json'

export const metadata: Metadata = {
  title: 'The Villa',
  description: `${listingData.rooms.bedrooms} bedrooms, ${listingData.rooms.bathrooms} bathrooms, private pool and panoramic sea views. Discover every detail of Casa Charlie.`,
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
          <h1 className="font-serif text-display-lg lg:text-display-xl text-white">{listingData.title}</h1>
          <p className="text-white/80 text-lg mt-2">{listingData.subtitle}</p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-sand-dark">
            {[
              { icon: BedDouble, value: listingData.rooms.bedrooms, label: 'Bedrooms' },
              { icon: Bath, value: listingData.rooms.bathrooms, label: 'Bathrooms' },
              { icon: Users, value: listingData.rooms.maxGuests, label: 'Max Guests' },
              { icon: Waves, value: '1', label: 'Private Pool' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-4 py-6 px-8">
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
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">The Villa</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">About Casa Charlie</h2>
                <div className="divider" />
                <div className="prose prose-sm text-stone space-y-4">
                  {listingData.description.full.split('\n\n').map((para, i) => (
                    <p key={i} className="leading-relaxed">{para}</p>
                  ))}
                </div>
              </div>

              {/* Bedrooms */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Sleeping arrangements</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">Bedrooms</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {listingData.rooms.bedroomDetails.map((room) => (
                    <div key={room.name} className="border border-sand-dark p-5">
                      <div className="w-8 h-8 bg-sand flex items-center justify-center mb-3">
                        <BedDouble size={16} className="text-sunset" />
                      </div>
                      <h4 className="font-medium text-ocean text-sm mb-1">{room.name}</h4>
                      <p className="text-xs text-stone mb-2">{room.bedType} bed · Floor {room.floor}</p>
                      <p className="text-xs text-stone leading-relaxed">{room.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Photos Grid */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">The spaces</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">Inside & Outside</h2>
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
                    View Full Gallery →
                  </Link>
                </div>
              </div>

              {/* Neighborhood */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Location</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">The Neighborhood</h2>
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
                  Exact address provided after booking confirmation.
                </p>
              </div>

              {/* Amenities Preview */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">What&apos;s included</p>
                <h2 className="font-serif text-display-sm text-ocean mb-6">Amenities</h2>
                <AmenityGrid amenities={listingData.amenities} variant="compact" showAll={true} />
                <div className="mt-6">
                  <Link href="/amenities" className="btn-outline text-sm">
                    View All Amenities →
                  </Link>
                </div>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div>
              <BookingWidget variant="sidebar" />

              <div className="mt-6 p-4 bg-sand border border-sand-dark text-center">
                <p className="text-xs text-stone mb-3">Also available via</p>
                <a
                  href={listingData.airbnbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium tracking-widest uppercase text-ocean hover:text-sunset transition-colors"
                >
                  Book on Airbnb →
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
