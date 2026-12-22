import Link from 'next/link'
import claims from '@/lib/claims.json'
import { FIELDS } from '@/lib/fields'

// Eight bars, one per section, the eighth black as on a European signal. On the
// home page (tall) each link also paints the bar standing above it, so when the
// page scrolls the bars leave and their labelled feet stay docked as the nav.
export function Strip({ tall = false }: { tall?: boolean }) {
  const bar = `relative flex h-11 items-center justify-center text-[clamp(0.85rem,1.9vw,1.75rem)] font-bold condensed focus-visible:z-10 hover:underline ${
    tall ? 'before:absolute before:inset-x-0 before:bottom-full before:h-[34svh] before:bg-inherit md:h-14 md:before:h-[44svh]' : ''
  }`
  return (
    <nav aria-label="Sections" className={`sticky top-0 z-40 grid grid-cols-8 ${tall ? 'mt-[34svh] md:mt-[44svh]' : ''}`}>
      {claims.map((c) => (
        <Link key={c.id} href={`/#${c.id}`} className={`${bar} ${FIELDS[c.field]}`}>
          <span className="max-md:sr-only">{c.name}</span>
        </Link>
      ))}
      <Link href="/#contact" className={`${bar} bg-black text-white`}>
        <span className="max-md:sr-only">contact</span>
      </Link>
    </nav>
  )
}
