import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'berlin.vision — Was möglich ist, wenn jemand es endlich macht',
  description:
    'Neubau am Tempelhofer Feld. 499€ im Monat. Alles inklusive. Keine Spekulation. Keine Entwicklermarge. Ein Projekt von Volt Berlin.',
  generator: 'v0.app',
  openGraph: {
    title: 'berlin.vision — 499€/Monat. Neubau. Alles inklusive.',
    description: 'Was möglich ist, wenn jemand es endlich macht. Volt Berlin.',
    type: 'website',
    url: 'https://berlin.vision',
  },
}

export const viewport = {
  themeColor: '#06060b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${jetbrainsMono.variable} bg-background`}>
      <body className="font-mono antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
