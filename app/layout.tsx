import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { SectionRevealObserver } from '@/components/SectionRevealObserver'
import { BlurFade } from '@/components/ui/blur-fade'

export const metadata: Metadata = {
  title: {
    default: 'Deepak Sinha English Classes - Kapashera, New Delhi',
    template: '%s | Deepak Sinha English Classes',
  },
  description:
    'Professional English coaching in Kapashera, New Delhi. Spoken English, Grammar, Interview Prep, Competitive English and more. Estd. 2009. Book your demo class today.',
  keywords: [
    'English classes Kapashera',
    'spoken English coaching Delhi',
    'grammar classes New Delhi',
    'interview preparation English',
    'Deepak Sinha English Classes',
    'English institute Delhi',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Deepak Sinha English Classes',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0B1F4B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        <SectionRevealObserver />
        <Navbar />
        <main>
          <BlurFade duration={0.42} yOffset={8} blur="8px">
            {children}
          </BlurFade>
        </main>
        <Footer />
      </body>
    </html>
  )
}
