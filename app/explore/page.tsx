import type { Metadata } from 'next'
import Image from 'next/image'
import ExploreSardinia from '@/components/ExploreSardinia'
import CTASection from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Esplora la Sardegna',
  description: 'Scopri le spiagge più belle della Sardegna, esperienze locali, ristoranti e luoghi nascosti vicino a Casa Charlie a Costa Rei.',
}

export default function ExplorePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[360px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=85"
            alt="Sardinia coastline"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 container-luxury pb-16">
          <p className="text-xs font-medium tracking-widest uppercase text-white/70 mb-3">La tua destinazione</p>
          <h1 className="font-serif text-display-lg lg:text-display-xl text-white">Esplora la Sardegna</h1>
          <p className="text-white/80 text-lg mt-2 max-w-lg">
            Costa Rei e dintorni — spiagge, gommoni, mare cristallino e natura selvaggia.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <div className="max-w-3xl">
            <p className="text-stone leading-relaxed text-base">
              La Sardegna non è solo una destinazione — è uno stato d&apos;animo. Costa Rei offre alcune delle coste più spettacolari d&apos;Europa, una cultura locale autentica, cucina genuina e un ritmo di vita davvero rigenerante. Casa Charlie è al centro di tutto: spiagge di sabbia bianca, calette nascoste, gite in barca e una natura incontaminata — tutto a portata di mano.
            </p>
          </div>
        </div>
      </section>

      {/* Explore Content */}
      <section className="py-24 lg:py-32">
        <div className="container-luxury">
          <ExploreSardinia />
        </div>
      </section>

      {/* Travel Tips */}
      <section className="bg-ocean py-16">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Come arrivare',
                text: 'Aeroporto di Cagliari-Elmas (CAG), circa 60 minuti dalla casa. Noleggio auto consigliato per massima libertà.',
              },
              {
                title: 'Periodo migliore',
                text: 'Maggio–Giugno e Settembre–Ottobre: clima perfetto, meno folla e prezzi più bassi. Luglio–Agosto è l\'alta stagione.',
              },
              {
                title: 'Spostarsi',
                text: 'A piedi per la spiaggia e i servizi, in auto per esplorare la costa. Noleggio gommoni in loco per le gite in mare.',
              },
              {
                title: 'Valuta locale',
                text: 'Euro (€). Carte accettate ovunque, ma tieni qualche contante per i mercatini e i chioschi in spiaggia.',
              },
            ].map(({ title, text }) => (
              <div key={title}>
                <div className="w-8 h-px bg-sunset mb-4" />
                <h3 className="font-medium text-sand text-sm mb-3">{title}</h3>
                <p className="text-sand/60 text-xs leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=85"
        title="La tua avventura sarda inizia qui"
        subtitle="Prenota Casa Charlie e fai di Costa Rei la tua base."
      />
    </>
  )
}
