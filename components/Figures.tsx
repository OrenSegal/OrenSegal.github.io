import type { JSX } from 'react'
import { Apple, Banana, Carrot, Cherry, Croissant, Egg, Fish, Milk } from 'lucide-react'

// The data behind each call on the home page. Every number is copied from the
// source named above its figure. Blue marks the result the call is about and
// grey marks what it is compared with; every value is also printed as text.

const caption = 'mt-4 max-w-[60ch] text-sm leading-snug text-ink2'

type Row = { label: string; value: number; shown: string; note?: string; mine?: boolean }

function Bars({ rows, max, unit }: { rows: Row[]; max: number; unit: string }) {
  return (
    <ul className="space-y-4 tabular" aria-label={unit}>
      {rows.map((r) => (
        <li key={r.label} title={`${r.label}: ${r.shown}`}>
          <p className="flex items-baseline justify-between gap-4 text-base">
            <span className={r.mine ? 'font-semibold' : ''}>{r.label}</span>
            {r.note && <span className="flex-shrink-0 text-ink2">{r.note}</span>}
          </p>
          <p className="mt-1.5 flex items-center gap-3">
            <span
              className={`h-5 min-w-[3px] rounded-r ${r.mine ? 'bg-accent' : 'bg-neutral'}`}
              style={{ width: `calc((100% - 7rem) * ${r.value / max})` }}
            />
            <span className="flex-shrink-0 text-base font-semibold">{r.shown}</span>
          </p>
        </li>
      ))}
    </ul>
  )
}

// rootcause README and docs/ci-benchmark.md: 117 held-out failed pull-request runs.
// The cost is published as a ratio, so the strongest model alone is set to 1.
function Cascade() {
  return (
    <figure>
      <Bars
        unit="Estimated cost per solved case, with the strongest model alone set to 1"
        max={1}
        rows={[
          { label: 'Small model first, strongest when flagged', value: 1 / 6, shown: 'about 1/6', note: '95% accurate', mine: true },
          { label: 'Strongest model on every case', value: 1, shown: '1', note: '97% accurate' },
        ]}
      />
      <figcaption className={caption}>Estimated cost per solved case, with the strongest model alone set to 1. Balanced accuracy on 117 held-out failed builds from public repositories.</figcaption>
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

function Mutants() {
  return (
    <figure>
      <ol className="border-b border-rule">
        {MUTANTS.map(([change, result]) => (
          <li key={change} className="flex items-baseline justify-between gap-4 border-t border-rule py-2 text-[0.9375rem] leading-snug">
            <span>{change}</span>
            <span className="label flex-shrink-0">{result}</span>
          </li>
        ))}
      </ol>
      <figcaption className={caption}>The 12 broken copies of the instructions, and what the eval suite did with each.</figcaption>
    </figure>
  )
}

// Reshet: only the year-over-year ratio is published, so the first year is set to 100.
function Revenue() {
  return (
    <figure>
      <Bars
        unit="Revenue per ad, with fiscal 2021 set to 100"
        max={117}
        rows={[
          { label: 'FY2022, the first year with the model', value: 117, shown: '117', mine: true },
          { label: 'FY2021, priced by rule of thumb', value: 100, shown: '100' },
        ]}
      />
      <figcaption className={caption}>Revenue per ad, with FY2021 set to 100.</figcaption>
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

// Shelfie: scan-replay-eval, 2026-12-14. Visit 1 sends 8 crops ($0.003763), later visits 2 ($0.001182).
const FOODS = [Milk, Egg, Carrot, Apple, Fish, Croissant, Banana, Cherry]
const VISITS = [
  { label: 'First visit', note: '8 sent to the cloud', sent: [0, 1, 2, 3, 4, 5, 6, 7] },
  { label: 'Repeat visit', note: '2 sent, 69% cheaper', sent: [2, 6] },
]

function Shelf() {
  return (
    <figure className="space-y-6">
      {VISITS.map((v) => (
        <div key={v.label} role="img" aria-label={`${v.label}: ${v.note}`}>
          <div className="grid max-w-md grid-cols-8 gap-1 border-b-2 border-ink pb-1">
            {FOODS.map((Food, i) => (
              <span
                key={i}
                className={`flex aspect-square items-center justify-center rounded-sm ${v.sent.includes(i) ? 'bg-accent text-accent-ink' : 'text-ink2'}`}
              >
                <Food className="h-3/5 w-3/5" strokeWidth={1.5} aria-hidden="true" />
              </span>
            ))}
          </div>
          <p className="mt-2 flex max-w-md justify-between text-base">
            <span className="font-semibold">{v.label}</span>
            <span className="text-ink2">{v.note}</span>
          </p>
        </div>
      ))}
      <figcaption className={caption}>The same eight foods on each visit. Filled means the crop went to the cloud model.</figcaption>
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
      <div className="label mt-2 flex justify-between tabular" aria-hidden="true">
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
      <div className="bg-[#10100f] p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ny-noise.svg" alt="Dot map of New York City noise complaints, densest in upper Manhattan, the Bronx and central Brooklyn" width={1012} height={993} loading="lazy" className="w-full" />
      </div>
      <div className="mt-6">
        <Bars
          unit="Share of deviance explained in held-out areas"
          max={100}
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

export const FIGURES: Record<string, () => JSX.Element> = {
  rootcause: Cascade,
  litmus: Mutants,
  reshet: Revenue,
  kashcash: Drops,
  shelfie: Shelf,
  toll: Toll,
}

// Figures a project page shows in its header, keyed by project id.
export const PROJECT_FIGURES: Record<string, (() => JSX.Element) | undefined> = {
  litmus: Mutants,
  'ny-noise': Noise,
  'nyc-congestion-pricing-dbt': Toll,
}
