'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import claims from '@/lib/claims.json'
import { FIELDS } from '@/lib/fields'
import { EVIDENCE } from '@/components/Evidence'
import { Strip } from '@/components/Strip'

type Round = { index: number; wrong: number[]; state: 'live' | 'caught' | 'shown' }

const ALL = claims.map((_, i) => i)
const control = 'bg-fault px-5 py-3 text-lg font-bold text-black hover:bg-white'
const quiet = 'px-2 py-3 text-lg font-bold text-white underline underline-offset-4 hover:text-fault'

// Where the figure sits differs by section, because the figures do.
const LAYOUT: Record<string, { section: string; text: string; figure: string }> = {
  rootcause: { section: 'lg:grid-cols-[5fr_7fr]', text: '', figure: '' },
  reshet: { section: 'lg:grid-cols-2 !pb-0', text: 'lg:pb-28', figure: 'h-[26rem] lg:h-auto lg:min-h-[34rem]' },
  shelfie: { section: 'lg:grid-cols-[5fr_7fr] lg:items-end', text: '', figure: '' },
  litmus: { section: '', text: '', figure: '' },
  kashcash: { section: 'lg:grid-cols-2', text: 'lg:order-2', figure: '' },
  'ny-noise': { section: 'lg:grid-cols-2', text: '', figure: '' },
  toll: { section: 'lg:grid-cols-[5fr_7fr]', text: '', figure: '' },
}

