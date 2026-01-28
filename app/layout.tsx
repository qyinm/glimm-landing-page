import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'glimm - Capture life as it happens',
  description: 'A minimal journal app that sends random notifications throughout your day, prompting you to capture this exact moment. Build the most authentic archive of your real life.',
  generator: 'v0.app',
  openGraph: {
    title: 'glimm - Capture life as it happens',
    description: 'Random notifications. Real moments. Your private archive.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'glimm - Capture life as it happens',
    description: 'Random notifications. Real moments. Your private archive.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
