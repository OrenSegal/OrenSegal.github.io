import type { Config } from 'tailwindcss'

// Every color is a CSS variable set in app/globals.css, once for light and once for dark.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}', './lib/**/*.ts'],
  theme: {
    extend: {
      colors: {
        paper: token('paper'),
        raised: token('raised'),
        ink: token('ink'),
        ink2: token('ink2'),
        rule: token('rule'),
        // The measured answer, links and focus. Nothing decorative.
        accent: token('accent'),
        'accent-ink': token('accent-ink'),
        // The visitor's own guess, like a highlighter. Nothing else.
        mark: token('mark'),
        'mark-ink': token('mark-ink'),
        // The comparison a result is set against.
        neutral: token('neutral'),
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
