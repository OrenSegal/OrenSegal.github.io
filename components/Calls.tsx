'use client'

import { useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check, RotateCcw } from 'lucide-react'
import calls from '@/lib/calls.json'
import { FIGURES } from '@/components/Figures'
import { ThemeHead } from '@/components/ThemeHead'
import { EmptyRange } from '@/components/EmptyRange'
import { THEMES } from '@/lib/themes'
import { SHOWN, setRecord, useRecord, type Entry, type Record_ } from '@/lib/record'

type Call = (typeof calls)[number]

const pct = (v: number) => Math.round(v * 100)

// The 95% Wilson range for `right` of `n`, the same kind of interval the benchmarks report.
function wilson(right: number, n: number): [number, number] {
  const z = 1.96
  const p = right / n
  const mid = (p + (z * z) / (2 * n)) / (1 + (z * z) / n)
  const half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / (1 + (z * z) / n)
  return [Math.max(0, mid - half), Math.min(1, mid + half)]
}

// The visitor's record, graded the way I grade a model: a rate, its range, and a
// baseline. Random guessing is the baseline, from the number of choices on each call made.
function grade(record: Record_) {
  const made = calls.filter((c) => record[c.id] && record[c.id].choice !== SHOWN)
  const right = made.filter((c) => record[c.id].choice === c.correct).length
  const n = made.length
  const opened = calls.filter((c) => record[c.id]).length
  const chance = (n ? made : calls).reduce((sum, c) => sum + 1 / c.choices.length, 0) / (n || calls.length)
  const [low, high] = n ? wilson(right, n) : [0, 1]
  return { made, right, n, opened, done: opened === calls.length, chance, low, high, rate: n ? right / n : 0 }
}

type Grade = ReturnType<typeof grade>

function verdict(r: Grade) {
  if (r.n === 0) return `No calls yet. Guessing at random gets about ${(r.chance * calls.length).toFixed(1)} of ${calls.length}.`
  const range = `${pct(r.rate)}% right. With ${r.n} ${r.n === 1 ? 'call' : 'calls'}, the 95% range runs from ${pct(r.low)}% to ${pct(r.high)}%.`
  const read =
    r.low > r.chance
      ? `That clears chance (${pct(r.chance)}%).`
      : `That still includes chance (${pct(r.chance)}%), so ${r.n === 1 ? 'one call' : `${r.n} calls`} cannot tell this from luck.`
  return `${range} ${read}`
}

// The four things a call can be on the record: its square, and its word in the run report.
const stateOf = (e?: Entry) => (!e ? 'open' : e.choice === SHOWN ? 'shown' : e.hit ? 'right' : 'wrong')
const SQUARE = { right: 'border-accent bg-accent', wrong: 'border-mark bg-mark', shown: 'hatch border-neutral', open: 'border-neutral' }
const WORD = { right: 'RIGHT', wrong: 'MISSED', shown: 'NO CALL', open: 'SEALED' }

// A call's row in the run report: its topic, what the visitor said, and the answer when they missed.
const row = (c: Call, e?: Entry) =>
  !e || e.choice === SHOWN ? c.topic : `${c.topic} · ${c.choices[e.choice]}${e.hit ? '' : ` · answer: ${c.choices[c.correct]}`}`

// The baseline, run and not assumed: random guessers take the calls the visitor made,
// and this counts how many of them got each score.
const GUESSERS = 1000
function guess(made: Call[]) {
  const counts = Array<number>(made.length + 1).fill(0)
  for (let g = 0; g < GUESSERS; g++) counts[made.filter((c) => Math.floor(Math.random() * c.choices.length) === c.correct).length]++
  return counts
}

function Pips({ record }: { record: Record_ }) {
  return (
    <ol className="flex" aria-hidden="true">
      {calls.map((c, n) => {
        const state = stateOf(record[c.id])
        // A wider gap where one kind of work ends and the next begins.
        const gap = n === 0 ? '' : calls[n - 1].theme === c.theme ? 'ml-1' : 'ml-2.5'
        return (
          <li
            key={`${c.id}-${state}`}
            className={`h-4 w-4 border ${gap} ${SQUARE[state]} ${state === 'right' || state === 'wrong' ? 'pop' : ''}`}
          />
        )
      })}
    </ol>
  )
}

