import type { Metadata } from 'next'
import Gallery from '@/components/Gallery'
import CTASection from '@/components/CTASection'
import listingData from '@/data/listingData.json'

export const metadata: Metadata = {
  title: 'Galleria',
  description: 'Esplora le foto di Casa Charlie — terrazzo, camere, BBQ e vista mare panoramica sulla Sardegna.',
}

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Fotografie</p>
          <h1 className="font-serif text-display-lg text-ocean mb-4">Galleria</h1>
          <p className="text-stone max-w-lg text-sm leading-relaxed">
            Ogni angolo di Casa Charlie è curato nei dettagli. Sfoglia la galleria per scoprire il terrazzo, le camere e le viste che ti aspettano.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="container-luxury">
          <Gallery images={listingData.images.gallery} variant="masonry" />
        </div>
      </section>

      <CTASection
        title="Vuoi vederla di persona?"
        subtitle="Prenota il tuo soggiorno e vivi Casa Charlie in prima persona."
      />
    </>
  )
}
