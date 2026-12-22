import claims from '@/lib/claims.json'

// The seven bars of a TV color-bar signal, in broadcast order (bright to dark).
// Full class names, so Tailwind can see them.
export const FIELDS: Record<string, string> = {
  grey: 'bg-bar-grey text-black',
  yellow: 'bg-bar-yellow text-black',
  cyan: 'bg-bar-cyan text-black',
  green: 'bg-bar-green text-black',
  magenta: 'bg-bar-magenta text-white',
  red: 'bg-bar-red text-white',
  blue: 'bg-bar-blue text-white',
}

export const fieldForProject = (id: string) => FIELDS[claims.find((c) => c.project === id)?.field ?? 'grey']
