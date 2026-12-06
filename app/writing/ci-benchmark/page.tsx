import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const title = 'Did the change break the build?'
const description =
  'A benchmark of 168 real failed CI runs from 55 Python repositories, split by repository. On 117 held-out cases, balanced accuracy runs from 47% for blaming the head commit to 97% for Opus 5.5; a replayed triage ladder reaches 91% at an estimated tenth of the cost per solved case.'

export const metadata: Metadata = {
  title: `${title} | Oren Segal`,
  description,
  openGraph: { title, description, type: 'article', url: './', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
}

const REPO = 'https://github.com/OrenSegal/rootcause'
const DOC = `${REPO}/blob/main/docs/ci-benchmark.md`
const linkClass =
  'text-ink underline decoration-accent-dim underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'

// Every figure on this page is quoted from rootcause docs/ci-benchmark.md and the files it
// names (results/sweeps/ci-test-2026-11-23/, benchmarks/ci/README.md). Nothing is recomputed
// here. "balanced" is balanced accuracy: the mean of the two per-class accuracies.
const rows: { label: string; note?: string; change: string; notChange: string; balanced: string; cost: string }[] = [
  { label: 'head commit', note: 'baseline, no model', change: '94%', notChange: '0%', balanced: '47%', cost: '$0' },
  { label: 'commit-count rule', note: 'baseline, no model', change: '92%', notChange: '39%', balanced: '66%', cost: '$0' },
  { label: 'rules', note: 'answered cases only: 77 of 117', change: '79%', notChange: '97%', balanced: '88%', cost: '$0' },
  { label: 'Haiku 5.5', change: '64%', notChange: '87%', balanced: '75%', cost: '$0.0116' },
  { label: 'Haiku 5.5, cite line', change: '79%', notChange: '93%', balanced: '86%', cost: '$0.0104' },
  { label: 'Sonnet 5.5, cite line', change: '99%', notChange: '93%', balanced: '96%', cost: '$0.1252' },
  { label: 'Opus 5.5, cite line', change: '100%', notChange: '95%', balanced: '97%', cost: '$0.2003' },
  { label: 'ladder', note: 'replayed from the sweep, not run live', change: '87%', notChange: '96%', balanced: '91%', cost: '$0.0170 (estimated)' },
]

const before: { heading: string; paragraphs: string[] }[] = [
  {
    heading: 'The benchmark',
    paragraphs: [
      '168 failed GitHub Actions runs on pull requests from 55 public Python repositories. Each case is one failed run: its job tree, the failed jobs\' log lines, and the commits under test with the files each changed. The truth is one of two classes. In 108 cases a commit under test caused the failure, and the truth names that commit. In 60 cases something else did: a flaky test, a network error, a runner fault or an upstream release.',
      'The cases come from two mining passes. The first took red-to-green pairs on pull-request branches and proposed a label from what the fix touched. The second took runs whose first attempt failed and whose re-run of the same commit passed.',
      'The split is by repository. Dev has 51 cases from 16 repositories. The held-out test set has 117 cases from 39 other repositories. Everything that was tuned was tuned on dev.',
    ],
  },
  {
    heading: 'How the labels were made, and what that limits',
    paragraphs: [
      'The label review was not blind. My own rules proposed every rule label, and my review judged the proposed label against the failed log. A blind audit with an agreement figure was planned and was not run, so no agreement figure exists. The rules\' blind spots are the benchmark\'s blind spots. Read every number below with that in mind.',
    ],
  },
  {
    heading: 'Why balanced accuracy',
    paragraphs: [
      'An answer passes when it gets the class right and, for a change-caused case, cites the guilty commit. The classes are unequal, so a one-sided answer can score well on raw accuracy. I report accuracy on each class and their mean, balanced accuracy.',
      'Two baselines show why. Blaming the head commit names the guilty commit in 94% of change-caused cases and fails every other case: 47% balanced accuracy. The second baseline uses a leak in the data. Cases the change did not cause more often have several commits under test, so answering "not caused by the change" whenever there is more than one commit, and blaming the head commit otherwise, gets 75% raw accuracy and 66% balanced accuracy on the held-out set without reading a log. A model has to beat that. Every comparison is also read on single-commit cases, where the leak gives nothing.',
    ],
  },
  {
    heading: 'A triage ladder',
    paragraphs: [
      'Most CI failures do not need the strongest model. The ladder sends each case down three rungs. First, four deterministic rules answer only when they are sure, and abstain otherwise. Second, a cheap model answers what the rules leave. Third, a strong model answers only when a free check flags the cheap answer as likely wrong. One check was kept for that, chosen on dev: a change-caused answer that cites no commit.',
      'The ladder result here is replayed, not run live. It is computed from the finished sweep with no new model call: repeat i of the cheap model pairs with repeat i of the strong model, and an escalated case is charged for both runs. So the ladder\'s cost is an estimate from that replay, not a measured bill.',
    ],
  },
  {
    heading: 'Registered before the held-out run',
    paragraphs: [
      'The held-out sweep configuration was committed on 2026-11-23, before any model ran on the test cases. The first model run started on 2026-12-04. The configuration fixes the grade, the brief, the rules, the escalating check and the comparisons to read: each model against the head-commit baseline; Haiku with and without the brief line that asks for the guilty commit\'s id (the "cite line"); Haiku against Opus; and the ladder against Opus alone. Six configurations, three repeats, 117 cases: 2,106 runs, 0 harness errors, $121.96 in model cost.',
    ],
  },
]

const after: { heading: string; paragraphs: string[] }[] = [
  {
    heading: 'What the readings say',
    paragraphs: [
      'A verdict of "better" needs two tests to agree: the paired resampled interval excludes zero, and the sign test on the cases where the two configurations disagree is significant. When they disagree, the verdict is "no detectable difference".',
      'The cite line holds on unseen repositories. Haiku with the line is better than Haiku without it by 12.5 points (interval 6.3 to 19.1; 42 cases better, 16 worse; p = 0.001). The gain is on change-caused cases, 64% to 79%, where an answer with no commit fails.',
      'Opus is better than Haiku, both with the cite line, by 14.5 points (interval 10.0 to 19.4; 38 cases better, 2 worse; p < 0.001). Opus costs 19 times as much per run.',
      'Sonnet and Opus beat the head-commit baseline overall (by 33.9 and 35.0 points) and on single-commit cases (by 20.5 and 21.9 points). Haiku with the cite line does not clearly beat it: the gap is 20.5 points overall, but the sign test does not agree (42 cases better, 33 worse, p = 0.36), so the verdict is no detectable difference. On a single-commit change-caused case the head commit is the guilty commit, so that baseline is correct by construction there, and Haiku loses too many of those cases.',
    ],
  },
  {
    heading: 'The ladder against Opus alone, with the Holm caveat',
    paragraphs: [
      'On the replay, Opus alone is better than the ladder by 8.5 points (interval 3.1 to 14.2; 12 cases better, 2 worse; p = 0.013). The registration has 21 readings, and this one does not survive a Holm correction over them: Holm p = 0.078. So it is a probable loss of 3 to 14 points, not a confirmed one. 16 of the 21 readings survive the correction.',
      'On cost, the replayed ladder comes to an estimated $0.0189 per solved case against $0.2038 for Opus alone, 10.8 times cheaper per solved case. The trade is a probable loss of some balanced accuracy for about a tenth of the cost, and this benchmark cannot yet say how large the loss is.',
      'The rules answered 77 of the 117 held-out cases, and 198 of their 231 answered runs were correct (86%). The escalating check flagged 24 Haiku runs on cases where the rules abstained, and all 24 were wrong answers.',
    ],
  },
  {
    heading: 'What this does not show',
    paragraphs: [
      'The ladder was not run live. A live run could differ from the replay in accuracy and in cost.',
      'The labels were reviewed, not blind, by the same person whose rules proposed them. No agreement figure exists.',
      'The class the change did not cause is mostly one kind: 37 of its 60 cases are failures that passed on re-run. Upstream releases and base-branch breaks are a handful of cases.',
      'The number of commits under test leaks the class, which is why each comparison is also read on single-commit cases. One rule\'s precision is inflated by how cases were mined: it uses the same error patterns the miner used to propose labels.',
      'The held-out set has 38 cases the change did not cause. That gives a per-class interval about 30 points wide, and a gap on that class smaller than about 20 points cannot be detected.',
      'The rules and the escalating check were tuned on dev. The held-out numbers above are their first on unseen repositories.',
    ],
  },
]

function Sections({ items }: { items: { heading: string; paragraphs: string[] }[] }) {
  return (
    <>
      {items.map((section) => (
        <section key={section.heading} className="mt-12">
          <h2 className="mb-4 text-2xl font-medium text-ink">{section.heading}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink-dim">
            {section.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

export default function CiBenchmarkPage() {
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
        <p className="mt-3 font-mono text-xs text-ink-faint">rootcause · registered 2026-11-23, held-out runs from 2026-12-04</p>

        <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-dim">
          <p>
            When a pull request&apos;s CI run fails, the first question is whether the change
            under test caused it. If it did, the author fixes the code. If it did not, someone
            re-runs the job, pins a dependency or reports a flaky test. Getting it wrong either
            way wastes time. I built a benchmark of real CI failures in{' '}
            <a href={REPO} target="_blank" rel="noopener noreferrer" className={linkClass}>
              rootcause
            </a>{' '}
            that asks that question, and compared a cheap triage pipeline with the strongest
            model on its own.
          </p>
        </div>

        <Sections items={before} />

        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-medium text-ink">Results on the held-out set</h2>
          <figure>
            <figcaption className="mb-5 text-sm leading-relaxed text-ink-dim">
              117 held-out cases from 39 repositories, 3 runs per case. &quot;change&quot; and
              &quot;not change&quot; are accuracy on each class; &quot;balanced&quot; is balanced
              accuracy, their mean. Cost is per run. The ladder row is replayed from the sweep
              and its cost is an estimate.
            </figcaption>
              <table className="w-full border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="font-mono text-xs text-ink-faint">
                    <th scope="col" className="pb-2 pr-3 text-left font-normal">configuration</th>
                    <th scope="col" className="pb-2 pr-2 text-right align-bottom font-normal sm:pr-3">change</th>
                    <th scope="col" className="pb-2 pr-2 text-right align-bottom font-normal sm:pr-3">not change</th>
                    <th scope="col" className="pb-2 pr-2 text-right align-bottom font-normal sm:pr-3">balanced accuracy</th>
                    <th scope="col" className="pb-2 text-right font-normal">cost per run</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label} className="border-t border-line align-top">
                      <th scope="row" className="py-2.5 pr-3 text-left font-normal text-ink">
                        {r.label}
                        {r.note && <span className="block font-mono text-xs text-ink-faint">{r.note}</span>}
                      </th>
                      <td className="py-2.5 pr-3 text-right tabular text-ink-dim">{r.change}</td>
                      <td className="py-2.5 pr-3 text-right tabular text-ink-dim">{r.notChange}</td>
                      <td className="py-2.5 pr-3 text-right tabular text-ink">{r.balanced}</td>
                      <td className="py-2.5 text-right tabular text-ink-dim">{r.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            <p className="mt-4 text-xs leading-relaxed text-ink-faint">
              The rules row covers only the 77 cases the rules answered, so it is not comparable
              with rows that answer all 117. Source:{' '}
              <a href={DOC} target="_blank" rel="noopener noreferrer" className={linkClass}>
                docs/ci-benchmark.md
              </a>
              .
            </p>
          </figure>
        </section>

        <Sections items={after} />

        <div className="mt-14 border-t border-line pt-8 text-sm leading-relaxed text-ink-dim">
          <p>
            The repo has the full write-up with every reading:{' '}
            <a href={DOC} target="_blank" rel="noopener noreferrer" className={linkClass}>
              docs/ci-benchmark.md
            </a>
            . The{' '}
            <a
              href={`${REPO}/blob/main/benchmarks/ci/README.md`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              data card
            </a>{' '}
            lists every case that was dropped or excluded, with its reason, and the{' '}
            <a
              href={`${REPO}/tree/main/results/sweeps/ci-test-2026-11-23`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              results directory
            </a>{' '}
            holds the runs and the Holm table.
          </p>
        </div>
      </div>
    </article>
  )
}
