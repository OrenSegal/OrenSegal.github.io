import Link from 'next/link'
import { projects } from '@/lib/projects'
import claims from '@/lib/claims.json'
import { posts } from '@/lib/posts'

const stack = [
  'Python', 'TypeScript', 'Swift', 'SQL', 'Postgres', 'pgvector', 'SQLite', 'Bash',
  'Claude API', 'Claude Code', 'Gemini API', 'MCP', 'OpenTelemetry', 'GitHub Actions',
  'pandas', 'scikit-learn', 'BigQuery', 'Looker Studio', 'regression and forecasting', 'bootstrap intervals and power analysis',
]

const GH = 'https://github.com/OrenSegal'

// Own work only, each item links to the file or folder in a public repo.
const toolkit: { label: string; items: { name: string; href: string }[] }[] = [
  {
    label: 'Hooks',
    items: [
      { name: 'sous guard', href: `${GH}/sous/blob/main/hooks/sous-guard.sh` },
      { name: 'scoped edit lock', href: `${GH}/sous/blob/main/plugins/scoped/hooks/pretool-enforce.mjs` },
    ],
  },
  {
    label: 'Skills',
    items: [
      { name: 'signal-scout', href: `${GH}/signal-scout/tree/main/skills/signal-scout` },
      { name: 'test-audit', href: `${GH}/sous/tree/main/skills/test-audit` },
      { name: 'deuce', href: `${GH}/sous/tree/main/plugins/deuce/skills` },
      { name: 'podcast', href: `${GH}/signal-skills/tree/main/plugins/podcast` },
      { name: 'review-scout', href: `${GH}/signal-skills/tree/main/plugins/review-scout` },
      { name: 'ideation', href: `${GH}/signal-skills/tree/main/plugins/ideation` },
    ],
  },
  {
    label: 'MCP servers',
    items: [
      { name: 'rootcause telemetry', href: `${GH}/rootcause/blob/main/src/rootcause/adapters/mcp_telemetry.py` },
      { name: 'scoped', href: `${GH}/sous/blob/main/plugins/scoped/bin/scoped-mcp` },
    ],
  },
  {
    label: 'Commands and subagents',
    items: [
      { name: 'sous commands', href: `${GH}/sous/tree/main/commands` },
      { name: 'sous-reviewer', href: `${GH}/sous/blob/main/agents/sous-reviewer.md` },
    ],
  },
  {
    label: 'Mods',
    items: [
      { name: 'blast-shield (fork)', href: `${GH}/sous/tree/main/plugins/blast-shield` },
      { name: 'sous handoff', href: `${GH}/sous/tree/main/mods/handoff` },
    ],
  },
  {
    label: 'Agent loop and evals',
    items: [
      { name: 'framework-free loop', href: `${GH}/rootcause/blob/main/src/rootcause/application/agent.py` },
      { name: 'litmus result', href: `${GH}/rootcause/blob/main/results/litmus/2026-10-15.md` },
      { name: 'sous evals', href: `${GH}/sous/tree/main/evals` },
      { name: 'cited evals', href: `${GH}/cited/tree/main/evals` },
    ],
  },
]

const heading = 'condensed text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.02em]'
const onBars = new Set(claims.map((c) => c.project))

// The eighth bar: contact first, then everything the seven claims leave out.
export function Rest() {
  return (
    <section id="contact" className="scroll-mt-11 bg-black px-5 py-16 text-white md:scroll-mt-14 md:px-10 lg:py-28">
      <h2 className={heading}>Contact</h2>
      <p className="mt-6 max-w-[62ch] text-xl leading-relaxed">
        Email is the fastest way to reach me, for a full-time role or contract work. The contract work I take is daily
        reporting and forecasts for a business that runs on spreadsheets, and testing an AI agent before you rely on it.
      </p>
      <p className="mt-6">
        <a href="mailto:orenssegal@gmail.com" className="link condensed text-[clamp(2rem,6vw,5rem)] font-extrabold leading-none tracking-[-0.02em]">
          orenssegal@gmail.com
        </a>
      </p>
      <p className="mt-8 max-w-[62ch] text-lg leading-relaxed">
        Open to applied AI, forward deployed and data science roles, full-time or contract. New York or remote. US
        permanent resident, no sponsorship needed.
      </p>

      <div className="mt-24 grid gap-x-20 gap-y-20 lg:grid-cols-2">
        <div>
          <h2 className={heading}>About</h2>
          <div className="mt-6 max-w-[65ch] space-y-5 text-lg leading-relaxed">
            <p>
              I&apos;m an applied AI engineer in Brooklyn. Most of my work is the part of an LLM system nobody demos: the
              eval that says how often it&apos;s right, what each correct answer costs, and the check that stops an agent
              from reporting work it didn&apos;t do.
            </p>
            <p>
              <a href="https://shelfie.food" className="link">Shelfie</a> is the product. I own its architecture, the
              review and the checks, across the Swift app, the Postgres and TypeScript backend and CI. The open-source
              projects here came out of that work: measuring an incident agent, mutation-testing eval suites, checking
              citations against their sources, and keeping parallel agent sessions off the same file.
            </p>
            <p>
              Before this I spent five years at Reshet 13, a national TV network, most of them as Senior Data Analyst,
              building the audience analytics system and the forecasting and pricing models the business ran on. I moved
              to New York in 2023 and retrained in AI/ML, and in 2025 I started Shelfie. Since 2025 I have also run the
              data side of KashCash, a consumer transactions business: a BigQuery warehouse that loads each day with no
              one in the loop, a sales forecast that flags unusual days, and a watch list of the biggest accounts against
              their own three-month average.
            </p>
          </div>
        </div>

        <div>
          <h2 className={heading}>Writing</h2>
          <ul className="mt-6 space-y-7">
            {posts.map((post) => (
              <li key={post.href}>
                <Link href={post.href} className="link text-xl font-bold leading-snug">{post.title}</Link>
                <p className="mt-1 max-w-[60ch] text-lg leading-relaxed">{post.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className={`${heading} mt-24`}>More projects</h2>
      <ul className="mt-8 grid gap-x-20 gap-y-8 lg:grid-cols-2">
        {projects.filter((p) => !onBars.has(p.id)).map((p) => (
          <li key={p.id}>
            <Link href={`/projects/${p.id}/`} className="link text-xl font-bold">{p.title}</Link>
            <p className="mt-1 max-w-[62ch] text-lg leading-relaxed">{p.blurb}</p>
          </li>
        ))}
      </ul>

      <h2 className={`${heading} mt-24`}>Hooks, skills and tools I wrote</h2>
      <dl className="mt-8 space-y-3 text-lg leading-relaxed">
        {toolkit.map((group) => (
          <div key={group.label} className="sm:flex sm:gap-6">
            <dt className="flex-shrink-0 font-bold sm:w-60">{group.label}</dt>
            <dd className="flex flex-wrap gap-x-5">
              {group.items.map((item) => (
                <a key={item.name} href={item.href} className="link">{item.name}</a>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-10 max-w-[80ch] text-base leading-relaxed">{stack.join(', ')}.</p>
    </section>
  )
}
