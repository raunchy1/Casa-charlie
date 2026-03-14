'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Mail, Phone, MapPin, Clock, Check } from 'lucide-react'
import listingData from '@/data/listingData.json'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = 'Required'
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) errs.email = 'Valid email required'
    if (!form.message.trim()) errs.message = 'Required'
    return errs
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSubmitted(true)
  }

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Get in touch</p>
          <h1 className="font-serif text-display-lg text-ocean mb-4">Contact</h1>
          <p className="text-stone max-w-lg text-sm leading-relaxed">
            Have a question about Casa Charlie or want to arrange a booking? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail size={16} className="text-sunset mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone mb-0.5">Email</p>
                        <a href="mailto:hello@casacharlie.it" className="text-sm text-ocean hover:text-sunset transition-colors">
                          hello@casacharlie.it
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone size={16} className="text-sunset mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone mb-0.5">Phone / WhatsApp</p>
                        <a href="tel:+39012345678" className="text-sm text-ocean hover:text-sunset transition-colors">
                          +39 012 345 678
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin size={16} className="text-sunset mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone mb-0.5">Location</p>
                        <p className="text-sm text-ocean">{listingData.location.city}, {listingData.location.region}, {listingData.location.country}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock size={16} className="text-sunset mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone mb-0.5">Response Time</p>
                        <p className="text-sm text-ocean">{listingData.host.responseTime}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Host Card */}
                <div className="border border-sand-dark p-5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={listingData.host.avatar}
                        alt={listingData.host.name}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-ocean text-sm">{listingData.host.name}</p>
                      <p className="text-xs text-stone">Your host · Superhost</p>
                    </div>
                  </div>
                  <p className="text-xs text-stone leading-relaxed">
                    Speaks {listingData.host.languages.join(', ')}
                  </p>
                </div>

                {/* Airbnb Link */}
                <div className="border border-sand-dark p-5 text-center">
                  <p className="text-xs text-stone mb-3">Ready to book?</p>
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

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-white border border-sand-dark p-12 text-center">
                  <div className="w-14 h-14 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <Check size={24} className="text-ocean" />
                  </div>
                  <h3 className="font-serif text-2xl text-ocean mb-3">Message Sent!</h3>
                  <p className="text-stone text-sm">
                    Thank you, {form.name.split(' ')[0]}. Marco will get back to you {listingData.host.responseTime}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white border border-sand-dark p-8 space-y-6">
                  <h2 className="font-serif text-2xl text-ocean mb-2">Send a Message</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium tracking-widest uppercase text-stone block mb-2">Your Name *</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                        className="input-luxury"
                        placeholder="Sophie Laurent"
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="text-xs font-medium tracking-widest uppercase text-stone block mb-2">Email *</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                        className="input-luxury"
                        placeholder="sophie@example.com"
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium tracking-widest uppercase text-stone block mb-2">Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm(f => ({ ...f, subject: e.target.value }))}
                      className="input-luxury"
                    >
                      <option value="">Select a topic</option>
                      <option value="booking">Booking enquiry</option>
                      <option value="dates">Date availability</option>
                      <option value="info">Property information</option>
                      <option value="arrival">Arrival details</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium tracking-widest uppercase text-stone block mb-2">Message *</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                      className="input-luxury resize-none"
                      rows={6}
                      placeholder="Tell us about your stay plans, ask questions, or just say hello..."
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center py-4">
                    Send Message
                  </button>

                  <p className="text-xs text-stone text-center">
                    We typically respond within {listingData.host.responseTime}. For urgent enquiries, please call or WhatsApp.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
