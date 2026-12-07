// The sitemap (review 2026-11-30): every page in both languages, each with its other-language
// twin, and every wiki article (the office's and SaldoDesk Express's) — in English only where it is translated (an untranslated one
// points its canonical at the Macedonian copy, so listing it would contradict itself).
// Built with the site, no plugin. robots.txt keeps search engines out until launch; at launch
// it gets "Allow: /" and "Sitemap: https://saldodesk.mk/sitemap.xml" (`npm run check:launch`).
import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import { LANGS, PAGES, pageHref, type Lang } from '../i18n/ui'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://saldodesk.mk')
  const abs = (path: string) => new URL(path, base).href
  /** One <url> with its language twins (hreflang), when it has any. */
  const entry = (loc: string, twins: { lang: Lang | 'x-default'; href: string }[]) =>
    `  <url>\n    <loc>${esc(loc)}</loc>\n${twins
      .map((t) => `    <xhtml:link rel="alternate" hreflang="${t.lang}" href="${esc(t.href)}"/>`)
      .join('\n')}${twins.length ? '\n' : ''}  </url>`

  const urls: string[] = []
  for (const page of [undefined, ...PAGES]) {
    const twins = [
      ...LANGS.map((l) => ({ lang: l, href: abs(pageHref(l, page)) })),
      { lang: 'x-default' as const, href: abs(pageHref('mk', page)) },
    ]
    for (const l of LANGS) urls.push(entry(abs(pageHref(l, page)), twins))
  }

  // The wiki of SaldoDesk Express (07.12): its front page, /pomosh/express/, then its articles.
  {
    const twins = [
      ...LANGS.map((l) => ({ lang: l, href: abs(`${pageHref(l, 'pomosh')}express/`) })),
      { lang: 'x-default' as const, href: abs(`${pageHref('mk', 'pomosh')}express/`) },
    ]
    for (const l of LANGS) urls.push(entry(abs(`${pageHref(l, 'pomosh')}express/`), twins))
  }
  for (const [mk, en, dir] of [['help', 'helpEn', ''], ['helpExpress', 'helpExpressEn', 'express/']] as const) {
    const translated = new Set((await getCollection(en)).map((e) => e.id))
    for (const a of await getCollection(mk)) {
      const path = (l: Lang) => `${pageHref(l, 'pomosh')}${dir}${a.id}/`
      const langs = LANGS.filter((l) => l === 'mk' || translated.has(a.id))
      const twins = langs.length > 1
        ? [...langs.map((l) => ({ lang: l, href: abs(path(l)) })), { lang: 'x-default' as const, href: abs(path('mk')) }]
        : []
      for (const l of langs) urls.push(entry(abs(path(l)), twins))
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
