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
      <div className="px-5 pb-28 pt-10 md:px-10">
        <h1 className="condensed text-balance text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">Not found</h1>
        <p className="mt-6 max-w-[62ch] text-lg">
          Nothing lives at this address. The work and the writing are one click away.
        </p>
        <p className="mt-6 flex gap-x-6 text-lg font-bold">
          <Link href="/" className="link">Home</Link>
          <Link href="/projects/" className="link">Projects</Link>
          <Link href="/writing/" className="link">Writing</Link>
        </p>
      </div>
    </PageShell>
  )
}
