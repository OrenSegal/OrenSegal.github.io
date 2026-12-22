import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/PageShell'
import { EmptyRange } from '@/components/EmptyRange'
import { Asked } from '@/components/Asked'

export const metadata: Metadata = {
  title: 'Not found | Oren Segal',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <PageShell>
      <div className="wrap pb-28 pt-12 lg:pt-16">
        <h1 className="page-title">Nothing measured here</h1>
        {/* A range with no estimate on it, and the address that was asked for. */}
        <EmptyRange className="mt-8 max-w-md">
          <Asked />
        </EmptyRange>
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
