import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import listingData from '@/data/listingData.json'

export const metadata: Metadata = {
  title: {
    default: listingData.seo.title,
    template: `%s | Casa Charlie`,
  },
  description: listingData.seo.description,
  keywords: listingData.seo.keywords,
  openGraph: {
    title: listingData.seo.title,
    description: listingData.seo.description,
    images: [{ url: listingData.seo.ogImage, width: 1200, height: 630 }],
    type: 'website',
    locale: 'it_IT',
    siteName: 'Casa Charlie',
  },
  twitter: {
    card: 'summary_large_image',
    title: listingData.seo.title,
    description: listingData.seo.description,
    images: [listingData.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-sand antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
