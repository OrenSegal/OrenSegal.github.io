import Link from 'next/link'
import { Strip } from '@/components/Strip'

// Every page but home: the docked bars, then a plain row.
export default function Navigation() {
  return (
    <>
      <Strip />
      <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-5 py-5 text-lg md:px-10">
        <Link href="/" className="font-bold hover:underline">Oren Segal</Link>
        <nav aria-label="Pages" className="flex flex-wrap gap-x-6">
          <Link className="link" href="/projects/">Projects</Link>
          <Link className="link" href="/writing/">Writing</Link>
          <a className="link" href="/resume.pdf">Resume</a>
          <a className="link" href="mailto:orenssegal@gmail.com">Email</a>
        </nav>
      </header>
    </>
  )
}