// The home page. Every claim is true when it loads. The visitor can make one
// false, then has to find it by checking the claims against the data.
export function ColorBars({ children }: { children: ReactNode }) {
  const [round, setRound] = useState<Round | null>(null)
  const [left, setLeft] = useState(ALL)
  const [caught, setCaught] = useState(0)

  function plant() {
    const index = left[Math.floor(Math.random() * left.length)]
    setLeft(left.filter((i) => i !== index))
    setRound({ index, wrong: [], state: 'live' })
    document.getElementById(claims[0].id)?.scrollIntoView()
  }

  function pick(i: number) {
    if (!round) return
    if (i !== round.index) return setRound({ ...round, wrong: [...round.wrong, i] })
    setCaught(caught + 1)
    setRound({ ...round, state: 'caught' })
  }

  function show() {
    if (!round) return
    setRound({ ...round, state: 'shown' })
    document.getElementById(claims[round.index].id)?.scrollIntoView()
  }

  function restore() {
    setRound(null)
    setLeft(ALL)
    setCaught(0)
  }

  function text(i: number) {
    const [before, truth, after] = claims[i].claim
    if (round?.index !== i) return before + truth + after
    if (round.state === 'live') return before + claims[i].fault + after
    return (
      <>
        {before}
        <del className="decoration-4">{claims[i].fault}</del> <ins className="bg-fault px-1 text-black no-underline">{truth}</ins>
        {after}
      </>
    )
  }

  const message = (r: Round) => {
    if (r.state === 'shown') return `It was this one. You have caught ${caught} of ${ALL.length - left.length}.`
    if (r.state === 'caught') {
      const tries = r.wrong.length ? `Caught, after ${r.wrong.length} wrong ${r.wrong.length === 1 ? 'guess' : 'guesses'}.` : 'Caught on the first try.'
      return `${tries} You have ${caught} of ${ALL.length - left.length}. My eval suite got 0 of 12.`
    }
    if (r.wrong.length) return `${claims[r.wrong[r.wrong.length - 1]].name} is true. Keep looking.`
    return 'One claim is now false. Click the one that disagrees with its data.'
  }

  return (
    <>
      <Strip tall />
      <div aria-hidden="true" className="grid h-3 grid-cols-8 md:h-4">
        {['bg-bar-blue', 'bg-black', 'bg-bar-magenta', 'bg-black', 'bg-bar-cyan', 'bg-black', 'bg-bar-grey', 'bg-black'].map((c, i) => (
          <span key={i} className={c} />
        ))}
      </div>

      <header className="grid gap-x-16 gap-y-8 bg-black px-5 pb-14 pt-8 text-white md:px-10 lg:grid-cols-[7fr_5fr] lg:pb-16">
        <div>
          <h1 className="condensed text-balance text-[clamp(2.75rem,5.6vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">
            Oren Segal, applied AI engineer
          </h1>
          <p className="mt-5 max-w-[62ch] text-lg leading-relaxed">
            I build LLM products in Python, TypeScript and Swift, and the evals that show whether they work. Founder of
            Shelfie. Before that, five years at Reshet 13, a national TV network, most of them as senior data analyst,
            building its forecasting and ad-pricing models.
          </p>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-lg font-bold">
            <a className="link" href="/resume.pdf">Resume</a>
            <a className="link" href="mailto:orenssegal@gmail.com">Email</a>
            <a className="link" href="https://github.com/OrenSegal">GitHub</a>
            <a className="link" href="https://linkedin.com/in/oren-segal">LinkedIn</a>
          </p>
        </div>
        <div className="lg:pt-3">
          <p className="max-w-[48ch] text-lg leading-relaxed">
            TV stations put up color bars so an engineer could see when the picture was wrong. These do the same job.
            Each bar is a claim about my work, next to the data behind it.
          </p>
          <button type="button" onClick={plant} disabled={round !== null} className={`${control} mt-5 disabled:opacity-60`}>
            Make one claim false
          </button>
          <p className="mt-4 max-w-[48ch] text-base leading-relaxed">
            Then find it. I ran the same test on one of my own eval suites, with 12 faults, and it caught none.
          </p>
        </div>
      </header>

      {claims.map((c, i) => {
        const Figure = EVIDENCE[c.id]
        const layout = LAYOUT[c.id]
        const guessed = round?.wrong.includes(i)
        const live = round?.state === 'live' && !guessed
        return (
          <section
            key={c.id}
            id={c.id}
            aria-labelledby={`${c.id}-name`}
            className={`grid scroll-mt-11 gap-x-20 gap-y-12 px-5 py-16 md:scroll-mt-14 md:px-10 lg:py-28 ${FIELDS[c.field]} ${layout.section}`}
          >
            <div className={layout.text}>
              <h2 id={`${c.id}-name`} className="condensed text-[clamp(3.25rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.02em]">
                {c.name}
              </h2>
              <p className="mt-6 max-w-[34ch] text-pretty text-[clamp(1.5rem,2.3vw,2.125rem)] font-semibold leading-[1.22] lg:max-w-[38ch]">
                {live ? (
                  <button type="button" onClick={() => pick(i)} className="text-left underline decoration-2 underline-offset-[6px] hover:bg-fault hover:text-black">
                    {text(i)}
                  </button>
                ) : (
                  text(i)
                )}
              </p>
              {guessed && <p className="mt-4 text-lg font-bold">This one is true.</p>}
              <p className="mt-6 max-w-[56ch] text-lg leading-relaxed">{c.limit}</p>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-lg font-bold">
                {c.links.map((l) =>
                  l.href.endsWith('/') && l.href.startsWith('/') ? (
                    <Link key={l.href} href={l.href} className="link">{l.label}</Link>
                  ) : (
                    <a key={l.href} href={l.href} className="link">{l.label}</a>
                  ),
                )}
              </p>
            </div>
            <div className={layout.figure}>
              <Figure />
            </div>
          </section>
        )
      })}

      {children}

      <div role="status" className={round ? 'sticky bottom-0 z-50 border-t-8 border-fault bg-black px-5 py-3 text-white md:px-10' : 'sr-only'}>
        {round && (
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1">
            <p className="text-lg font-bold">{message(round)}</p>
            <p className="flex flex-wrap items-center gap-x-4">
              {round.state === 'live' ? (
                <button type="button" onClick={show} className={quiet}>Show me</button>
              ) : (
                left.length > 0 && <button type="button" onClick={plant} className={control}>Make another false</button>
              )}
              <button type="button" onClick={restore} className={quiet}>
                {round.state === 'live' ? 'Put it back' : 'Done'}
              </button>
            </p>
          </div>
        )}
      </div>
    </>
  )
}
