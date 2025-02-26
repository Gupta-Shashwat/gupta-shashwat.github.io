import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import Spotlight from '@/components/Spotlight'
import { github, linkedin } from '@/data/content'
import './globals.css'

const url = 'https://gupta-shashwat.github.io/'
const title = 'Shashwat Gupta | Software Developer'

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description: 'Software developer building AI systems, backend services and cloud infrastructure. Nearly three years of production work at Creatium and Neusort.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', title, url, description: 'AI systems, backend services and cloud infrastructure, built and run in production.', images: '/assets/og-image.png' },
  twitter: { card: 'summary_large_image' },
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' }, apple: '/assets/apple-touch-icon.png' },
}

export const viewport: Viewport = { themeColor: '#07080b' }

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shashwat Gupta',
  jobTitle: 'Software Developer',
  worksFor: { '@type': 'Organization', name: 'Creatium Inc.' },
  alumniOf: 'Amity University, Lucknow',
  url,
  sameAs: [linkedin, github],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="bg" aria-hidden="true"><i /><i /><i /></div>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <Spotlight />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  )
}
