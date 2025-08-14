import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'sToyes - Premium Wellness & Health Products Store',
    template: '%s | sToyes'
  },
  description: 'Discover premium wellness and health products with fast, discreet delivery. Quality supplements, fitness equipment, personal care, and more.',
  keywords: ['wellness products', 'health supplements', 'fitness equipment', 'personal care', 'mental wellness', 'sleep recovery', 'healthy food'],
  authors: [{ name: 'sToyes Team' }],
  creator: 'sToyes',
  publisher: 'sToyes',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://stoyes.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'sToyes - Premium Wellness & Health Products Store',
    description: 'Discover premium wellness and health products with fast, discreet delivery. Quality supplements, fitness equipment, personal care, and more.',
    siteName: 'sToyes',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'sToyes - Premium Wellness Products',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'sToyes - Premium Wellness & Health Products Store',
    description: 'Discover premium wellness and health products with fast, discreet delivery.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
}

import { CartProvider } from './context/CartContext'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="light" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}