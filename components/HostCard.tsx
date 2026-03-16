import Image from 'next/image'
import { Star, Shield, MessageCircle, Clock } from 'lucide-react'
import Link from 'next/link'
import listingData from '@/data/listingData.json'

export default function HostCard() {
  const { host } = listingData

  return (
    <div className="bg-white border border-sand-dark p-8">
      <div className="flex flex-col sm:flex-row items-start gap-6">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-sand-dark">
            <Image
              src={host.avatar}
              alt={host.name}
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>
          {host.isSuperhost && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-sunset rounded-full flex items-center justify-center">
              <Star size={10} className="text-white fill-white" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <h3 className="font-serif text-xl text-ocean">{host.name}</h3>
            {host.isSuperhost && (
              <span className="text-xs font-medium tracking-widest uppercase bg-sunset/10 text-sunset px-2 py-0.5">
                Superhost
              </span>
            )}
          </div>
          <p className="text-sm text-stone mb-4">Host dal {host.memberSince} · {host.reviewCount} recensioni</p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-sand-dark">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-ocean font-medium">
                <Star size={14} className="text-sunset fill-sunset" />
                <span className="text-sm">{host.rating}</span>
              </div>
              <p className="text-xs text-stone mt-0.5">Valutazione</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-ocean">{host.responseRate}</p>
              <p className="text-xs text-stone mt-0.5">Tasso di risposta</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-ocean">{host.responseTime}</p>
              <p className="text-xs text-stone mt-0.5">Tempo di risposta</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-stone leading-relaxed mb-6">
            {host.description}
          </p>

          {/* Languages */}
          <p className="text-xs text-stone mb-4">
            <span className="font-medium text-ocean">Lingue: </span>
            {host.languages.join(', ')}
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 text-xs text-stone">
              <Shield size={14} className="text-ocean" />
              <span>Identità verificata</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-stone">
              <MessageCircle size={14} className="text-ocean" />
              <span>Risponde velocemente</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-stone">
              <Clock size={14} className="text-ocean" />
              <span>Risponde {host.responseTime}</span>
            </div>
          </div>

          <Link href="/contact" className="btn-outline text-sm">
            Contatta l&apos;host
          </Link>
        </div>
      </div>
    </div>
  )
}