// The record as a figure: the rate as a dot, its range as a band, chance as a dashed tick.
function Range({ r }: { r: Grade }) {
  const at = (v: number) => `${v * 100}%`
  return (
    <div aria-hidden="true">
      <div className="relative h-5 border-x border-ink2">
        <span className="absolute inset-x-0 top-1/2 h-px bg-ink2" />
        <span className="absolute inset-y-0 border-l border-dashed border-ink" style={{ left: at(r.chance) }} />
        {r.n > 0 && (
          <>
            <span className="slide absolute inset-x-0 inset-y-1 origin-left bg-accent/25" style={{ transform: `translateX(${at(r.low)}) scaleX(${r.high - r.low})` }} />
            <span className="slide absolute inset-0" style={{ transform: `translateX(${at(r.rate)})` }}>
              <span className="absolute top-1/2 -ml-[5px] -mt-[5px] h-[10px] w-[10px] rounded-full bg-accent ring-2 ring-paper" />
            </span>
          </>
        )}
      </div>
      <div className="mono relative mt-1 h-4 text-ink2">
        <span className="absolute left-0">0</span>
        <span className="absolute -translate-x-1/2" style={{ left: at(r.chance) }}>chance</span>
        <span className="absolute right-0">100%</span>
      </div>
    </div>
  )
}

