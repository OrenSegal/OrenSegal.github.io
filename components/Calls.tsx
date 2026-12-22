'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check, RotateCcw } from 'lucide-react'
import calls from '@/lib/calls.json'
import { FIGURES } from '@/components/Figures'

// Which choice the visitor made on each call. SHOWN means they opened it without guessing.
type Picks = Record<string, number>
const SHOWN = -1

// The home page's main section. Each card asks a question I had to answer at work.
// The visitor picks first, then the card opens on what I measured.
export function Calls() {
  const [picks, setPicks] = useState<Picks>({})

  const guessed = calls.filter((c) => picks[c.id] !== undefined && picks[c.id] !== SHOWN)
  const right = guessed.filter((c) => picks[c.id] === c.correct).length
  const opened = calls.filter((c) => picks[c.id] !== undefined).length
  const done = opened === calls.length

  const showAll = () => setPicks((p) => Object.fromEntries(calls.map((c) => [c.id, p[c.id] ?? SHOWN])))

  return (
    <>
      <div className="call-tools flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-base tabular" role="status">
          {guessed.length === 0
            ? done
              ? 'Every answer is open. Start over to make your own calls.'
              : `${calls.length} questions. Pick an answer to open each one.`
            : done
              ? `You called ${right} of ${guessed.length}. This is why I measure before I decide.`
              : `You have called ${right} of ${guessed.length}.`}
        </p>
        <p className="flex gap-2">
          {opened > 0 && (
            <button type="button" onClick={() => setPicks({})} className="btn h-9 px-3 text-sm">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Start over
            </button>
          )}
          {!done && (
            <button type="button" onClick={showAll} className="btn h-9 px-3 text-sm">
              Show all the answers
            </button>
          )}
        </p>
      </div>

      <ol className="mt-6 space-y-5">
        {calls.map((c, n) => {
          const pick = picks[c.id]
          const open = pick !== undefined
          const Figure = FIGURES[c.id]
          return (
            <li key={c.id} id={c.id} data-open={open ? '' : undefined} className="call scroll-mt-24 border border-rule bg-raised">
              <div className="p-5 md:p-8">
                <p className="label flex flex-wrap justify-between gap-x-6">
                  <span>
                    {String(n + 1).padStart(2, '0')} · {c.topic}
                  </span>
                  <span>{c.name}</span>
                </p>
                <h3 className="mt-4 max-w-[46ch] text-pretty font-serif text-[clamp(1.375rem,2.2vw,1.75rem)] leading-[1.28]">{c.question}</h3>

                <div className="call-choices mt-6 flex flex-wrap gap-2" role="group" aria-label="Your call">
                  {c.choices.map((choice, i) => {
                    const measured = open && i === c.correct
                    const mine = open && i === pick
                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={open}
                        onClick={() => setPicks({ ...picks, [c.id]: i })}
                        className={`inline-flex min-h-11 items-center gap-2 border px-4 py-2 text-left text-base font-medium transition-colors ${
                          measured
                            ? 'border-accent bg-accent text-accent-ink'
                            : mine
                              ? 'border-mark bg-mark text-mark-ink'
                              : open
                                ? 'border-rule text-ink2'
                                : 'border-ink bg-paper hover:bg-ink hover:text-paper'
                        }`}
                      >
                        {measured && <Check className="h-4 w-4" aria-hidden="true" />}
                        {choice}
                        {open && (measured || mine) && (
                          <span className="flex-shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.08em]">
                            {measured && mine ? 'you called it' : measured ? 'measured' : 'your call'}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="call-answer reveal grid gap-x-12 gap-y-8 border-t border-rule p-5 md:p-8 lg:grid-cols-[5fr_6fr]">
                <div>
                  <p className="label">Measured</p>
                  <p className="mt-2 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-none tracking-[-0.02em]">{c.headline}</p>
                  <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">{c.answer}</p>
                  <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink2">
                    <span className="label mr-2">Limit</span>
                    {c.limit}
                  </p>
                  <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-base font-medium">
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
                <Figure />
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
