'use client'

import Image from 'next/image'
import { ChevronDown, MapPin } from 'lucide-react'
import BookingWidget from './BookingWidget'
import listingData from '@/data/listingData.json'

export default function Hero() {
  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={listingData.images.hero}
          alt="Casa Charlie – Luxury Villa in Sardinia"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Location badge */}
        <div className="inline-flex items-center gap-2 text-white/80 text-xs tracking-widest uppercase mb-6 animate-fade-in">
          <MapPin size={12} />
          <span>{listingData.location.city}, {listingData.location.region}, {listingData.location.country}</span>
        </div>

        {/* Title */}
        <h1 className="hero-title text-white mb-4 animate-fade-up">
          {listingData.title}
        </h1>

        {/* Tagline */}
        <p className="text-white/85 text-lg sm:text-xl max-w-xl mx-auto mb-10 font-normal leading-relaxed tracking-wide animate-fade-up animate-delay-200">
          {listingData.tagline}
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-8 text-white/70 text-xs tracking-widest uppercase mb-12 animate-fade-up animate-delay-300">
          <div className="flex items-center gap-2">
            <span className="text-sunset font-medium text-base">{listingData.rooms.bedrooms}</span>
            <span>Camere</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/20" />
          <div className="flex items-center gap-2">
            <span className="text-sunset font-medium text-base">{listingData.rooms.bathrooms}</span>
            <span>Bagno</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/20" />
          <div className="flex items-center gap-2">
            <span className="text-sunset font-medium text-base">{listingData.rooms.maxGuests}</span>
            <span>Ospiti</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/20" />
          <div className="flex items-center gap-2">
            <span className="text-sunset font-medium text-base">★ {listingData.host.rating}</span>
            <span>Rating</span>
          </div>
        </div>
      </div>

      {/* Booking Widget */}
      <div className="relative z-10 w-full px-4 sm:px-6 max-w-4xl mx-auto animate-fade-up animate-delay-400">
        <BookingWidget variant="hero" />
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors duration-200 group"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Scopri</span>
        <ChevronDown size={18} className="animate-bounce" />
      </button>
    </section>
  )
}
