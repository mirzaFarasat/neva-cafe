import type { Metadata } from 'next'
import '@/styles/globals.css'
import { LangProvider } from '@/lib/LangContext'
import CustomCursor from '@/components/CustomCursor'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Neva Cafe Restaurant — Kayseri',
    template: '%s — Neva Cafe Restaurant',
  },
  description:
    'Kayseri Kocasinan\'da günlük ev yemekleri, çadır konsept özel etkinlikler ve Türk mutfağının sıcaklığı. Rezervasyon: +90 554 881 16 60',
  keywords: ['Neva Cafe', 'Kayseri', 'restoran', 'etkinlik', 'organizasyon', 'iftar', 'çadır konsept'],
  openGraph: {
    title: 'Neva Cafe Restaurant — Kayseri',
    description: 'Eğlence ve lezzetin ortak yeri. Günlük ev yemekleri & çadır konsept etkinlikler.',
    locale: 'tr_TR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LangProvider>
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  )
}
