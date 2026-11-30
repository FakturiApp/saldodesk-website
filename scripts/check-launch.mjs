// The pre-launch check (launch review 2026-11-30). Run it on a finished build, before the site
// goes public:   npm run build && npm run check:launch
//
// It refuses — exit code 1, with every reason listed — a build that is not ready to be public:
//  - a page still holds a <Todo> placeholder (data-todo: prices, contact, company details,
//    the legal texts — README „Nothing invented");
//  - robots.txt still blocks search engines (it does until launch, on purpose);
//  - there is no sitemap at the site root;
//  - the offer every page promises (the trial, no card, paying by invoice, the data after the
//    trial) is not yet confirmed against the app — site.ts `OFFER_CONFIRMED` (review 2026-11-30).
// It is NOT part of the CI build: until launch the site is meant to fail it.
import { readdir, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

const dist = path.resolve(import.meta.dirname, '..', 'dist')
if (!existsSync(dist)) {
  console.error('No dist/ folder — run `npm run build` first.')
  process.exit(1)
}

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) yield* htmlFiles(p)
    else if (e.name.endsWith('.html')) yield p
  }
}

const problems = []
const todoPages = []
let offer = null
for await (const file of htmlFiles(dist)) {
  const html = await readFile(file, 'utf8')
  const n = (html.match(/data-todo/g) ?? []).length
  if (n) todoPages.push(`  ${path.relative(dist, file).replaceAll('\\', '/')} (${n})`)
  offer ??= html.match(/<meta name="sd-offer-unconfirmed" content="([^"]*)"/)?.[1] ?? null
}
if (offer !== null) {
  const claims = offer.split(' | ').map((c) => `  - ${c.replaceAll('&quot;', '"').replaceAll('&amp;', '&')}`).join('\n')
  problems.push(`The offer on every page is not confirmed against the app (src/content/site.ts OFFER_CONFIRMED = false). Check each claim, then set it to true:\n${claims}`)
}
if (todoPages.length) {
  problems.push(`${todoPages.length} page(s) still show a placeholder (ПОПОЛНИ / TO FILL IN):\n${todoPages.join('\n')}`)
}

const robots = existsSync(path.join(dist, 'robots.txt')) ? await readFile(path.join(dist, 'robots.txt'), 'utf8') : ''
if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) {
  problems.push('robots.txt still says „Disallow: /" — search engines are kept out (public/robots.txt).')
}
const sitemaps = (await readdir(dist)).filter((f) => /^sitemap.*\.xml$/.test(f))
if (!sitemaps.length) problems.push('No sitemap*.xml at the site root.')

if (problems.length) {
  console.error(`NOT READY TO LAUNCH — ${problems.length} problem(s):\n`)
  for (const p of problems) console.error(`- ${p}\n`)
  process.exit(1)
}
console.log('Ready to launch: no placeholders, robots.txt allows indexing, a sitemap is there.')
