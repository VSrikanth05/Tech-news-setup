import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Tech News Hub - Latest Technology News & Updates',
    template: '%s | Tech News Hub'
  },
  description: 'Stay updated with the latest technology news, AI developments, gadget reviews, and startup stories. Your personalized tech news feed.',
  keywords: ['tech news', 'technology', 'AI', 'gadgets', 'startups', 'software', 'programming'],
  authors: [{ name: 'Tech News Hub Team' }],
  creator: 'Tech News Hub',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://technewshub.com',
    title: 'Tech News Hub - Latest Technology News & Updates',
    description: 'Stay updated with the latest technology news, AI developments, gadget reviews, and startup stories.',
    siteName: 'Tech News Hub',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tech News Hub - Latest Technology News & Updates',
    description: 'Stay updated with the latest technology news, AI developments, gadget reviews, and startup stories.',
    creator: '@technewshub',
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
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
