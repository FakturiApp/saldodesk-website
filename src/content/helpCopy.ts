// The wiki's own words (not the articles), and which articles to show per language.
import { getCollection } from 'astro:content'
import type { Lang } from '../i18n/ui'

export const HELP_COPY = {
  mk: {
    title: 'Помош',
    text: (n: number) => `${n} упатства за секој дел од програмата, чекор по чекор.`,
    search: 'Пребарај',
    placeholder: 'На пр. аванс, сторно',
    none: 'Нема резултат.',
    ask: 'Прашајте нè',
    topics: 'Теми',
    crumbs: 'Патека',
    related: 'Поврзани упатства',
    notFound: 'Не најдовте одговор?',
    notFoundText: 'Прашајте нè, ќе ви одговориме.',
    contact: 'Контакт',
    describe: (title: string) => `${title} Упатство за SaldoDesk.`,
    tryTitle: 'Ова го прави SaldoDesk.',
    tryText: 'Пробајте го бесплатно на вашата фирма, без картичка.',
    tryCta: 'Пробајте бесплатно',
    untranslated: '',
  },
  en: {
    title: 'Help',
    text: (n: number) => `${n} step-by-step guides for every part of the program.`,
    search: 'Search',
    placeholder: 'E.g. advance, storno',
    none: 'No results.',
    ask: 'Ask us',
    topics: 'Topics',
    crumbs: 'Breadcrumb',
    related: 'Related guides',
    notFound: 'Didn’t find the answer?',
    notFoundText: 'Ask us and we’ll reply.',
    contact: 'Contact',
    describe: (title: string) => `${title} A SaldoDesk guide.`,
    tryTitle: 'This is what SaldoDesk does.',
    tryText: 'Try it free on your own business, no card needed.',
    tryCta: 'Try it free',
    untranslated: 'This guide is only in Macedonian for now.',
  },
} satisfies Record<Lang, unknown>

/** The wiki of SaldoDesk Express (/pomosh/express/): the words that differ from the office's. */
export const EXPRESS_HELP_COPY = {
  mk: {
    text: (n: number) => `${n} упатства за касата SaldoDesk Express, чекор по чекор.`,
    placeholder: 'На пр. попуст, смена',
    describe: (title: string) => `${title} Упатство за SaldoDesk Express.`,
    tryTitle: 'Ова го прави SaldoDesk Express.',
    seoTitle: 'Упатства за SaldoDesk Express: продажба, маси, смена',
    seoDescription: 'Упатства за касата SaldoDesk Express чекор по чекор: брза продажба, наплата, маси и кујна, смена, производи и цени, луѓе и ПИН, подесувања.',
    /** The link from the Express page and „Како работи" to this wiki. */
    link: 'Сите упатства за SaldoDesk Express',
  },
  en: {
    text: (n: number) => `${n} step-by-step guides for the SaldoDesk Express till.`,
    placeholder: 'E.g. discount, void',
    describe: (title: string) => `${title} A SaldoDesk Express guide.`,
    tryTitle: 'This is what SaldoDesk Express does.',
    seoTitle: 'SaldoDesk Express guides: selling, tables, shifts',
    seoDescription: 'Step-by-step guides for the SaldoDesk Express till: quick sale, payment, tables and kitchen, shifts, products and prices, people and PINs, settings.',
    link: 'All SaldoDesk Express guides',
  },
} satisfies Record<Lang, unknown>

/** A search description from the article's own opening: its first plain paragraph, at most
 *  155 characters, cut at a word (review 2026-11-30: „<title> — упатство за SaldoDesk." told a
 *  searcher nothing the title had not). null when the article opens with no paragraph. */
export function articleDescription(body: string | undefined): string | null {
  if (!body) return null
  const para = body
    .replace(/\r/g, '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !/^(#|!|\||>|-|\*\s|\d+\.\s|<|```|:::)/.test(p))
  if (!para) return null
  // A list straight under the paragraph (no blank line) belongs to the list, not the description:
  // cut at its first item, so „…без поправка:“ ends the text and the ':' rule below applies.
  const lines = para.split('\n')
  const listAt = lines.findIndex((l) => /^\s*([-*]|\d+\.)\s/.test(l))
  const text = (listAt > 0 ? lines.slice(0, listAt).join('\n') : para)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length < 40) return null
  // „…Тоа се случува кога:" introduces a list the description cannot carry: end before it.
  if (text.endsWith(':')) {
    const end = Math.max(text.lastIndexOf('. ', text.length - 2), text.lastIndexOf('? '), text.lastIndexOf('! '))
    if (end >= 40) return articleDescription(text.slice(0, end + 1))
  }
  if (text.length <= 155) return text
  const cut = text.slice(0, 154)
  return `${cut.slice(0, cut.lastIndexOf(' ') > 100 ? cut.lastIndexOf(' ') : 154).replace(/[,;:]$/, '')}…`
}

/** The articles for a language: the English copy where there is one, else the Macedonian.
 *  `program` 'express': the till's guide (help/express/, help-en/express/). */
export async function helpArticles(lang: Lang, program: 'office' | 'express' = 'office') {
  const mk = await getCollection(program === 'express' ? 'helpExpress' : 'help')
  if (lang === 'mk') return mk.map((e) => ({ id: e.id, data: e.data, entry: e, translated: true }))
  const en = new Map((await getCollection(program === 'express' ? 'helpExpressEn' : 'helpEn')).map((e) => [e.id, e]))
  return mk.map((m) => {
    const e = en.get(m.id)
    return e ? { id: m.id, data: e.data, entry: e, translated: true } : { id: m.id, data: m.data, entry: m, translated: false }
  })
}
