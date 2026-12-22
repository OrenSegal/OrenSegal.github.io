import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}', './lib/**/*.ts'],
  theme: {
    extend: {
      colors: {
        // The seven bars, close to the broadcast 75% values and tuned for text contrast.
        bar: {
          grey: '#c4c4c0',
          yellow: '#e8d400',
          cyan: '#1cc4ca',
          green: '#22b14c',
          magenta: '#b81fae',
          red: '#cc1420',
          blue: '#1a17b8',
        },
        // The one color a color-bar signal never contains. It marks a fault, and what you can press to make one.
        fault: '#ff8c1a',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
