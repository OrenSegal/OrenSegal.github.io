import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { Calls } from '@/components/Calls'
import { projects } from '@/lib/projects'
import { posts } from '@/lib/posts'
import { EMAIL, FEATURED, GH, LINKEDIN, experience, stack, toolkit } from '@/lib/profile'

const featured = FEATURED.map((id) => projects.find((p) => p.id === id)!)
const others = projects.filter((p) => !FEATURED.includes(p.id))
const withRepo = projects.filter((p) => p.demoUrl).length

// What a reader can check in the first screen. None of these is an answer to a call below.
const facts = [
  { figure: '168', text: 'real failed CI runs from 55 public repositories grade my incident agent. 117 of them are held out.' },
  { figure: '5 years', text: 'at Reshet 13, a national TV network, building the pricing and forecasting models the business ran on.' },
  { figure: '70+', text: 'weekly Excel reports replaced with pandas and SQL pipelines the network and its news company adopted.' },
  { figure: String(withRepo), text: 'open-source projects, each with a public repo you can read.' },
]

function Section({ id, n, title, intro, children }: { id: string; n: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule">
      <div className="wrap grid gap-x-10 gap-y-4 py-16 lg:grid-cols-[11rem_1fr] lg:py-24">
        <p className="label lg:sticky lg:top-24 lg:self-start">
          <span className="text-accent">{n}</span> / {id}
        </p>
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="display text-[clamp(2.25rem,4.4vw,3.25rem)] leading-[1.05]">{title}</h2>
          {intro && <div className="body mt-4 text-ink2">{intro}</div>}
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <PageShell>
      <header className="relative isolate">
        <div className="graph pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <div className="wrap grid gap-x-16 gap-y-12 pb-16 pt-12 lg:grid-cols-[7fr_4fr] lg:pb-20 lg:pt-20">
          <div>
            <p className="label">Oren Segal · Applied AI engineer · Brooklyn, NY</p>
            <h1 className="display mt-5 text-balance text-[clamp(2.75rem,6.2vw,5.25rem)] leading-[0.94]">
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
              Founder of Shelfie, an iOS kitchen app in pre-launch. Before that, five years at Reshet 13, a national TV
              network, most of them as senior data analyst, building its forecasting and ad-pricing models.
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

          <dl className="self-end border-t-2 border-ink">
            {facts.map((f) => (
              <div key={f.figure} className="grid grid-cols-[8rem_1fr] items-baseline gap-x-4 border-b border-rule py-4">
                <dt className="display text-[2.25rem] leading-none tabular">{f.figure}</dt>
                <dd className="text-[0.9375rem] leading-snug text-ink2">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <Calls email={EMAIL} />

      <Section
        id="work"
        n="02"
        title="Open-source work"
        intro={<p>Tools for running agents you can check: the agent, the guardrails, and the tests that test the tests. Each of the six below has a public repo and CI.</p>}
      >
        <ul className="border-b border-rule">
          {featured.map((p) => (
            <li key={p.id} className="grid gap-x-10 gap-y-3 border-t border-rule py-7 md:grid-cols-[4fr_7fr]">
              <div>
                <h3 className="display text-[1.75rem] leading-tight">
                  <Link href={`/projects/${p.id}/`} className="hover:text-accent">{p.title}</Link>
                </h3>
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

        <h3 className="label mt-12">And {others.length} more</h3>
        <ul className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {others.map((p) => (
            <li key={p.id}>
              <Link href={`/projects/${p.id}/`} className="link text-lg font-medium">{p.title}</Link>
              <p className="mt-0.5 text-base text-ink2">{p.subtitle}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/projects/" className="btn">
            All {projects.length} projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </Section>

      <Section id="experience" n="03" title="Experience">
        <ol className="border-b border-rule">
          {experience.map((job) => (
            <li key={job.role} className="grid gap-x-10 gap-y-3 border-t border-rule py-7 md:grid-cols-[4fr_7fr]">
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

      <Section id="writing" n="04" title="Writing">
        <ul className="border-b border-rule">
          {posts.map((post) => (
            <li key={post.href} className="grid gap-x-10 gap-y-2 border-t border-rule py-7 md:grid-cols-[4fr_7fr]">
              <h3 className="text-balance display text-[1.625rem] leading-tight">
                <Link href={post.href} className="hover:text-accent">{post.title}</Link>
              </h3>
              <p className="max-w-[62ch] text-lg leading-relaxed">{post.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="toolkit" n="05" title="Hooks, skills and tools I wrote" intro={<p>Each name opens the file or folder in a public repo.</p>}>
        <dl className="border-b border-rule text-lg leading-relaxed">
          {toolkit.map((group) => (
            <div key={group.label} className="grid gap-x-10 gap-y-1 border-t border-rule py-4 md:grid-cols-[4fr_7fr]">
              <dt className="font-semibold">{group.label}</dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-1">
                {group.items.map((item) => (
                  <a key={item.name} href={item.href} className="link">{item.name}</a>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-[80ch] font-mono text-sm leading-relaxed text-ink2">{stack.join(' · ')}</p>
      </Section>

      <Section id="contact" n="06" title="Contact">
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
