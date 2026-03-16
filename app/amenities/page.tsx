import type { Metadata } from 'next'
import Link from 'next/link'
import AmenityGrid from '@/components/AmenityGrid'
import CTASection from '@/components/CTASection'
import listingData from '@/data/listingData.json'

export const metadata: Metadata = {
  title: 'Servizi',
  description: 'Tutti i servizi inclusi a Casa Charlie — WiFi dedicato, macchina del caffè, aria condizionata, BBQ sul terrazzo e molto altro.',
}

export default function AmenitiesPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Cosa è incluso</p>
          <h1 className="font-serif text-2xl sm:text-display-lg text-ocean mb-4">Servizi</h1>
          <p className="text-stone max-w-xl text-sm leading-relaxed">
            Casa Charlie è completamente attrezzata per un soggiorno confortevole e senza pensieri. Dal terrazzo con BBQ alla macchina del caffè, ogni dettaglio è stato curato.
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
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Regole</p>
              <h2 className="font-serif text-xl sm:text-display-sm text-ocean mb-6">Regole della casa</h2>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">Check-in / Check-out</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>Check-in: dalle 15:00 alle 20:00</li>
                  <li>Check-out: entro le 11:00</li>
                  <li>Check-in autonomo con cassetta chiavi</li>
                  <li>Check-in anticipato/posticipato su richiesta</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">Durante il soggiorno</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>Non si fuma in casa</li>
                  <li>Niente feste o eventi</li>
                  <li>Animali domestici non ammessi</li>
                  <li>Silenzio: dalle 22:00 alle 08:00</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">Incluso nel soggiorno</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>Lenzuola e asciugamani</li>
                  <li>Pulizie settimanali su richiesta</li>
                  <li>Culla disponibile su richiesta</li>
                  <li>Racchette da tennis su richiesta</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">Cancellazione</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>Cancellazione flessibile fino a 7 giorni prima</li>
                  <li>Rimborso 50% fino a 3 giorni prima</li>
                  <li>Nessun rimborso entro 3 giorni dall&apos;arrivo</li>
                  <li>Assicurazione viaggio consigliata</li>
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
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Prezzi</p>
              <h2 className="font-serif text-xl sm:text-display-sm text-ocean mb-6">Tariffe</h2>
              <div className="divider" />
              <p className="text-stone text-sm leading-relaxed mb-8">
                Le tariffe variano in base alla stagione. Tutti i prezzi sono in Euro e includono le pulizie finali. Nessun costo nascosto.
              </p>
              <Link href="/book" className="btn-primary">
                Prenota le tue date
              </Link>
            </div>
            <div className="space-y-4">
              {listingData.pricing.seasonalPricing.map((season) => (
                <div key={season.season} className="flex items-center justify-between py-4 px-6 bg-white border border-sand-dark">
                  <div>
                    <p className="font-medium text-ocean text-sm">{season.season}</p>
                    <p className="text-xs text-stone mt-0.5">
                      {season.months.map(m => new Date(2024, m - 1).toLocaleString('it', { month: 'short' })).join(', ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-xl text-ocean">€{season.price}</p>
                    <p className="text-xs text-stone">per notte</p>
                  </div>
                </div>
              ))}
              <div className="py-4 px-6 bg-sand-dark border border-sand-dark">
                <div className="flex justify-between text-sm text-stone">
                  <span>Pulizie finali</span>
                  <span>€{listingData.pricing.cleaningFee}</span>
                </div>
                <div className="flex justify-between text-sm text-stone mt-2">
                  <span>Spese di servizio</span>
                  <span>€{listingData.pricing.serviceFee}</span>
                </div>
                <div className="flex justify-between text-sm text-ocean font-medium mt-3 pt-3 border-t border-sand">
                  <span>Soggiorno minimo</span>
                  <span>{listingData.pricing.minimumNights} notti</span>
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
