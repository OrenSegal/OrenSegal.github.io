import type { ReactNode } from 'react'
import { ThemeGlyph } from '@/components/ThemeGlyph'
import type { ThemeId } from '@/lib/themes'

// The heading that opens each kind of work, wherever the site groups by it: a heavy
// rule, the theme's sign and name, and one line saying what follows.
export function ThemeHead({ id, name, headingId, children }: { id: ThemeId; name: string; headingId?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-ink pt-4">
      <h3 id={headingId} className="display flex items-center gap-2.5 text-[1.5rem] leading-none">
        <ThemeGlyph id={id} className="h-5 w-5" />
        {name}
      </h3>
      {children && <p className="text-base text-ink2">{children}</p>}
    </div>
  )
}
