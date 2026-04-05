import type { Metadata } from 'next'
import { Press_Start_2P, VT323 } from 'next/font/google'
import StoreHydration from '@/components/StoreHydration'
import BackgroundSymbols from '@/components/ui/BackgroundSymbols'
import './globals.css'

const pixel = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
})

const body = VT323({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MathLabs',
  description: 'Aprende matematica con estilo pixel-art',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${pixel.variable} ${body.variable}`}>
      <body>
        <StoreHydration />
        <BackgroundSymbols />
        <div className="scanlines" />
        {children}
      </body>
    </html>
  )
}
