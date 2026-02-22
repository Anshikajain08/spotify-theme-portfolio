import type { Metadata, Viewport } from 'next'
import { Inter, Space_Mono } from 'next/font/google'

import './globals.css'
import { CursorGlow } from '@/components/cursor-glow' // added

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceMono = Space_Mono({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-space-mono' })

export const metadata: Metadata = {
  title: 'Anshika Jain | Portfolio',
  description: 'Aspiring Software Developer & CS Student at Manipal University Jaipur. Spotify-themed portfolio showcasing skills, certifications, and achievements.',
}

export const viewport: Viewport = {
  themeColor: '#1DB954',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${spaceMono.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        <CursorGlow />
        {children}
      </body>
    </html>
  )
}