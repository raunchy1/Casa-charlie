import type { Metadata } from 'next'
import Link from 'next/link'
import AmenityGrid from '@/components/AmenityGrid'
import CTASection from '@/components/CTASection'
import listingData from '@/data/listingData.json'

export const metadata: Metadata = {
  title: 'Amenities',
  description: 'Every amenity included at Casa Charlie — private pool, high-speed WiFi, espresso machine, air conditioning, and much more.',
}

export default function AmenitiesPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">What&apos;s included</p>
          <h1 className="font-serif text-display-lg text-ocean mb-4">Amenities</h1>
          <p className="text-stone max-w-xl text-sm leading-relaxed">
            Casa Charlie is fully equipped for a seamless, luxurious stay. From the private pool to the espresso machine, every detail has been considered.
          </p>
        </div>
      </section>

      {/* Amenity Grid */}
      <section className="py-24">
        <div className="container-luxury">
          <AmenityGrid amenities={listingData.amenities} variant="grid" showAll={true} />
        </div>
      </section>

      {/* House Rules */}
      <section className="bg-white py-16 border-y border-sand-dark">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Policies</p>
              <h2 className="font-serif text-display-sm text-ocean mb-6">House Rules</h2>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">Check-in / Check-out</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>Check-in: 3:00 PM – 8:00 PM</li>
                  <li>Check-out: by 11:00 AM</li>
                  <li>Self check-in with key box</li>
                  <li>Early/late check-in available on request</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">During your stay</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>No smoking indoors</li>
                  <li>No parties or events</li>
                  <li>Pets welcome (on request)</li>
                  <li>Quiet hours: 10 PM – 8 AM</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">Included in your stay</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>Bed linen and towels</li>
                  <li>Pool towels</li>
                  <li>Welcome kit with local provisions</li>
                  <li>Restaurant recommendations guide</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">Cancellation</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>Flexible cancellation up to 7 days before arrival</li>
                  <li>50% refund up to 3 days before</li>
                  <li>No refund within 3 days of arrival</li>
                  <li>Travel insurance recommended</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Pricing</p>
              <h2 className="font-serif text-display-sm text-ocean mb-6">Rates & Fees</h2>
              <div className="divider" />
              <p className="text-stone text-sm leading-relaxed mb-8">
                Rates vary by season. All prices are in Euros and include final cleaning. No hidden fees.
              </p>
              <Link href="/book" className="btn-primary">
                Book Your Dates
              </Link>
            </div>
            <div className="space-y-4">
              {listingData.pricing.seasonalPricing.map((season) => (
                <div key={season.season} className="flex items-center justify-between py-4 px-6 bg-white border border-sand-dark">
                  <div>
                    <p className="font-medium text-ocean text-sm">{season.season}</p>
                    <p className="text-xs text-stone mt-0.5">
                      {season.months.map(m => new Date(2024, m - 1).toLocaleString('en', { month: 'short' })).join(', ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-xl text-ocean">€{season.price}</p>
                    <p className="text-xs text-stone">per night</p>
                  </div>
                </div>
              ))}
              <div className="py-4 px-6 bg-sand-dark border border-sand-dark">
                <div className="flex justify-between text-sm text-stone">
                  <span>Cleaning fee</span>
                  <span>€{listingData.pricing.cleaningFee}</span>
                </div>
                <div className="flex justify-between text-sm text-stone mt-2">
                  <span>Service fee</span>
                  <span>€{listingData.pricing.serviceFee}</span>
                </div>
                <div className="flex justify-between text-sm text-ocean font-medium mt-3 pt-3 border-t border-sand">
                  <span>Minimum stay</span>
                  <span>{listingData.pricing.minimumNights} nights</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
