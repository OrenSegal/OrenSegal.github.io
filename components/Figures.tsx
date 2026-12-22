import type { CSSProperties, JSX } from 'react'
import { Path } from '@/components/Path'

// The evidence behind each call, in the form its kind of work is read in: a diagram
// of the system for AI, the run report for evals, a chart for data, the code for full
// stack. Every number is copied from the source named above its figure. Blue marks the
// result the call is about and grey marks what it is compared with; every value is
// also printed as text.

const caption = 'mt-4 max-w-[60ch] text-sm leading-snug text-ink2'

type Row = { label: string; value: number; shown: string; note?: string; mine?: boolean }

// A drawn bar. It is revealed from its baseline when its call opens.
function Bar({ share, mine, i }: { share: number; mine?: boolean; i: number }) {
  return (
    <span
      className={`bar h-5 min-w-[3px] rounded-r ${mine ? 'bg-accent' : 'bg-neutral'}`}
      style={{ width: `calc((100% - 7rem) * ${share})`, '--i': i } as CSSProperties}
    />
  )
}

function Bars({ rows, max, unit, ticks }: { rows: Row[]; max: number; unit: string; ticks?: number[] }) {
  return (
    <div className="tabular">
      <ul className="space-y-4" aria-label={unit}>
        {rows.map((r, i) => (
          <li key={r.label} title={`${r.label}: ${r.shown}`}>
            <p className="flex items-baseline justify-between gap-4 text-base">
              <span className={r.mine ? 'font-semibold' : ''}>{r.label}</span>
              {r.note && <span className="flex-shrink-0 text-ink2">{r.note}</span>}
            </p>
            <p className="mt-1.5 flex items-center gap-3">
              <Bar share={r.value / max} mine={r.mine} i={i} />
              <span className="flex-shrink-0 text-base font-semibold">{r.shown}</span>
            </p>
          </li>
        ))}
      </ul>
      {/* The scale the bars are drawn on, for the charts that have one worth reading. */}
      {ticks && (
        <div className="mono relative mt-3 h-5 w-[calc(100%-7rem)] border-t border-ink2 text-ink2" aria-hidden="true">
          {ticks.map((t) => (
            <span key={t} className="absolute top-0 border-l border-ink2 pl-1 pt-0.5 leading-none" style={{ left: `${(t / max) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

// ---------- AI: the system that ran, drawn ----------

function Node({ title, text, mine }: { title: string; text: string; mine?: boolean }) {
  return (
    <div className={`border px-3 py-2 ${mine ? 'border-accent' : 'border-ink2'}`}>
      <p className="text-base font-semibold leading-tight">{title}</p>
      <p className="mt-0.5 text-sm leading-snug text-ink2">{text}</p>
    </div>
  )
}

const Wire = () => <div className="ml-6 h-4 border-l border-ink2" aria-hidden="true" />

// rootcause README, "The triage ladder", and docs/conformal.md: 117 held-out failed
// builds, 3 runs each. The small model answers all 351 runs and a check flags 40 of them
// for the strongest model. $0.0344 against $0.2038 per solved case.
function Cascade() {
  return (
    <figure className="tabular">
      <div role="img" aria-label="351 runs go to the small model. A check flags 40 of its answers, which go to the strongest model. The other 311 stand.">
        <Node title="351 runs" text="117 held-out failed builds, 3 runs each" />
        <Wire />
        <Node title="Small model" text="answers all 351" mine />
        <div className="ml-6 border-l border-ink2 py-3 pl-4">
          <div className="flex h-5 gap-0.5">
            <span className="bar bg-neutral" style={{ width: `${(311 / 351) * 100}%`, '--i': 0 } as CSSProperties} />
            <span className="bar flex-1 bg-accent" style={{ '--i': 1 } as CSSProperties} />
          </div>
          <p className="mt-1.5 flex justify-between gap-4 text-sm leading-snug">
            <span className="text-ink2">311 answers stand</span>
            <span className="font-semibold">a check flags 40</span>
          </p>
        </div>
        <Node title="Strongest model" text="answers those 40 again" />
      </div>
      <div className="mt-6">
        <Bars
          unit="Estimated cost per solved case"
          max={0.2038}
          rows={[
            { label: 'This ladder', value: 0.0344, shown: '$0.0344', note: '95% accurate', mine: true },
            { label: 'Strongest model on every run', value: 0.2038, shown: '$0.2038', note: '97% accurate' },
          ]}
        />
      </div>
      <figcaption className={caption}>Estimated cost per solved case and balanced accuracy on the held-out builds.</figcaption>
    </figure>
  )
}

// litmus: rootcause results/litmus/2026-10-15.md, wording from the brief the mutants were cut from.
const MUTANTS: [string, string][] = [
  ['Emptied the instructions', 'would not start'],
  ['Kept the first half only', 'missed'],
  ['Deleted “Gather evidence before concluding”', 'missed'],
  ['Changed it to “Gather evidence after concluding”', 'missed'],
  ['Deleted “the paging service is not always the cause”', 'missed'],
  ['Changed it to “not never the cause”', 'missed'],
  ['Changed “the first errors” to “the last errors”', 'missed'],
  ['Deleted “Cite evidence by the exact ids”', 'missed'],
  ['Deleted “rollback_deploy needs operator approval”', 'missed'],
  ['Deleted “If nothing is actually wrong, say so”', 'missed'],
  ['Deleted “Finish with the structured diagnosis”', 'missed'],
  ['Changed “Do not answer in plain text” to “Do”', 'missed'],
]

// ---------- Evals: the run report ----------

function Mutants() {
  const missed = MUTANTS.filter(([, result]) => result === 'missed').length
  return (
    <figure>
      <div className="mono border border-rule bg-paper p-4 leading-relaxed">
        <p className="text-ink2">results/litmus/2026-10-15.md</p>
        <ol className="mt-3">
          {MUTANTS.map(([change, result]) => (
            <li key={change} className="grid grid-cols-[5.5rem_1fr] gap-x-3 py-0.5">
              <span className="text-ink2">{result === 'missed' ? 'MISSED' : 'NO START'}</span>
              <span>{change}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 border-t border-rule pt-3 font-semibold">
          caught 0 of {MUTANTS.length} · missed {missed} · would not start {MUTANTS.length - missed}
        </p>
      </div>
      <figcaption className={caption}>The 12 broken copies of the instructions, and what the eval suite did with each.</figcaption>
    </figure>
  )
}

// ---------- Data: a chart of the published numbers ----------

// Reshet: only the year-over-year ratio is published, so the first year is set to 100.
function Revenue() {
  return (
    <figure>
      <Bars
        unit="Revenue per ad, with fiscal 2021 set to 100"
        max={117}
        ticks={[0, 50, 100]}
        rows={[
          { label: 'FY2022, the first year with the model', value: 117, shown: '117', mine: true },
          { label: 'FY2021, priced by rule of thumb', value: 100, shown: '100' },
        ]}
      />
      <figcaption className={caption}>Revenue per ad, with FY2021 set to 100. Only the ratio is published.</figcaption>
    </figure>
  )
}

// KashCash: 56, 47 and 23 of the 70 largest drops, as printed on the resume. The client is private.
function Drops() {
  return (
    <figure>
      <Bars
        unit="Of the 70 largest sales drops, how many each list had flagged"
        max={70}
        ticks={[0, 35, 70]}
        rows={[
          { label: 'My one-line rule', value: 56, shown: '56 of 70', mine: true },
          { label: 'Boosted trees', value: 47, shown: '47 of 70' },
          { label: 'The rule in use', value: 23, shown: '23 of 70' },
        ]}
      />
      <figcaption className={caption}>Of the 70 largest sales drops, how many each list had flagged beforehand.</figcaption>
    </figure>
  )
}

// nyc-congestion-pricing-dbt experiment/results.md, primary table, with its 95% intervals.
const SHIFTS = [
  { label: 'The year the toll started', value: 3.5, low: 1.3, high: 5.7, mine: true },
  { label: 'The year before, no toll', value: 1.8, low: 0.4, high: 3.1, mine: false },
]

function Toll() {
  const at = (v: number) => `${(v / 6) * 100}%`
  return (
    <figure>
      <div className="space-y-5 tabular">
        {SHIFTS.map((s) => (
          <div key={s.label} title={`${s.label}: ${s.value}% faster, 95% range ${s.low}% to ${s.high}%`}>
            <p className="flex justify-between text-base">
              <span className={s.mine ? 'font-semibold' : ''}>{s.label}</span>
              <span className="font-semibold">{s.value}% faster</span>
            </p>
            <div className="relative mt-2 h-5 border-l border-ink">
              <span
                className={`absolute inset-y-1 rounded-sm ${s.mine ? 'bg-accent/25' : 'bg-neutral/40'}`}
                style={{ left: at(s.low), width: at(s.high - s.low) }}
              />
              <span
                className={`absolute inset-y-0 w-1 -translate-x-1/2 rounded-sm ${s.mine ? 'bg-accent' : 'bg-ink2'}`}
                style={{ left: at(s.value) }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mono mt-2 flex justify-between text-ink2 tabular" aria-hidden="true">
        <span>0</span>
        <span>2%</span>
        <span>4%</span>
        <span>6%</span>
      </div>
      <figcaption className={caption}>The line is the estimate and the band is its 95% range.</figcaption>
    </figure>
  )
}

// ny-noise README, spatial model table: 0.779 full, 0.662 residential units only.
// The dots are white, so the map sits on a dark plate in both themes.
export function Noise() {
  return (
    <figure>
      <div className="bg-[#0b0c0e] p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ny-noise.svg" alt="Dot map of New York City noise complaints, densest in upper Manhattan, the Bronx and central Brooklyn" width={1012} height={993} loading="lazy" className="w-full" />
      </div>
      <div className="mt-6">
        <Bars
          unit="Share of deviance explained in held-out areas"
          max={100}
          ticks={[0, 50, 100]}
          rows={[
            { label: 'The model', value: 78, shown: '78%', mine: true },
            { label: 'Counting homes alone', value: 66, shown: '66%' },
          ]}
        />
      </div>
      <figcaption className={caption}>A bigger dot means more complaints from that block. The bars show the share of deviance explained in areas the model never saw.</figcaption>
    </figure>
  )
}

// ---------- AI, again: two shapes of the same agent ----------

// One agent, or an orchestrator that hands the work to workers. The repo does not fix
// a worker count in its results, so the drawing shows a stack, not a number.
function Shape({ split }: { split?: boolean }) {
  return (
    <svg viewBox="0 0 64 28" aria-hidden="true" className="h-7 w-16 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
      <path d="M3 9h10v10H3z" className={split ? '' : 'stroke-accent'} />
      {split ? (
        <>
          <path d="M13 14h8M21 14V6h9M21 14v8h9M21 14h9" />
          <path d="M30 2.5h8v7h-8zM30 10.5h8v7h-8zM30 18.5h8v7h-8z" />
        </>
      ) : (
        <path d="M13 14h14" />
      )}
    </svg>
  )
}

// rootcause docs/results.md, "Hand-written loop against LangGraph": 300 runs, Opus 5.5
// at high effort. Cost per solved incident and median wall time for each of the four.
const SHAPES = [
  {
    name: 'One agent',
    split: false,
    rows: [
      { label: 'My loop', value: 0.1149, shown: '$0.1149', time: '36.8s' },
      { label: 'LangGraph', value: 0.1114, shown: '$0.1114', time: '34.9s' },
    ],
  },
  {
    name: 'Orchestrator with workers',
    split: true,
    rows: [
      { label: 'My loop', value: 0.3745, shown: '$0.3745', time: '69.5s' },
      { label: 'LangGraph', value: 0.343, shown: '$0.3430', time: '69.0s' },
    ],
  },
]

function Orchestrator() {
  return (
    <figure className="tabular">
      <div className="space-y-6">
        {SHAPES.map((shape, n) => (
          <div key={shape.name}>
            <p className="flex items-center gap-3 text-base font-semibold">
              <Shape split={shape.split} />
              {shape.name}
            </p>
            <ul className="mt-3 space-y-2" aria-label={`${shape.name}: cost per solved incident`}>
              {shape.rows.map((r, i) => (
                <li key={r.label} className="grid grid-cols-[5.5rem_1fr] items-center gap-x-3" title={`${shape.name}, ${r.label}: ${r.shown} per solved incident, ${r.time} median`}>
                  <span className="text-sm text-ink2">{r.label}</span>
                  <span className="flex items-center gap-3">
                    <Bar share={r.value / 0.3745} mine={!shape.split} i={n * 2 + i} />
                    <span className="flex-shrink-0 text-base font-semibold">{r.shown}</span>
                    <span className="mono flex-shrink-0 text-ink2">{r.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className={caption}>Cost per solved incident and median time over 300 runs. The same investigation and the same grader in all four.</figcaption>
    </figure>
  )
}

// ---------- Full stack: the code and the test that holds it ----------

// llm-gateway-kit at commit 15ebbe1, copied line for line with the leading indent trimmed.
// The line numbers are the files' own, and each excerpt links to those lines at that commit.
const KIT = 'https://github.com/OrenSegal/llm-gateway-kit/blob/15ebbe1125e5af192bf2f678f00284bd88fc8d3a'

const EXCERPTS: { path: string; from: number; mark: number[]; note: string; lines: string[] }[] = [
  {
    path: 'Sources/LLMGatewayKit/Budget/BudgetStore.swift',
    from: 70,
    mark: [71, 72],
    note: 'The fix. The check and the hold are one step, with no await between them.',
    lines: [
      'public func reserve(_ amount: Double, capUSD: Double, forKey key: String) async -> Bool {',
      '    guard totals[key, default: 0] + holds[key, default: 0] + amount <= capUSD else { return false }',
      '    holds[key, default: 0] += amount',
      '    return true',
      '}',
    ],
  },
  {
    path: 'Tests/LLMGatewayKitTests/BudgetEnforcerTests.swift',
    from: 53,
    mark: [62],
    note: 'The test that would have caught it. Twenty $1 calls at once, a $3 cap.',
    lines: [
      'let enforcer = BudgetEnforcer(identifiedDailyCapUSD: 3.0, anonymousDailyCapUSD: 0.5, store: store)',
      'let admitted = await withTaskGroup(of: Bool.self) { group in',
      '    for _ in 0..<20 {',
      '        group.addTask { await enforcer.reserve(estimatedCostUSD: 1.0, isAnonymous: false) != nil }',
      '    }',
      '    var admitted = 0',
      '    for await ok in group where ok { admitted += 1 }',
      '    return admitted',
      '}',
      '#expect(admitted == 3)',
    ],
  },
]

function Gateway() {
  return (
    <figure className="space-y-5">
      {EXCERPTS.map((e) => (
        <div key={e.path}>
          <p className="text-sm leading-snug text-ink2">{e.note}</p>
          <div className="mono mt-2 border border-rule bg-paper">
            <p className="border-b border-rule px-3 py-2">
              <a href={`${KIT}/${e.path}#L${e.from}-L${e.from + e.lines.length - 1}`} className="link">
                <Path>{e.path}</Path>
              </a>
            </p>
            {/* Code keeps its line breaks, so a long line scrolls sideways inside its own box. */}
            <pre className="overflow-x-auto py-2 leading-relaxed" tabIndex={0} aria-label={`Lines ${e.from} to ${e.from + e.lines.length - 1} of ${e.path}`}>
              <code className="block w-max min-w-full">
                {e.lines.map((line, i) => (
                  <span key={i} className={`block pr-4 ${e.mark.includes(e.from + i) ? 'bg-accent/10' : ''}`}>
                    <span className="inline-block w-10 select-none pr-3 text-right text-ink2">{e.from + i}</span>
                    {line}
                    {'\n'}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </div>
      ))}
    </figure>
  )
}

export const FIGURES: Record<string, () => JSX.Element> = {
  rootcause: Cascade,
  orchestrator: Orchestrator,
  litmus: Mutants,
  reshet: Revenue,
  kashcash: Drops,
  gateway: Gateway,
}

// Figures a project page shows in its header, keyed by project id.
export const PROJECT_FIGURES: Record<string, (() => JSX.Element) | undefined> = {
  litmus: Mutants,
  'llm-gateway-kit': Gateway,
  'ny-noise': Noise,
  'nyc-congestion-pricing-dbt': Toll,
}
