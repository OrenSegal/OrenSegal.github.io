// The site's mark: an estimate with its range. A dot on a line between two end caps,
// the way every number here is reported. `at` is where the dot sits, from 0 to 1. Once
// the visitor has made a call, the bar passes their own rate.
export function Mark({ className = '', at = 2 / 3 }: { className?: string; at?: number }) {
  return (
    <svg viewBox="0 0 28 12" aria-hidden="true" className={className} fill="none">
      <path d="M1.5 2.5v7M26.5 2.5v7M1.5 6h25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <circle cx="5" cy="6" r="3.5" className="slide fill-accent" style={{ transform: `translateX(${at * 18}px)` }} />
    </svg>
  )
}
