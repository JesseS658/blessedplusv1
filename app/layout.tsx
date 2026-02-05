import React from "react"
import type { Metadata, Viewport } from 'next'
import { Toaster } from '@/components/ui/toaster'

import './globals.css'

export const metadata: Metadata = {
  title: 'Blessed+ - Watch Movies & TV Shows Online',
  description: 'Stream thousands of movies and TV shows. Watch anytime, anywhere.',
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
