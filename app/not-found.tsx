import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/PageShell'

export const metadata: Metadata = {
  title: 'Not found | Oren Segal',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <PageShell>
      <div className="wrap pb-28 pt-12 lg:pt-16">
        <h1 className="page-title">Not found</h1>
        <p className="body mt-6">
          Nothing lives at this address. The work and the writing are one click away.
        </p>
        <p className="mt-6 flex gap-x-6 text-lg font-medium">
          <Link href="/" className="link">Home</Link>
          <Link href="/projects/" className="link">Projects</Link>
          <Link href="/writing/" className="link">Writing</Link>
        </p>
      </div>
    </PageShell>
  )
}
