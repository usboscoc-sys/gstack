import type { Metadata, Viewport } from 'next'
import './globals.css'
import BottomNav from '@/components/layout/bottom-nav'

export const metadata: Metadata = {
  title: 'HK Pilots',
  description: 'Hong Kong Marine Pilots Operations',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'HK Pilots' },
}

export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <main className="pb-safe max-w-md mx-auto min-h-screen">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  )
}
