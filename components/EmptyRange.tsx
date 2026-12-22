import type { ReactNode } from 'react'

// The mark with no dot on it: a range and nothing measured. Drawn wherever the site has
// no estimate to give, with what is missing printed under it.
export function EmptyRange({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="h-5 border-x border-ink2" aria-hidden="true">
        <div className="relative top-1/2 border-t border-dashed border-ink2" />
      </div>
      <p className="mono mt-1 break-all text-ink2">n = 0{children}</p>
    </div>
  )
}
