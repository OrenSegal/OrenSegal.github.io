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
    <div className="px-5 pb-28 pt-10 md:px-10">
      <h1 className="condensed text-balance text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">Projects</h1>
      {CATEGORIES.map((category) => (
        <section key={category.id} className="mt-14 grid gap-x-16 gap-y-4 border-t-2 border-black pt-6 lg:grid-cols-[1fr_3fr]">
          <h2 className="text-2xl font-bold">{category.label}</h2>
          <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            {projects.filter((p) => p.category === category.id).map((p) => (
              <li key={p.id}>
                <h3 className="text-2xl font-bold">
                  <Link href={`/projects/${p.id}/`} className="link">{p.title}</Link>
                </h3>
                <p className="mt-2 max-w-[60ch] text-lg leading-relaxed">{p.blurb}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
