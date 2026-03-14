import type { Metadata } from 'next'
import Gallery from '@/components/Gallery'
import CTASection from '@/components/CTASection'
import listingData from '@/data/listingData.json'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Explore photos of Casa Charlie — terraces, bedrooms, the private pool, and panoramic Sardinian sea views.',
}

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Photography</p>
          <h1 className="font-serif text-display-lg text-ocean mb-4">Gallery</h1>
          <p className="text-stone max-w-lg text-sm leading-relaxed">
            Every corner of Casa Charlie is designed with care. Browse our gallery to discover the terraces, bedrooms, and the views that await you.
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
        title="Ready to see it in person?"
        subtitle="Book your stay and experience Casa Charlie for yourself."
      />
    </>
  )
}
