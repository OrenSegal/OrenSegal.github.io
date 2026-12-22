// Runs after every build. The home page can make a claim false on purpose, so this
// fails the build unless the page that ships, and that crawlers read, is all true.
import { readFile } from 'node:fs/promises'

const claims = JSON.parse(await readFile('lib/claims.json', 'utf8'))
const html = await readFile('out/index.html', 'utf8')
const text = html
  .replace(/<script[\s\S]*?<\/script>/g, '')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#x27;/g, "'")
  .replace(/&amp;/g, '&')

const errors = claims.flatMap(({ id, claim: [before, truth, after], fault }) => [
  ...(truth === fault ? [`${id}: the fault is the same as the truth`] : []),
  ...(text.includes(before + truth + after) ? [] : [`${id}: the true claim is missing`]),
  ...(text.includes(before + fault + after) ? [`${id}: the false claim is on the page`] : []),
])

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`[check-claims] ${claims.length} claims, all true`)
