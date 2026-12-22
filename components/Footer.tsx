import { GH, LINKEDIN } from '@/lib/profile'

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 text-sm text-ink2">
        <p>© {new Date().getFullYear()} Oren Segal, Brooklyn, NY. Every answer on this site is in its HTML, and the build fails if one goes missing.</p>
        <p className="flex gap-x-6">
          <a className="link" href={GH}>GitHub</a>
          <a className="link" href={LINKEDIN}>LinkedIn</a>
          <a className="link" href="https://github.com/OrenSegal/OrenSegal.github.io">Source of this site</a>
        </p>
      </div>
    </footer>
  )
}
