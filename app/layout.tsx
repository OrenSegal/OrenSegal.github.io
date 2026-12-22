import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import Footer from '@/components/Footer'

// Self-hosted, so a build never waits on a font server. Bricolage Grotesque, narrowed on its
// width axis, sets headlines, questions and figures. Hanken Grotesk sets everything read at
// length. Martian Mono, also narrowed, sets the labels.
const display = localFont({
  src: './fonts/bricolage-grotesque.woff2',
  weight: '200 800',
  declarations: [{ prop: 'font-stretch', value: '75% 100%' }],
  variable: '--font-display',
})
const sans = localFont({ src: './fonts/hanken-grotesk.woff2', weight: '100 900', variable: '--font-sans' })
const mono = localFont({
  src: './fonts/martian-mono.woff2',
  weight: '100 800',
  declarations: [{ prop: 'font-stretch', value: '75% 112.5%' }],
  variable: '--font-mono',
})

const description =
  'Applied AI engineer. I build LLM agents and the evals that decide whether to trust them. Six questions from my work. Register your call, then see what I measured: rootcause, litmus, ad pricing at a TV network and more.'

export const metadata: Metadata = {
  title: 'Oren Segal | Applied AI Engineer',
  description,
  keywords: ['Applied AI Engineer', 'AI Agents', 'LLM Evals', 'MCP', 'Claude Code', 'Python'],
  authors: [{ name: 'Oren Segal' }],
  metadataBase: new URL('https://orensegal.github.io'),
  alternates: { canonical: './' },
  openGraph: {
    title: 'Oren Segal | Applied AI Engineer',
    description,
    type: 'website',
    url: './',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Oren Segal, applied AI engineer. Make the call: six decisions and the data that settled them.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oren Segal | Applied AI Engineer',
    description,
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

// Runs before first paint: marks that scripts work (the calls start shut only then)
// and applies a theme the visitor chose earlier, so neither one flashes.
const boot = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: boot }} />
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
