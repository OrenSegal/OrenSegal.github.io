// The site's mark: an estimate with its range. A dot on a line between two end caps,
// the way every number here is reported.
export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 12" aria-hidden="true" className={className} fill="none">
      <path d="M1.5 2.5v7M26.5 2.5v7M1.5 6h25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <circle cx="17" cy="6" r="3.5" className="fill-accent" />
    </svg>
  )
}
