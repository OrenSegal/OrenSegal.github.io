import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import Footer from '@/components/Footer'

// Self-hosted, so a build never waits on Google Fonts. Archivo's width axis sets
// the condensed names and the normal text from one file.
const archivo = localFont({
  src: './fonts/archivo.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Oren Segal | Applied AI Engineer',
  description: 'Applied AI engineer. I build LLM products and the evals that show whether they work: Shelfie, an iOS kitchen app in pre-launch, and open-source tools like rootcause, sous and litmus.',
  keywords: ['Applied AI Engineer', 'AI Agents', 'LLM Evals', 'MCP', 'Claude Code', 'Python'],
  authors: [{ name: 'Oren Segal' }],
  metadataBase: new URL('https://orensegal.github.io'),
  alternates: { canonical: './' },
  openGraph: {
    title: 'Oren Segal | Applied AI Engineer',
    description: 'Applied AI engineer. I build LLM products and the evals that show whether they work: Shelfie, an iOS kitchen app in pre-launch, and open-source tools like rootcause, sous and litmus.',
    type: 'website',
    url: './',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Oren Segal, Applied AI Engineer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oren Segal | Applied AI Engineer',
    description: 'Applied AI engineer. I build LLM products and the evals that show whether they work: Shelfie, an iOS kitchen app in pre-launch, and open-source tools like rootcause, sous and litmus.',
    images: ['/og-image.png'],
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Oren Segal',
  jobTitle: 'Applied AI Engineer',
  url: 'https://orensegal.github.io',
  sameAs: ['https://github.com/OrenSegal', 'https://linkedin.com/in/oren-segal'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Brooklyn',
    addressRegion: 'NY',
    addressCountry: 'US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Footer />
      </body>
    </html>
  )
}
