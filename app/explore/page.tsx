import type { Metadata } from 'next'
import Image from 'next/image'
import ExploreSardinia from '@/components/ExploreSardinia'
import CTASection from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Explore Sardinia',
  description: 'Discover Sardinia\'s finest beaches, local experiences, restaurants, and hidden gems near Casa Charlie in Costa Smeralda.',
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
          <p className="text-xs font-medium tracking-widest uppercase text-white/70 mb-3">Your destination</p>
          <h1 className="font-serif text-display-lg lg:text-display-xl text-white">Explore Sardinia</h1>
          <p className="text-white/80 text-lg mt-2 max-w-lg">
            Costa Smeralda and beyond — beaches, boats, wine, and wild nature.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <div className="max-w-3xl">
            <p className="text-stone leading-relaxed text-base">
              Sardinia is not just a destination — it&apos;s a state of mind. The Costa Smeralda combines some of the most spectacular coastline in Europe with a rich inland culture, authentic cuisine, and a pace of life that feels genuinely restorative. Casa Charlie sits at the center of it all, giving you access to world-famous beaches, hidden coves, local vineyards, and ancient ruins — all within a short drive.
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
                title: 'Getting Here',
                text: 'Fly into Olbia Costa Smeralda Airport (OLB), 25 minutes from the villa. Car hire is recommended.',
              },
              {
                title: 'Best Time to Visit',
                text: 'May–June and September–October offer perfect weather, fewer crowds, and lower prices. July–August is peak season.',
              },
              {
                title: 'Getting Around',
                text: 'A rental car gives you the most freedom. Many beaches are only accessible by a short drive or boat.',
              },
              {
                title: 'Local Currency',
                text: 'Euro (€). Cards accepted widely, but carry some cash for smaller markets and beach cafés.',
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
        title="Your Sardinian adventure starts here"
        subtitle="Book Casa Charlie and make Costa Smeralda your home base."
      />
    </>
  )
}
