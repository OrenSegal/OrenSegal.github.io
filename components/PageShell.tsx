import type { ReactNode } from 'react'
import Navigation from '@/components/Navigation'

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigation />
      <main className="min-h-[80svh]">{children}</main>
    </>
  )
}
