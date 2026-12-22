import type { Metadata } from 'next'
import Link from 'next/link'
import { CATEGORIES, projects } from '@/lib/projects'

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
      {CATEGORIES.map((category) => (
        <section key={category.id} className="mt-14 grid gap-x-10 gap-y-4 border-t border-rule pt-6 lg:grid-cols-[10rem_1fr]">
          <h2 className="label">{category.label}</h2>
          <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {projects.filter((p) => p.category === category.id).map((p) => (
              <li key={p.id}>
                <h3 className="font-serif text-[1.625rem] font-medium leading-tight tracking-[-0.01em]">
                  <Link href={`/projects/${p.id}/`} className="hover:text-accent">{p.title}</Link>
                </h3>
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
