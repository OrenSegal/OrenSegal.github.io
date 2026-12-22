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
        <h1 className="page-title">Nothing measured here</h1>
        {/* A range with no estimate on it. */}
        <div className="mt-8 max-w-md" aria-hidden="true">
          <div className="h-5 border-x border-ink2">
            <div className="relative top-1/2 border-t border-dashed border-ink2" />
          </div>
          <p className="mono mt-1 text-ink2">n = 0</p>
        </div>
        <p className="body mt-8">
          No page lives at this address, so there is no estimate to put on the line. The work and the writing are one
          click away.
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
