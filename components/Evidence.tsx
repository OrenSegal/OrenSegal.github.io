import type { JSX } from 'react'
import { Apple, Banana, Carrot, Cherry, Croissant, Egg, Fish, Milk } from 'lucide-react'
import { ROWS } from '@/lib/rootcause-results'

// The data beside each claim on the home page. These never change when a claim
// is made false: comparing the two is the whole exercise. Every number is
// copied from the source named above its figure.

const caption = 'mt-5 max-w-[60ch] text-base leading-snug'
const COST_MAX = Math.max(...ROWS.map((r) => r.cost))

function Settings() {
  return (
    <figure>
      <table className="w-full border-separate border-spacing-y-2 text-left text-base">
        <thead>
          <tr className="align-bottom">
            <th scope="col" className="font-normal">Setup</th>
            <th scope="col" className="w-1/2 font-normal">Cost per solved incident</th>
            <th scope="col" className="pl-4 text-right font-normal">Passed</th>
          </tr>
        </thead>
        <tbody className="tabular">
          {ROWS.map((r) => (
            <tr key={r.label}>
              <th scope="row" className="pr-4 font-bold leading-tight">{r.label}</th>
              <td>
                <span className="flex items-center gap-2">
                  <span className="h-8 bg-current" style={{ width: `calc((100% - 4.5rem) * ${r.cost / COST_MAX})` }} />
                  ${r.cost.toFixed(4)}
                </span>
              </td>
              <td className="pl-4 text-right">{r.pass}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className={caption}>525 graded runs, 75 for each setup.</figcaption>
    </figure>
  )
}

// Reshet: only the published year-over-year ratio, so the first year is set to 100.
function Revenue() {
  return (
    <figure className="flex h-full items-end gap-[4%] tabular" aria-label="Per-ad revenue, with fiscal 2021 set to 100: fiscal 2022 is 117">
      {[
        { value: 100, note: 'Per-ad revenue in FY2021, set to 100' },
        { value: 117, note: 'FY2022, the first year with the model' },
      ].map((b) => (
        <div key={b.value} className="flex-1 bg-black p-4 text-bar-yellow md:p-6" style={{ height: `${(b.value / 117) * 100}%` }}>
          <p className="condensed text-[clamp(3rem,7vw,6rem)] font-extrabold leading-none">{b.value}</p>
          <p className="mt-2 text-balance text-base leading-snug">{b.note}</p>
        </div>
      ))}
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
    <figure className="space-y-10">
      {VISITS.map((v) => (
        <div key={v.label} role="img" aria-label={`${v.label}: ${v.note}`}>
          <div className="grid grid-cols-8 items-end border-b-8 border-black">
            {FOODS.map((Food, i) => (
              <span key={i} className={`flex aspect-square items-center justify-center ${v.sent.includes(i) ? 'bg-black text-bar-cyan' : ''}`}>
                <Food className="h-3/5 w-3/5" strokeWidth={1.5} aria-hidden="true" />
              </span>
            ))}
          </div>
          <p className="mt-3 flex justify-between text-lg">
            <span className="font-bold">{v.label}</span>
            <span>{v.note}</span>
          </p>
        </div>
      ))}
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
      <ul className="grid gap-x-12 md:grid-flow-col md:grid-cols-2 md:grid-rows-6">
        {MUTANTS.map(([change, result]) => (
          <li key={change} className="flex items-baseline justify-between gap-6 border-t-2 border-black py-3 text-lg leading-snug">
            <span>{change}</span>
            <span className="flex-shrink-0 font-bold">{result}</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

// KashCash: 56 and 23 of the 70 largest drops, as printed on the resume. The client is private.
function Drops() {
  return (
    <figure>
      <div className="grid grid-cols-2 gap-8 md:gap-12">
        {[
          { label: 'My rule', caught: 56 },
          { label: 'The rule in use', caught: 23 },
        ].map((r) => (
          <div key={r.label} role="img" aria-label={`${r.label}: ${r.caught} of 70 caught`}>
            <div className="grid grid-cols-7 gap-1.5 md:gap-3">
              {Array.from({ length: 70 }, (_, i) => (
                <span key={i} className={`aspect-square rounded-full border-2 border-white ${i < r.caught ? 'bg-white' : ''}`} />
              ))}
            </div>
            <p className="mt-6 text-lg font-bold">{r.label}</p>
          </div>
        ))}
      </div>
      <figcaption className={caption}>The 70 largest drops, one circle each. Filled means the list had flagged it.</figcaption>
    </figure>
  )
}

// ny-noise README, spatial model table: 0.779 full, 0.662 residential units only.
function Noise() {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/ny-noise.svg" alt="Dot map of New York City noise complaints, densest in upper Manhattan, the Bronx and central Brooklyn" width={1012} height={993} loading="lazy" className="w-full" />
      <div className="mt-6 space-y-3 text-lg tabular">
        {[
          { label: 'The model', value: 78 },
          { label: 'Homes alone', value: 66 },
        ].map((b) => (
          <div key={b.label} className="grid grid-cols-[8rem_1fr] items-center gap-3">
            <span className="font-bold">{b.label}</span>
            <span className="flex items-center gap-2">
              <span className="h-8 bg-white" style={{ width: `calc((100% - 3rem) * ${b.value / 100})` }} />
              {b.value}%
            </span>
          </div>
        ))}
      </div>
      <figcaption className={caption}>A bigger dot means more complaints from that block. The bars show the share of deviance explained in held-out areas.</figcaption>
    </figure>
  )
}

// nyc-congestion-pricing-dbt experiment/results.md, primary table, with its 95% intervals.
const SHIFTS = [
  { label: 'The year the toll started', value: 3.5, low: 1.3, high: 5.7 },
  { label: 'The year before, no toll', value: 1.8, low: 0.4, high: 3.1 },
]

function Toll() {
  const at = (v: number) => `${(v / 6) * 100}%`
  return (
    <figure>
      <div className="space-y-8 tabular">
        {SHIFTS.map((s) => (
          <div key={s.label}>
            <p className="flex justify-between text-lg">
              <span className="font-bold">{s.label}</span>
              <span>{s.value}% faster</span>
            </p>
            <div className="relative mt-2 h-14 border-l-4 border-white">
              <span className="absolute inset-y-0 bg-white/35" style={{ left: at(s.low), width: at(s.high - s.low) }} />
              <span className="absolute inset-y-0 w-2 -translate-x-1/2 bg-white" style={{ left: at(s.value) }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-base tabular" aria-hidden="true">
        <span>0</span>
        <span>2%</span>
        <span>4%</span>
        <span>6%</span>
      </div>
      <figcaption className={caption}>
        The line is the estimate and the band is its 95% range. My rule, set before I looked: if the year with no toll moves more than half as much, do not credit the toll.
      </figcaption>
    </figure>
  )
}

export const EVIDENCE: Record<string, () => JSX.Element> = {
  rootcause: Settings,
  reshet: Revenue,
  shelfie: Shelf,
  litmus: Mutants,
  kashcash: Drops,
  'ny-noise': Noise,
  toll: Toll,
}
