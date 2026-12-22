import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { Path } from '@/components/Path'
import { Calls } from '@/components/Calls'
import { ThemeGlyph } from '@/components/ThemeGlyph'
import { ThemeHead } from '@/components/ThemeHead'
import calls from '@/lib/calls.json'
import { projects } from '@/lib/projects'
import { posts } from '@/lib/posts'
import { THEMES, themeOf } from '@/lib/themes'
import { EMAIL, FEATURED, GH, LINKEDIN, experience, stack, toolkit } from '@/lib/profile'

const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`

// A toolkit link shows the path it opens, as the repo spells it.
const repoPath = (href: string) => href.replace(`${GH}/`, '').replace(/\/(blob|tree)\/main/, '')

// A section of the home page: its title stays in view in the left margin while its
// content scrolls in the main column.
function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule">
      <div className="wrap grid gap-x-12 gap-y-6 py-16 lg:grid-cols-[13rem_1fr] lg:py-24">
        <h2 id={`${id}-title`} className="h2 lg:sticky lg:top-24 lg:self-start">{title}</h2>
        <div className="min-w-0">
          {intro && <div className="body mb-10">{intro}</div>}
          {children}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <PageShell>
      <header className="wrap grid gap-x-16 gap-y-12 pb-16 pt-12 lg:grid-cols-[7fr_4fr] lg:pb-20 lg:pt-20">
        <div>
          <h1 className="display text-balance text-[clamp(2.75rem,6.2vw,5.25rem)] leading-[0.94]">
            <span className="sr-only">Oren Segal, applied AI engineer. </span>
            I build LLM agents and the evals that decide whether to{' '}
            <span className="relative inline-block">
              trust
              {/* An estimate with its range, under the one word the range is about. */}
              <span className="absolute inset-x-0 -bottom-[0.1em] block h-[0.16em]" aria-hidden="true">
                <span className="trust-line absolute inset-0 block border-x-[3px] border-accent bg-[linear-gradient(rgb(var(--accent)),rgb(var(--accent)))] bg-[length:100%_3px] bg-center bg-no-repeat" />
                <span className="trust-dot absolute left-[64%] top-1/2 -mt-[0.1em] block h-[0.2em] w-[0.2em] rounded-full bg-accent ring-[3px] ring-paper" />
              </span>
            </span>{' '}
            them.
          </h1>
          <p className="body mt-8">
            I am Oren Segal, an applied AI engineer in Brooklyn. I founded Shelfie, an iOS kitchen app in pre-launch.
            Before that I spent five years at Reshet 13, a national TV network, most of them as senior data analyst,
            building its forecasting and ad-pricing models.
          </p>
          <p className="mt-6 flex max-w-[65ch] items-baseline gap-3 text-base">
            <span className="h-2 w-2 flex-shrink-0 translate-y-[-1px] rounded-full bg-accent" aria-hidden="true" />
            Open to applied AI, forward deployed and data science roles, full-time or contract. New York or remote. US
            permanent resident, no sponsorship needed.
          </p>
          <p className="mt-8 flex flex-wrap gap-2">
            <a href="#calls" className="btn btn-primary">
              Make the call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="/resume.pdf" className="btn">Resume</a>
            <a href={`mailto:${EMAIL}`} className="btn">Email</a>
            <a href={GH} className="btn">GitHub</a>
            <a href={LINKEDIN} className="btn">LinkedIn</a>
          </p>
        </div>

        {/* The four kinds of work. Each row jumps to its calls, where its evidence takes its own form. */}
        <nav aria-label="Kinds of work" className="self-end">
          <p className="text-base text-ink2">Four kinds of work. Each shows its evidence in its own form.</p>
          <ul className="mt-4 border-b border-rule">
            {THEMES.map((theme) => (
              <li key={theme.id} className="border-t border-rule">
                <a href={`#${theme.id}`} className="group grid grid-cols-[1.25rem_1fr] gap-x-3 py-4">
                  <ThemeGlyph id={theme.id} className="mt-1 h-5 w-5 transition-colors duration-150 group-hover:text-accent" />
                  <span>
                    <span className="display block text-[1.5rem] leading-none transition-colors duration-150 group-hover:text-accent">{theme.name}</span>
                    <span className="mt-1.5 block text-[0.9375rem] leading-snug text-ink2">
                      {theme.what} {count(calls.filter((c) => c.theme === theme.id).length, 'call')},{' '}
                      {count(projects.filter((p) => themeOf(p) === theme.id).length, 'project')}.
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <Calls email={EMAIL} />

      <Section
        id="work"
        title="Open-source work"
        intro={<p>{count(projects.filter((p) => p.demoUrl).length, 'public repo')}, sorted by the kind of work. The ones written up in full have a page here on how they were built.</p>}
      >
        <div className="space-y-12">
          {THEMES.map((theme) => {
            const mine = projects.filter((p) => themeOf(p) === theme.id)
            const full = mine.filter((p) => FEATURED.includes(p.id))
            const rest = mine.filter((p) => !FEATURED.includes(p.id))
            return (
              <div key={theme.id}>
                <ThemeHead id={theme.id} name={theme.name} />
                <ul className="mt-2">
                  {full.map((p) => (
                    <li key={p.id} className="grid gap-x-10 gap-y-3 border-b border-rule py-6 md:grid-cols-[4fr_7fr]">
                      <div>
                        <h4 className="display text-[1.75rem] leading-tight">
                          <Link href={`/projects/${p.id}/`} className="hover:text-accent">{p.title}</Link>
                        </h4>
                        <p className="mt-1 text-base text-ink2">{p.subtitle}</p>
                      </div>
                      <div>
                        <p className="max-w-[62ch] text-lg leading-relaxed">{p.blurb}</p>
                        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-base font-medium">
                          <Link href={`/projects/${p.id}/`} className="link">How it was built</Link>
                          {p.demoUrl && (
                            <a href={p.demoUrl} className="link inline-flex items-center gap-1">
                              Code
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                          {p.pageUrl && (
                            <a href={p.pageUrl} className="link inline-flex items-center gap-1">
                              Live page
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                {rest.length > 0 && (
                  <ul className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                    {rest.map((p) => (
                      <li key={p.id}>
                        <Link href={`/projects/${p.id}/`} className="link text-lg font-medium">{p.title}</Link>
                        <p className="mt-0.5 text-base text-ink2">{p.subtitle}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
        <p className="mt-12">
          <Link href="/projects/" className="btn">
            All {projects.length} projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="border-y border-rule">
          {experience.map((job) => (
            <li key={job.role} className="grid gap-x-10 gap-y-3 border-t border-rule py-7 first:border-t-0 md:grid-cols-[4fr_7fr]">
              <div>
                <p className="label">{job.when} · {job.where}</p>
                <h3 className="mt-2 text-xl font-semibold leading-snug">{job.role}</h3>
                <p className="mt-1 text-base text-ink2">{job.org}</p>
              </div>
              {job.points.length > 0 && (
                <ul className="max-w-[62ch] list-disc space-y-2.5 pl-5 text-lg leading-relaxed marker:text-rule">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-base text-ink2">B.Sc. Information Systems, The Academic College of Tel Aviv-Yaffo, 2014 to 2018.</p>
      </Section>

      <Section id="writing" title="Writing">
        <ul className="border-y border-rule">
          {posts.map((post) => (
            <li key={post.href} className="grid gap-x-10 gap-y-2 border-t border-rule py-7 first:border-t-0 md:grid-cols-[4fr_7fr]">
              <div>
                <h3 className="text-balance display text-[1.625rem] leading-tight">
                  <Link href={post.href} className="hover:text-accent">{post.title}</Link>
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-ink2">
                  <ThemeGlyph id={post.theme} />
                  {THEMES.find((t) => t.id === post.theme)?.name}
                </p>
              </div>
              <p className="max-w-[62ch] text-lg leading-relaxed">{post.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="toolkit" title="Hooks, skills and tools" intro={<p>Things I wrote for coding agents. Each line is the file or folder it opens, in a public repo.</p>}>
        <dl className="border-y border-rule">
          {toolkit.map((group) => (
            <div key={group.label} className="grid gap-x-10 gap-y-2 border-t border-rule py-4 first:border-t-0 md:grid-cols-[4fr_7fr]">
              <dt className="text-lg font-semibold">{group.label}</dt>
              <dd>
                <ul className="mono space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="link" title={item.name}><Path>{repoPath(item.href)}</Path></a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-[80ch] text-base leading-relaxed text-ink2">{stack.join(', ')}.</p>
      </Section>

      <Section id="contact" title="Contact">
        <p className="body">
          Email is the fastest way to reach me, for a full-time role or contract work. The contract work I take is daily
          reporting and forecasts for a business that runs on spreadsheets, and testing an AI agent before you rely on it.
        </p>
        <p className="mt-8">
          <a href={`mailto:${EMAIL}`} className="link break-all display text-[clamp(1.75rem,5vw,3.5rem)] leading-tight decoration-accent">
            {EMAIL}
          </a>
        </p>
        <p className="mt-8 flex flex-wrap gap-2">
          <a href="/resume.pdf" className="btn btn-primary">Resume</a>
          <a href={GH} className="btn">GitHub</a>
          <a href={LINKEDIN} className="btn">LinkedIn</a>
          <a href="https://shelfie.food" className="btn">shelfie.food</a>
        </p>
      </Section>
    </PageShell>
  )
}
