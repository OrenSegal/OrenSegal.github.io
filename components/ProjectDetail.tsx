import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import projectStats from '@/lib/project-stats.json'
import type { Project } from '@/lib/projects'
import { THEMES, themeOf } from '@/lib/themes'
import { ThemeGlyph } from '@/components/ThemeGlyph'
import { formatVerifiedDate } from '@/lib/status'
import { PROJECT_FIGURES } from '@/components/Figures'
import { ProjectDemo } from '@/components/ProjectDemo'
import { RootcauseResults } from '@/components/RootcauseResults'

const STATS: Record<string, { pushedAt: string | null }> = projectStats
const list = 'mt-4 max-w-[65ch] list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-rule'

export default function ProjectDetail({ project }: { project: Project }) {
  const Figure = PROJECT_FIGURES[project.id]
  const pushedAt = STATS[project.id]?.pushedAt
  const links = [
    { label: 'Source on GitHub', href: project.demoUrl },
    { label: 'Project page', href: project.pageUrl },
    { label: 'Decision records', href: project.records?.decisions },
    { label: 'Limitations', href: project.records?.limitations },
  ].filter((l) => l.href)

  const theme = THEMES.find((t) => t.id === themeOf(project))!

  return (
    <article className="wrap pb-28 pt-12 lg:pt-16">
      <header className={`grid gap-x-16 gap-y-12 ${Figure ? 'lg:grid-cols-[6fr_5fr]' : ''}`}>
        <div className="min-w-0">
          <p className="label flex items-center gap-2">
            <Link href="/projects/" className="link">Projects</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/projects/#${theme.id}`} className="link inline-flex items-center gap-1.5">
              <ThemeGlyph id={theme.id} />
              {theme.name}
            </Link>
          </p>
          <h1 className="page-title mt-4">{project.title}</h1>
          <p className="question mt-4 max-w-[40ch] text-[clamp(1.375rem,2.2vw,1.75rem)] leading-snug text-ink2">{project.subtitle}</p>
          <p className="body mt-8">{project.description}</p>
          <p className="mt-6 flex flex-wrap gap-2">
            {links.map((l, i) => (
              <a key={l.label} href={l.href} className={`btn ${i === 0 ? 'btn-primary' : ''}`}>
                {l.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </p>
          <p className="label mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            {pushedAt && <span>Last pushed {formatVerifiedDate(pushedAt)}</span>}
            {project.ciWorkflow && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`https://github.com/OrenSegal/${project.id}/actions/workflows/${project.ciWorkflow}/badge.svg?branch=main`}
                alt="Current CI status"
                height={20}
                className="h-5 w-auto"
              />
            )}
          </p>
        </div>
        {Figure && (
          <div className="min-w-0 self-start border border-rule bg-raised p-5 md:p-8">
            <Figure />
          </div>
        )}
      </header>

      {project.id === 'rootcause' && (
        <section className="mt-16 max-w-4xl border-t border-rule pt-10">
          <h2 className="h2">Results from the earlier benchmark</h2>
          <RootcauseResults />
          <Link href="/writing/rootcause-benchmark/" className="link mt-6 inline-block text-lg font-medium">Read the write-up</Link>
        </section>
      )}
      <ProjectDemo id={project.id} />

      {project.flightLog && (
        <section className="mt-16 grid gap-x-16 gap-y-12 border-t border-rule pt-10 lg:grid-cols-2">
          <div>
            <h2 className="h2">Problem</h2>
            <p className="body mt-4">{project.flightLog.problem}</p>
            <h2 className="h2 mt-12">Outcome</h2>
            <p className="body mt-4">{project.flightLog.outcome}</p>
          </div>
          <div>
            <h2 className="h2">Decisions</h2>
            <ul className={list}>
              {project.flightLog.decisions.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mt-16 grid gap-x-16 gap-y-12 border-t border-rule pt-10 lg:grid-cols-2">
        <div>
          <h2 className="h2">What it does</h2>
          <ul className={list}>
            {project.keyFeatures.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="h2">What changes</h2>
          <p className="body mt-4">{project.impact}</p>
          <h2 className="h2 mt-12">Built with</h2>
          <p className="mt-4 font-mono text-sm leading-relaxed text-ink2">{project.techStack.join(' · ')}</p>
        </div>
      </section>
    </article>
  )
}
