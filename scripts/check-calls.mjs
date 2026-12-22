// Runs after every build. The home page hides each answer until a visitor guesses, so
// this fails the build unless every answer and its stated limit are in the HTML that
// ships, where a reader without JavaScript and a crawler both find them.
import { readFile } from 'node:fs/promises'

const calls = JSON.parse(await readFile('lib/calls.json', 'utf8'))
const html = await readFile('out/index.html', 'utf8')
const text = html
  .replace(/<script[\s\S]*?<\/script>/g, '')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#x27;/g, "'")
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')

// Shelfie's measurements stay off the site until the app is finished. Empty this list then.
const HELD = ['shelfie']

const ids = new Set()
const errors = calls.flatMap((c) => {
  const found = []
  if (ids.has(c.id)) found.push('the id is used twice')
  if (HELD.includes(c.id) || HELD.includes(c.name.toLowerCase())) found.push('its results are held back for now')
  ids.add(c.id)
  if (!Number.isInteger(c.correct) || c.correct < 0 || c.correct >= c.choices.length) found.push('no choice is marked as the measured one')
  if (new Set(c.choices).size !== c.choices.length) found.push('two choices are the same')
  for (const field of ['question', 'headline', 'answer', 'limit']) {
    if (!text.includes(c[field])) found.push(`the ${field} is missing from the page`)
  }
  return found.map((e) => `${c.id}: ${e}`)
})

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`[check-calls] ${calls.length} calls, each with its answer and limit on the page`)
