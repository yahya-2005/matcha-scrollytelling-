import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MatchaFlow — Precision in every drop',
  description:
    'An immersive scrollytelling experience visualizing the internal fluid dynamics of premium grade matcha. Where data meets tea craftsmanship.',
  openGraph: {
    title: 'MatchaFlow — Precision in every drop',
    description: 'An immersive scrollytelling experience visualizing the internal fluid dynamics of premium grade matcha.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="fixed -top-10 left-4 z-[60] bg-matcha px-4 py-2 text-sm text-white transition-all focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
