'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Search, SunMoon } from 'lucide-react'

export type PaletteItem = { label: string; hint: string; href: string }

const SECTIONS = [
  { label: 'Calls', href: '/#calls' },
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Contact', href: '/#contact' },
]

function toggleTheme() {
  const root = document.documentElement
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  root.dataset.theme = dark ? 'light' : 'dark'
  try {
    localStorage.setItem('theme', root.dataset.theme)
  } catch {}
}

// The bar on every page, and the search it opens with Cmd+K, Ctrl+K or /.
export default function Nav({ items }: { items: PaletteItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [at, setAt] = useState(0)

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
          <Link href="/" className="font-serif text-xl font-medium tracking-[-0.01em]">Oren Segal</Link>
          <nav aria-label="Sections" className="hidden gap-x-6 text-[0.9375rem] md:flex">
            {SECTIONS.map((s) => (
              <Link key={s.href} href={s.href} className="text-ink2 transition-colors hover:text-ink">{s.label}</Link>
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
          {found.length === 0 && <li className="px-5 py-3 text-ink2">Nothing matches that.</li>}
        </ul>
      </dialog>
    </>
  )
}