// The home page's main section. Each card asks a question I had to answer at work. The
// visitor registers a call first, the way my better studies wrote their rule down before
// the result came in. Then the card opens on what I measured.
export function Calls({ email }: { email: string }) {
  const record = useRecord()
  const r = grade(record)
  // The choice under the pointer or the keyboard, which the seal reads back before it opens.
  const [aim, setAim] = useState('')
  // The calls opened since this page was drawn. Only they play the opening, so a record
  // carried back from another page is simply there.
  const [fresh, setFresh] = useState<string[]>([])
  const [runs, setRuns] = useState<{ counts: number[]; nth: number } | null>(null)

  const now = () => new Date().toLocaleTimeString('en-GB', { hour12: false })

  function register(c: Call, choice: number) {
    if (record[c.id]) return
    setRecord({ ...record, [c.id]: { choice, at: now(), hit: choice === c.correct } })
    setFresh([...fresh, c.id])
    // A disabled button drops keyboard focus on the floor. Hand it to the answer instead.
    requestAnimationFrame(() => document.getElementById(`${c.id}-answer`)?.focus({ preventScroll: true }))
  }

  function showAll() {
    setFresh([...fresh, ...calls.filter((c) => !record[c.id]).map((c) => c.id)])
    setRecord(Object.fromEntries(calls.map((c) => [c.id, record[c.id] ?? { choice: SHOWN, at: now(), hit: false }])))
  }

  function startOver() {
    setRecord({})
    setFresh([])
    setRuns(null)
  }

  // The record as a run report: when the calls were registered, and the tally under the rows.
  const stamps = r.made.map((c) => record[c.id].at).sort()
  const times = !stamps.length ? 'no call registered' : `registered ${stamps[0]}${stamps[stamps.length - 1] > stamps[0] ? ` to ${stamps[stamps.length - 1]}` : ''}`
  const tally = [
    `right ${r.right} of ${r.n}`,
    r.n > r.right && `missed ${r.n - r.right}`,
    r.opened > r.n && `no call ${r.opened - r.n}`,
    calls.length > r.opened && `sealed ${calls.length - r.opened}`,
  ]
    .filter(Boolean)
    .join(' · ')
  const mail = `mailto:${email}?subject=${encodeURIComponent(`My record: ${r.right} of ${r.n}`)}&body=${encodeURIComponent(
    [...calls.filter((c) => record[c.id]).map((c) => `${WORD[stateOf(record[c.id])]}  ${row(c, record[c.id])}`), '', `${tally}. ${verdict(r)}`].join('\r\n'),
  )}`
  // A run is for the calls made when it ran. One more call and it no longer applies.
  const ran = runs && runs.counts.length === r.n + 1 ? runs : null
  const tail = ran ? ran.counts.slice(r.right).reduce((a, b) => a + b, 0) : 0

  const closing =
    r.done && r.n === calls.length ? (
      r.right === calls.length ? (
        <>
          Six of six. <a href={mail} className="link">Email me</a> and tell me how you knew.
        </>
      ) : r.right === 0 ? (
        'None of six. My eval suite caught the same share of broken instructions: 0 of 12.'
      ) : r.low > r.chance ? (
        'Six calls is a small sample. I would want more before believing it.'
      ) : (
        'My benchmarks state the same kind of limit, next to every number.'
      )
    ) : null

  const card = (c: Call) => {
    const entry = record[c.id]
    const open = entry !== undefined
    const Figure = FIGURES[c.id]
    return (
      <li key={c.id} id={c.id} data-open={open ? '' : undefined} data-fresh={fresh.includes(c.id) ? '' : undefined} className="call scroll-mt-24 border border-rule bg-raised">
        <div className="p-5 md:p-8">
          <p className="flex flex-wrap justify-between gap-x-6 text-sm text-ink2">
            <span>
              {c.name} · {c.topic}
            </span>
            <span className="call-record mono">
              {!open ? 'sealed' : entry.choice === SHOWN ? 'opened without a call' : <span className="stamp">registered {entry.at}</span>}
            </span>
          </p>
          <h4 className="question mt-3 max-w-[48ch] text-pretty text-[clamp(1.375rem,2.1vw,1.6875rem)] leading-[1.25]">{c.question}</h4>

          <div className="call-choices mt-6 flex flex-wrap gap-2" role="group" aria-label="Your call">
            {c.choices.map((choice, i) => {
              const measured = open && i === c.correct
              const mine = open && i === entry.choice
              return (
                <button
                  key={choice}
                  type="button"
                  aria-disabled={open}
                  onClick={() => register(c, i)}
                  onPointerEnter={() => setAim(`${c.id} ${i}`)}
                  onPointerLeave={() => setAim('')}
                  onFocus={() => setAim(`${c.id} ${i}`)}
                  onBlur={() => setAim('')}
                  className={`choice inline-flex min-h-11 items-center gap-2 border px-4 py-2 text-left text-base font-medium ${
                    measured
                      ? 'border-accent bg-accent text-accent-ink'
                      : mine
                        ? 'border-mark bg-mark text-mark-ink'
                        : open
                          ? 'cursor-default border-rule text-ink2'
                          : 'border-ink bg-paper hover:bg-ink hover:text-paper'
                  }`}
                >
                  {measured && <Check className="pop h-4 w-4" aria-hidden="true" />}
                  {choice}
                  {open && (measured || mine) && (
                    <span className="flex-shrink-0 text-sm font-normal opacity-80">
                      {measured && mine ? 'you called it' : measured ? (c.theme === 'code' ? 'in the code' : 'measured') : 'your call'}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="call-seal" aria-hidden="true">
          <div>
            <p className="hatch mx-5 mb-5 flex h-11 items-center justify-center border border-rule md:mx-8 md:mb-8">
              <span className="max-w-full truncate bg-raised px-3 text-sm text-ink2">
                {aim.startsWith(`${c.id} `) ? `Register “${c.choices[+aim.split(' ')[1]]}”?` : 'Sealed until you register a call'}
              </span>
            </p>
          </div>
        </div>

        <div className="call-answer">
          <div>
            <div id={`${c.id}-answer`} tabIndex={-1} className={`grid gap-x-12 gap-y-8 border-t border-rule p-5 focus-visible:outline-none md:p-8 ${c.theme === 'code' ? '' : 'lg:grid-cols-[5fr_6fr]'}`}>
              <div>
                <p className="display rise text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[0.95]" style={{ '--d': '0ms' } as CSSProperties}>
                  {c.headline}
                </p>
                <p className={`rise mt-4 text-lg leading-relaxed ${c.theme === 'code' ? 'max-w-[68ch]' : 'max-w-[52ch]'}`} style={{ '--d': '50ms' } as CSSProperties}>{c.answer}</p>
                <p className={`rise mt-4 text-base leading-relaxed text-ink2 ${c.theme === 'code' ? 'max-w-[68ch]' : 'max-w-[52ch]'}`} style={{ '--d': '90ms' } as CSSProperties}>
                  <span className="font-semibold text-ink">Limit. </span>
                  {c.limit}
                </p>
                <p className="rise mt-5 flex flex-wrap gap-x-5 gap-y-2 text-base font-medium" style={{ '--d': '120ms' } as CSSProperties}>
                  {c.links.map((l) =>
                    l.href.startsWith('/') && l.href.endsWith('/') ? (
                      <Link key={l.href} href={l.href} className="link">{l.label}</Link>
                    ) : (
                      <a key={l.href} href={l.href} className="link inline-flex items-center gap-1">
                        {l.label}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ),
                  )}
                </p>
              </div>
              <div className="rise min-w-0" style={{ '--d': '70ms' } as CSSProperties}>
                <Figure />
              </div>
            </div>
          </div>
        </div>
      </li>
    )
  }

  return (
    <section id="calls" aria-labelledby="calls-title" className="border-t border-rule">
      <div className="wrap grid gap-x-12 gap-y-6 py-16 lg:grid-cols-[13rem_1fr] lg:py-24">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="calls-title" className="h2">Make the call</h2>
          <div className="call-record mt-8 hidden lg:block">
            <p className="text-sm font-semibold">Your record</p>
            <div className="mt-3">
              <Pips record={record} />
            </div>
            <p className="display mt-4 text-[2.25rem] leading-none tabular">
              {r.right} of {r.n}
            </p>
            <div className="mt-4">
              <Range r={r} />
            </div>
            <p className="mt-3 text-sm leading-snug text-ink2">{verdict(r)}</p>
            {closing && <p className="mt-2 text-sm leading-snug">{closing}</p>}
          </div>
        </aside>

        <div className="min-w-0">
          <p className="body">
            The studies of mine I trust most had their rule written down before the result came in. Do the same here.
            Register your call on six questions from my work, then open what I found and where the finding stops. Each
            kind of work answers in its own form.
          </p>

          <div className="call-tools mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="text-sm text-ink2">Pick an answer to register your call.</p>
            <p className="flex gap-2">
              {r.opened > 0 && (
                <button type="button" onClick={startOver} className="btn h-9 px-3 text-sm">
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Start over
                </button>
              )}
              {!r.done && (
                <button type="button" onClick={showAll} className="btn h-9 px-3 text-sm">
                  Open all six
                </button>
              )}
            </p>
          </div>
          <p className="sr-only" role="status">
            {r.n > 0 ? `${r.right} of ${r.n} called right. ${verdict(r)}` : ''}
          </p>

          {THEMES.map((theme) => (
            <section key={theme.id} id={theme.id} aria-labelledby={`${theme.id}-title`} className="mt-12 scroll-mt-24 first-of-type:mt-8">
              <ThemeHead id={theme.id} name={theme.name} headingId={`${theme.id}-title`}>
                {theme.what} {theme.shown}
              </ThemeHead>
              <ol className="mt-5 space-y-5">{calls.filter((c) => c.theme === theme.id).map(card)}</ol>
            </section>
          ))}

          {/* The same record on a small screen, pinned to the bottom while the calls are in view. It jumps to the full one below, and stops above it. */}
          {r.opened > 0 && (
            <a
              href="#record"
              aria-label={`Your record: ${r.right} of ${r.n}. Jump to it.`}
              className="call-record sticky bottom-3 z-30 mt-5 flex items-center justify-between gap-4 border border-ink bg-raised px-4 py-3 lg:hidden"
            >
              <Pips record={record} />
              <span className="mono tabular">
                {r.right} of {r.n}
                {r.n > 0 && ` · ${pct(r.low)} to ${pct(r.high)}%`}
              </span>
            </a>
          )}

          {/* The record in full, once there is one: the run report on the visitor, and the baseline they can run. */}
          {r.opened > 0 && (
            <section id="record" aria-labelledby="record-title" className="mt-12 scroll-mt-24">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-ink pt-4">
                <h3 id="record-title" className="display text-[1.5rem] leading-none">Your record, row by row</h3>
                <p className="text-base text-ink2">Graded the way I grade a model: a rate, its range, and chance as the baseline.</p>
              </div>
              <div className="mt-5 grid gap-x-12 gap-y-8 lg:grid-cols-[6fr_5fr]">
                <div>
                  <div className="mono border border-rule p-4 leading-relaxed">
                    <p className="text-ink2">{times}</p>
                    <ol className="mt-3">
                      {calls.map((c) => {
                        const state = stateOf(record[c.id])
                        return (
                          <li key={c.id} className="grid grid-cols-[0.625rem_4.25rem_1fr] gap-x-2.5 py-0.5">
                            <span className={`mt-1 h-2.5 w-2.5 border ${SQUARE[state]}`} aria-hidden="true" />
                            <span className="text-ink2">{WORD[state]}</span>
                            <a href={`#${c.id}`} className="hover:text-accent">{row(c, record[c.id])}</a>
                          </li>
                        )
                      })}
                    </ol>
                    <p className="mt-3 border-t border-rule pt-3 font-semibold">{tally}</p>
                    {r.n > 0 && (
                      <p className="text-ink2">
                        95% range {pct(r.low)} to {pct(r.high)}% · chance {pct(r.chance)}%
                      </p>
                    )}
                  </div>
                  <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink2 lg:hidden">{verdict(r)}</p>
                  {closing && <p className="mt-2 max-w-[52ch] text-base leading-relaxed lg:hidden">{closing}</p>}
                  {r.n > 0 && r.right < calls.length && (
                    <p className="mt-4 text-base font-medium">
                      <a href={mail} className="link">Email me this record</a>
                    </p>
                  )}
                </div>

                {r.n === 0 ? (
                  <div>
                    <EmptyRange className="max-w-xs" />
                    <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink2">
                      Nothing to grade. A call counts only if it is registered before its answer opens.
                    </p>
                  </div>
                ) : (
                  <div className="tabular">
                    <p className="max-w-[44ch] text-base leading-relaxed">
                      Could luck do this? Let 1,000 random guessers take {r.n === 1 ? 'the call' : `the ${r.n} calls`} you made, and count how
                      many do as well.
                    </p>
                    <p className="mt-4">
                      <button type="button" onClick={() => setRuns({ counts: guess(r.made), nth: (runs?.nth ?? 0) + 1 })} className="btn">
                        {ran ? 'Run another 1,000' : 'Run 1,000 random guessers'}
                      </button>
                    </p>
                    {ran && (
                      <div key={ran.nth} className="ran mt-5">
                        <ol className="space-y-1.5" aria-label="How many of the 1,000 got each score">
                          {ran.counts.map((count, k) => (
                            <li key={k} className="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-x-3 text-sm">
                              <span className={k === r.right ? 'font-semibold' : 'text-ink2'}>
                                {k} right{k === r.right && ' · you'}
                              </span>
                              <span className="flex">
                                {count > 0 && (
                                  <span
                                    className={`bar h-4 min-w-[2px] rounded-r ${k === r.right ? 'bg-accent' : 'bg-neutral'}`}
                                    style={{ width: `${(count / Math.max(...ran.counts)) * 100}%`, '--i': k } as CSSProperties}
                                  />
                                )}
                              </span>
                              <span className="text-right font-semibold">{count}</span>
                            </li>
                          ))}
                        </ol>
                        <p className="mt-4 max-w-[44ch] text-base leading-relaxed" role="status">
                          {tail.toLocaleString('en-US')} of 1,000 did as well as you or better. Each run is a fresh sample, so the count moves a
                          little.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  )
}
