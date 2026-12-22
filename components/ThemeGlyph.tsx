import type { ThemeId } from '@/lib/themes'

// One drawn sign per theme, in the same 1.5px square-capped line as the site's mark:
// nodes for AI, a ticked box for evals, bars for data, brackets for code.
const PATHS: Record<ThemeId, React.ReactNode> = {
  ai: (
    <>
      <path d="M5 8h3.5M8.5 8V4.5H11M8.5 8v3.5H11" />
      <circle cx="3.5" cy="8" r="1.75" />
      <circle cx="12.5" cy="4.5" r="1.75" />
      <circle cx="12.5" cy="11.5" r="1.75" />
    </>
  ),
  evals: (
    <>
      <path d="M2.5 2.5h11v11h-11z" />
      <path d="M5.25 8.25l2 2 3.5-4.5" />
    </>
  ),
  data: <path d="M2 13.5h12M4.5 13.5V9M8 13.5V3M11.5 13.5V6.5" />,
  code: <path d="M6 4L2.5 8 6 12M10 4l3.5 4-3.5 4" />,
}

export function ThemeGlyph({ id, className = 'h-4 w-4' }: { id: ThemeId; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`flex-shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
      {PATHS[id]}
    </svg>
  )
}
