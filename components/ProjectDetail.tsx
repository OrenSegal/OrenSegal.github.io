import Link from 'next/link'
import claims from '@/lib/claims.json'
import projectStats from '@/lib/project-stats.json'
import { CATEGORIES, Project } from '@/lib/projects'
import { fieldForProject } from '@/lib/fields'
import { formatVerifiedDate } from '@/lib/status'
import { EVIDENCE } from '@/components/Evidence'
import { ProjectDemo } from '@/components/ProjectDemo'
import { RootcauseResults } from '@/components/RootcauseResults'

const STATS: Record<string, { pushedAt: string | null }> = projectStats
const h2 = 'text-2xl font-bold'

export default function ProjectDetail({ project }: { project: Project }) {
  // rootcause shows its full results table below instead of the home-page figure.
  const claim = claims.find((c) => c.project === project.id && c.id !== 'rootcause')
  const Figure = claim && EVIDENCE[claim.id]
  const pushedAt = STATS[project.id]?.pushedAt
  const links = [
    { label: 'Source on GitHub', href: project.demoUrl },
    { label: 'Project page', href: project.pageUrl },
    { label: 'Decision records', href: project.records?.decisions },
    { label: 'Limitations', href: project.records?.limitations },
  ].filter((l) => l.href)

  const intro = (
    <>
      <p className="max-w-[62ch] text-lg leading-relaxed">{project.description}</p>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-lg font-bold">
        {links.map((l) => (
          <a key={l.label} href={l.href} className="link">{l.label}</a>
        ))}
      </p>
      <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-base">
        {CATEGORIES.find((c) => c.id === project.category)?.label}
        {pushedAt && `, last pushed ${formatVerifiedDate(pushedAt)}`}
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
    </>
  )

  return (
    <>
      <header className={`grid gap-x-20 gap-y-12 px-5 py-14 md:px-10 lg:grid-cols-2 lg:py-20 ${fieldForProject(project.id)}`}>
        <div>
          <h1 className="condensed text-[clamp(3.25rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.02em]">{project.title}</h1>
          <p className="mt-5 max-w-[38ch] text-[clamp(1.4rem,2vw,1.875rem)] font-semibold leading-[1.22]">{project.subtitle}</p>
          {Figure && <div className="mt-6">{intro}</div>}
        </div>
        {Figure ? <Figure /> : <div>{intro}</div>}
      </header>

      <div className="px-5 pb-28 pt-16 md:px-10">
        {project.id === 'rootcause' && (
          <section className="mb-16 max-w-4xl">
            <h2 className={h2}>Results</h2>
            <RootcauseResults />
            <Link href="/writing/rootcause-benchmark/" className="link mt-6 inline-block text-lg font-bold">Read the write-up</Link>
          </section>
        )}
        <ProjectDemo id={project.id} />

        {project.flightLog && (
          <section className="grid gap-x-20 gap-y-12 lg:grid-cols-2">
            <div>
              <h2 className={h2}>Problem</h2>
              <p className="mt-3 max-w-[65ch] text-lg leading-relaxed">{project.flightLog.problem}</p>
              <h2 className={`${h2} mt-12`}>Outcome</h2>
              <p className="mt-3 max-w-[65ch] text-lg leading-relaxed">{project.flightLog.outcome}</p>
            </div>
            <div>
              <h2 className={h2}>Decisions</h2>
              <ul className="mt-3 max-w-[65ch] space-y-4 text-lg leading-relaxed">
                {project.flightLog.decisions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="mt-16 grid gap-x-20 gap-y-12 border-t-2 border-black pt-8 lg:grid-cols-2">
          <div>
            <h2 className={h2}>What it does</h2>
            <ul className="mt-3 max-w-[65ch] space-y-4 text-lg leading-relaxed">
              {project.keyFeatures.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={h2}>What changes</h2>
            <p className="mt-3 max-w-[65ch] text-lg leading-relaxed">{project.impact}</p>
            <h2 className={`${h2} mt-12`}>Built with</h2>
            <p className="mt-3 text-lg leading-relaxed">{project.techStack.join(', ')}</p>
          </div>
        </section>
      </div>
    </>
  )
}
