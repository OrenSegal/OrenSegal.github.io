import type { ReactNode } from 'react'
import Nav, { type PaletteItem } from '@/components/Nav'
import { projects } from '@/lib/projects'
import { posts } from '@/lib/posts'
import calls from '@/lib/calls.json'
import { THEMES } from '@/lib/themes'
import { EMAIL, GH, LINKEDIN } from '@/lib/profile'

// Built here, on the server, so the search ships titles and not the whole project file.
const items: PaletteItem[] = [
  { label: 'Make the call', hint: 'Home', href: '/#calls' },
  { label: 'Experience', hint: 'Home', href: '/#experience' },
  { label: 'Contact', hint: 'Home', href: '/#contact' },
  { label: 'Resume', hint: 'PDF', href: '/resume.pdf' },
  { label: 'Email', hint: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'GitHub', hint: 'Profile', href: GH },
  { label: 'LinkedIn', hint: 'Profile', href: LINKEDIN },
  ...THEMES.map((t) => ({ label: t.name, hint: 'Kind of work', href: `/#${t.id}` })),
  ...calls.map((c) => ({ label: `${c.topic}: ${c.name}`, hint: 'Call', href: `/#${c.id}` })),
  ...projects.map((p) => ({ label: p.title, hint: 'Project', href: `/projects/${p.id}/` })),
  { label: 'All projects', hint: 'Index', href: '/projects/' },
  ...posts.map((p) => ({ label: p.title, hint: 'Writing', href: p.href })),
]

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav items={items} />
      <main className="min-h-[80svh]">{children}</main>
    </>
  )
}
