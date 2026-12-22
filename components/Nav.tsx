'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Search, SunMoon } from 'lucide-react'
import { Mark } from '@/components/Mark'
import { EmptyRange } from '@/components/EmptyRange'
import { SHOWN, useRecord } from '@/lib/record'

// The tab's icon is the mark too: the drawing in app/icon.svg, with the dot at `at`.
const icon = (at: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#0c0d10" d="M0 0h32v32H0z"/><path stroke="#eceef2" stroke-width="2.5" stroke-linecap="square" d="M5 11v10M27 11v10M5 16h22"/><circle cx="${10 + at * 12}" cy="16" r="5" fill="#8ea2ff"/></svg>`,
  )}`
let shippedIcon: string | undefined

export type PaletteItem = { label: string; hint: string; href: string }

const SECTIONS = [
  { label: 'Calls', href: '/#calls' },
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Contact', href: '/#contact' },
]

// Flips the theme. Where the browser can, the new theme wipes out in a circle from the
// button that was pressed; elsewhere, and under reduced motion, it just switches.
function toggleTheme(e: React.MouseEvent) {
  const root = document.documentElement
  const flip = () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    root.dataset.theme = dark ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', root.dataset.theme)
    } catch {}
  }
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
  if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return flip()
  const { clientX: x, clientY: y } = e
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  doc.startViewTransition(flip).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
      { duration: 500, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', pseudoElement: '::view-transition-new(root)' },
    )
  })
}

// The bar on every page, and the search it opens with Cmd+K, Ctrl+K or /.
export default function Nav({ items }: { items: PaletteItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [at, setAt] = useState(0)
  const [here, setHere] = useState('')

  // Once the visitor has made a call, the dot in the mark sits at their own rate, here
  // and in the tab's icon.
  const made = Object.values(useRecord()).filter((e) => e.choice !== SHOWN)
  const right = made.filter((e) => e.hit).length
  const rate = made.length ? right / made.length : undefined
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    if (!link) return
    shippedIcon ??= link.href
    link.href = rate === undefined ? shippedIcon : icon(rate)
  }, [rate])

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = items.filter((item) => words.every((w) => `${item.label} ${item.hint}`.toLowerCase().includes(w)))

  function open() {
    setQuery('')
    setAt(0)
    dialog.current?.showModal()
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const typing = e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        open()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // On the home page, mark the section being read.
  useEffect(() => {
    const sections = SECTIONS.map((s) => document.getElementById(s.href.slice(2))).filter((el) => el !== null)
    if (!sections.length) return
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setHere(entry.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [])

  function go(href: string) {
    dialog.current?.close()
    window.location.assign(href)
  }

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setAt((at + 1) % Math.max(found.length, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setAt((at - 1 + found.length) % Math.max(found.length, 1))
    } else if (e.key === 'Enter' && found[at]) {
      e.preventDefault()
      go(found[at].href)
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur">
        <div className="wrap flex h-14 items-center justify-between gap-4">
          <Link href="/" title={made.length ? `Your record: ${right} of ${made.length}` : undefined} className="display flex items-center gap-2.5 text-[1.375rem]">
            <Mark className="h-3 w-7" at={rate} />
            Oren Segal
          </Link>
          <nav aria-label="Sections" className="hidden gap-x-6 text-[0.9375rem] md:flex">
            {SECTIONS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                aria-current={here === s.href.slice(2) ? 'location' : undefined}
                className="relative py-1 text-ink2 transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-out hover:text-ink aria-[current]:text-ink aria-[current]:after:scale-x-100"
              >
                {s.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={open} className="btn h-9 gap-2 px-3 text-sm text-ink2" aria-label="Search this site">
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden font-mono text-[0.6875rem] sm:inline">⌘K</kbd>
            </button>
            <button type="button" onClick={toggleTheme} className="btn h-9 w-9 justify-center px-0 text-ink2" aria-label="Switch between light and dark">
              <SunMoon className="h-4 w-4" aria-hidden="true" />
            </button>
            <a href="/resume.pdf" className="btn btn-primary h-9 px-3 text-sm">Resume</a>
          </div>
        </div>
      </header>

      <dialog
        ref={dialog}
        aria-label="Search this site"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="mt-[12vh] w-[min(36rem,calc(100vw-2rem))] border border-ink bg-raised p-0 text-ink backdrop:bg-black/50"
      >
        <input
          type="text"
          autoFocus
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setAt(0)
          }}
          onKeyDown={onInputKey}
          placeholder="Search projects, writing and links"
          aria-label="Search"
          className="h-14 w-full border-b border-rule bg-transparent px-5 text-lg focus-visible:outline-none placeholder:text-ink2"
        />
        <ul className="max-h-[50vh] overflow-y-auto py-2">
          {found.map((item, i) => (
            <li key={item.href + item.label}>
              <button
                type="button"
                onClick={() => go(item.href)}
                onMouseEnter={() => setAt(i)}
                ref={(el) => {
                  if (i === at) el?.scrollIntoView({ block: 'nearest' })
                }}
                className={`flex w-full items-baseline justify-between gap-6 px-5 py-2.5 text-left ${i === at ? 'bg-ink text-paper' : ''}`}
              >
                <span className="font-medium">{item.label}</span>
                <span className={`label flex-shrink-0 ${i === at ? '!text-paper' : ''}`}>{item.hint}</span>
              </button>
            </li>
          ))}
          {found.length === 0 && (
            <li className="px-5 py-3 text-ink2">
              Nothing matches that.
              <EmptyRange className="mt-3 max-w-[12rem]" />
            </li>
          )}
        </ul>
      </dialog>
    </>
  )
}
