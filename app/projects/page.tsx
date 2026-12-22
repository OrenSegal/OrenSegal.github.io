import type { Metadata } from 'next'
import Link from 'next/link'
import { ThemeHead } from '@/components/ThemeHead'
import { projects } from '@/lib/projects'
import { THEMES, themeOf } from '@/lib/themes'

const title = 'Projects | Oren Segal'
const description = `All ${projects.length} projects, ${projects.filter((p) => p.demoUrl).length} of them with a public repo.`

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: './', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
}

export default function ProjectsIndex() {
  return (
    <div className="wrap pb-28 pt-12 lg:pt-16">
      <h1 className="page-title">Projects</h1>
      <p className="body mt-4 text-ink2">{description}</p>
      {THEMES.map((theme) => (
        <section key={theme.id} id={theme.id} aria-labelledby={`${theme.id}-title`} className="mt-14">
          <ThemeHead id={theme.id} name={theme.name} headingId={`${theme.id}-title`}>
            {theme.what}
          </ThemeHead>
          <ul className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {projects.filter((p) => themeOf(p) === theme.id).map((p) => (
              <li key={p.id}>
                <h4 className="display text-[1.625rem] leading-tight">
                  <Link href={`/projects/${p.id}/`} className="hover:text-accent">{p.title}</Link>
                </h4>
                <p className="mt-1 text-base text-ink2">{p.subtitle}</p>
                <p className="mt-3 max-w-[60ch] text-lg leading-relaxed">{p.blurb}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
