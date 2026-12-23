import { Navbar } from '@/components/layout/Navbar'
import type { Metadata } from 'next'
import './globals.css'
// Satoshi has no Cyrillic letters, so Russian text falls back to Onest.
// Browsers only download the character sets a page actually uses.
import '@fontsource/onest/300.css'
import '@fontsource/onest/400.css'
import '@fontsource/onest/600.css'
import '@fontsource/onest/700.css'
import '@fontsource/onest/900.css'
import CursorInit from '@/components/cursor-init'
import { LayoutProvider } from '@/components/providers/LayoutProvider'
import { SmoothScroll } from '@/components/effects/SmoothScroll'
import { FilmGrain } from '@/components/effects/FilmGrain'
import { ScrollProgress } from '@/components/effects/ScrollProgress'
import { PageTransition } from '@/components/effects/PageTransition'

export const metadata: Metadata = {
  title: {
    default: 'Miesieduo Veria | Websites and Mobile Apps for Small Businesses',
    // Inner pages set their own title, e.g. "About — Miesieduo Veria"
    template: '%s — Miesieduo Veria',
  },
  description: 'I build websites and mobile apps for small businesses. Based in Almaty, working worldwide.',
  keywords: 'web developer, mobile app developer, Almaty, Kazakhstan, small business websites, Next.js, React Native, game developer, разработка сайтов Алматы, мобильные приложения Алматы',
  authors: [{ name: 'Miesieduo Veria' }],
  creator: 'Miesieduo Veria',
  publisher: 'Miesieduo Veria',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Miesieduo Veria | Websites and Mobile Apps',
    description: 'I build websites and mobile apps for small businesses. Based in Almaty, working worldwide.',
    siteName: 'Miesieduo Veria Portfolio',
    images: [
      {
        url: '/hero-landscape.jpg',
        width: 1200,
        height: 630,
        alt: 'Miesieduo Veria - Creative Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Miesieduo Veria | Websites and Mobile Apps',
    description: 'I build websites and mobile apps for small businesses. Based in Almaty, working worldwide.',
    images: ['/hero-landscape.jpg'],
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
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">
        <div id="top" />
        <LayoutProvider>
          <SmoothScroll />
          <ScrollProgress />
          <Navbar />
          {children}
          <CursorInit />
          <FilmGrain />
          <PageTransition />
        </LayoutProvider>
      </body>
    </html>
  )
}
