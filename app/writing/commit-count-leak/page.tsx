import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const title = 'A rule that reads no log scored 75% on my CI triage benchmark'
const description =
  'Commit count leaked the label in my CI-failure benchmark, because two mining passes defined "commits under test" differently. Why it happened, how to check your own benchmark, and what changed in the reporting.'

export const metadata: Metadata = {
  title: `${title} | Oren Segal`,
  description,
  openGraph: { title, description, type: 'article', url: './', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
}

const REPO = 'https://github.com/OrenSegal/rootcause'
const BLOB = `${REPO}/blob/main`
const linkClass =
  'text-ink underline decoration-accent-dim underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'
const codeClass = 'font-mono text-[0.9em] text-ink'

// Every number comes from a file in the rootcause repo on main, named next to it, or is
// counted from benchmarks/ci/labels.csv (the counts are stated as such).
function F({ path, children }: { path: string; children?: ReactNode }) {
  return (
    <a href={`${BLOB}/${path}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children ?? <code className="font-mono text-[0.9em]">{path}</code>}
    </a>
  )
}

function C({ children }: { children: ReactNode }) {
  return <code className={codeClass}>{children}</code>
}

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-medium text-ink">{heading}</h2>
      <div className="space-y-5 text-lg leading-relaxed text-ink-dim">{children}</div>
    </section>
  )
}

const SNIPPET = `import pandas as pd
df = pd.read_csv("benchmarks/ci/labels.csv")
df["multi"] = df.commits_under_test > 1
print(pd.crosstab(df["class"], df["multi"]))`

const BASELINES = [
  { label: 'blame the head commit', change: '74 / 79', notChange: '0 / 38', all: '74 / 117 (63%)' },
  { label: 'commit-count rule', change: '73 / 79', notChange: '15 / 38', all: '88 / 117 (75%)' },
]

export default function CommitCountLeakPage() {
  return (
    <article className="min-h-screen px-4 pb-20 pt-24 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="group mb-10 inline-flex items-center gap-2 text-sm text-ink-dim transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back home
        </Link>

        <h1 className="text-3xl font-medium leading-[1.15] text-ink sm:text-4xl">{title}</h1>
        <p className="mt-3 font-mono text-xs text-ink-faint">rootcause · benchmarks/ci</p>

        <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-dim">
          <p>
            rootcause has a benchmark of real CI failures. Each case is one failed pull-request run, and the question
            is: did the change under test cause the failure, and if so, which commit? There are 168 cases from 55
            public Python repositories: 108 <C>change</C> and 60 <C>not_change</C> (flaky tests, network errors,
            runner faults, upstream releases). The split is by repository: 51 dev cases from 16 repositories, 117
            held-out cases from 39 others. These counts are in <F path="benchmarks/ci/README.md" />.
          </p>
          <p>
            Here is a rule that reads no log, no diff and no test name. If more than one commit is under test, answer
            &ldquo;not caused by the change&rdquo;. Otherwise, blame the head commit. On the held-out set it gets 88
            of 117 right: 75%.
          </p>
        </div>

        <Section heading="Why a commit count knows the answer">
          <p>
            100 of 108 <C>change</C> cases have one commit under test. 24 of 60 <C>not_change</C> cases have more
            than one (<F path="benchmarks/ci/README.md#baselines">benchmarks/ci/README.md, Baselines</F>).
          </p>
          <p>
            The cause is how the cases were mined. <F path="scripts/mine_ci.py" /> ran two passes, and they define
            &ldquo;commits under test&rdquo; differently.
          </p>
          <ul className="list-disc space-y-3 pl-6">
            <li>
              <span className="text-ink">Red to green.</span> The first red run after a green one on a branch. The
              commits under test are those since the green run (<C>base = c.green[&quot;head_sha&quot;]</C>), usually
              one push. This pass gave all 108 <C>change</C> cases.
            </li>
            <li>
              <span className="text-ink">Re-run passed.</span> A first attempt failed and a re-run of the same commit
              passed. The commits under test are every commit the pull request adds to the default branch (
              <C>base = meta[&quot;branch&quot;]</C>). This pass gave 37 of the 60 <C>not_change</C> cases, and 19 of
              those 37 have more than one commit (counted from <F path="benchmarks/ci/labels.csv" />).
            </li>
          </ul>
          <p>
            So the count records which pass produced a case, and the pass decides the label. A model that reads{' '}
            <C>deploys.json</C> can learn it. A smaller signal has the same origin: 7 <C>not_change</C> cases list a
            commit that merges the base branch, and no <C>change</C> case does, because the first-pass rules dropped
            cases whose fix range held a merge.
          </p>
          <p>
            Most of the leak came in when I grew the <C>not_change</C> class. The first frozen version had 117 cases
            and 11 <C>not_change</C>, too few to measure (
            <a
              href={`${REPO}/blob/01d3fc6/benchmarks/ci/README.md`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              benchmarks/ci/README.md at 01d3fc6
            </a>
            ). The re-run pass fixed that, and supplied 19 of the 24 multi-commit <C>not_change</C> cases.
          </p>
        </Section>

        <Section heading="How to check your own benchmark">
          <p>You need only your labels file and your pipeline code.</p>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              <span className="text-ink">List the cheap features.</span> Everything a model can see without reading
              the evidence: commit count, files changed, log size, failed jobs, repository, mining source.
            </li>
            <li>
              <span className="text-ink">Cross-tab each against the label.</span> Flag any feature whose distribution
              differs by class.
            </li>
            <li>
              <span className="text-ink">Score a one-feature rule.</span> One threshold, the benchmark&apos;s real
              metric, the held-out split. That is the floor every model must beat. Publish it next to the trivial
              baseline.
            </li>
            <li>
              <span className="text-ink">Trace each flagged feature to the line that computes it.</span> Check that
              every source computes it the same way. Mine did not.
            </li>
            <li>
              <span className="text-ink">Report on a slice where the feature is constant.</span> For rootcause that
              is single-commit cases, where the rule above reduces to &ldquo;blame the head commit&rdquo;.
            </li>
            <li>
              <span className="text-ink">Commit the slice before the held-out run,</span> and name it in the
              registered comparisons.
            </li>
          </ol>
          <p>Step 2 is a few lines:</p>
          <pre className="overflow-x-auto border border-line bg-panel-face p-4 font-mono text-sm leading-relaxed text-ink">
            {SNIPPET}
          </pre>
          <p>
            Step 5 has a trap: read the slice with balanced accuracy. The held-out single-commit slice has 96 cases,
            73 <C>change</C> and 23 <C>not_change</C> (counted from <F path="benchmarks/ci/labels.csv" />). Blaming
            the head commit there is right on 73 of 96, a raw 76%, above the leak rule&apos;s headline. Its balanced
            accuracy is 50%, which is what a rule with no information should get.
          </p>
        </Section>

        <Section heading="What changed in the results">
          <p>
            The reporting changed in three ways (<F path="docs/ci-benchmark.md" />, <F path="sweeps/ci-test.yaml" />
            ):
          </p>
          <ul className="list-disc space-y-3 pl-6">
            <li>Each class is scored separately, and their mean, balanced accuracy, is the headline.</li>
            <li>
              The commit-count rule is a second baseline. A model has to beat it, not only &ldquo;blame the head
              commit&rdquo;.
            </li>
            <li>
              Every registered held-out comparison is also read on single-commit cases. The sweep config names this as
              a known shortcut, and it was committed before any model ran on the test cases.
            </li>
          </ul>
          <p>
            Held-out baselines, from <F path="benchmarks/ci/README.md#baselines">benchmarks/ci/README.md</F>:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-base">
              <thead>
                <tr className="border-b border-line font-mono text-xs text-ink-faint">
                  <th className="py-2 pr-4 font-normal">test split, 117 cases</th>
                  <th className="py-2 pr-4 font-normal">change</th>
                  <th className="py-2 pr-4 font-normal">not_change</th>
                  <th className="py-2 font-normal">all</th>
                </tr>
              </thead>
              <tbody className="tabular">
                {BASELINES.map((row) => (
                  <tr key={row.label} className="border-b border-line">
                    <td className="py-2 pr-4 text-ink">{row.label}</td>
                    <td className="py-2 pr-4">{row.change}</td>
                    <td className="py-2 pr-4">{row.notChange}</td>
                    <td className="py-2">{row.all}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The 75% is raw accuracy. Balanced, the rule scores 66% ((73/79 + 15/38) / 2), against 47% for the head
            commit.
          </p>
          <p>
            On the committed dev pilot (
            <a
              href={`${REPO}/tree/main/results/sweeps/ci-dev-pilot-2026-11-23`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              results/sweeps/ci-dev-pilot-2026-11-23
            </a>
            , one repeat, joined with <C>labels.csv</C>), Haiku 5.5 goes from 80% balanced on all 51 cases to 76% on
            the 40 single-commit cases, and Opus 5.5 stays at 98%. Dev is the tuning split and one repeat is thin, so
            this shows the slice works, not that Haiku uses the leak.
          </p>
          <p>
            The held-out model results are not committed. The README and <C>docs/ci-benchmark.md</C> still show TODO
            for every CI model number, so no published result has moved. What moved is the bar those results will be
            read against.
          </p>
        </Section>

        <Section heading="Limits">
          <ul className="list-disc space-y-3 pl-6">
            <li>
              <span className="text-ink">The slice is small.</span> It keeps 23 of the 38 held-out{' '}
              <C>not_change</C> cases. At 12 of 23, the 95% Wilson interval is 33% to 71%.
            </li>
            <li>
              <span className="text-ink">The slice removes one leak.</span> All 37 re-run cases come from 16
              repositories with no <C>change</C> case. The repository split stops dev from teaching which test
              repositories those are. It does not stop a model from reading a repository&apos;s style.
            </li>
            <li>
              <span className="text-ink">Raw and balanced disagree.</span> The README leads with the raw 75%. The
              balanced 66% is the fair comparison with model results.
            </li>
            <li>
              <span className="text-ink">The labels were reviewed, not blind.</span> My rules proposed every rule
              label, and I judged them.
            </li>
          </ul>
          <p>
            When a benchmark comes from more than one source, every field the pipeline computes is a candidate leak.
            Score a one-feature rule on each before you score a model.
          </p>
        </Section>
      </div>
    </article>
  )
}
