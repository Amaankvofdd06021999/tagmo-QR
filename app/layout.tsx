import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#6C3AE0' },
    { media: '(prefers-color-scheme: dark)', color: '#8B6CEF' },
  ],
}

export const metadata: Metadata = {
  title: 'TagMo — Contact Any Vehicle Instantly',
  description: 'Scan any vehicle QR tag to contact the owner instantly — no app needed. Privacy-protected calls and messages for Thailand\'s 43M vehicles.',
  keywords: 'QR vehicle contact, parking app, Thailand, double parking, tag, scan',
  openGraph: {
    title: 'TagMo — Contact Any Vehicle Instantly',
    description: 'Scan any vehicle QR tag to contact the owner instantly — privacy protected.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased touch-feedback`}>
        {children}
      </body>
    </html>
  )
}
