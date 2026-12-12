// How the wiki groups and labels the app's help articles, in both languages.
import type { Lang } from '../i18n/ui'
import { MODULES, joinPackNames, moduleBadge, type ModKey } from './site'

/** The `topic` of an article → its heading on the wiki, in the app's order. */
export const HELP_TOPICS: { key: string; name: Record<Lang, string> }[] = [
  { key: 'general', name: { mk: 'Почеток и општо', en: 'Getting started' } },
  { key: 'documents', name: { mk: 'Документи', en: 'Documents' } },
  { key: 'partners', name: { mk: 'Партнери', en: 'Partners' } },
  { key: 'products', name: { mk: 'Производи и залиха', en: 'Products and stock' } },
  { key: 'payments', name: { mk: 'Плаќања', en: 'Payments' } },
  { key: 'vat', name: { mk: 'ДДВ', en: 'VAT' } },
  { key: 'reports', name: { mk: 'Извештаи', en: 'Reports' } },
  { key: 'settings', name: { mk: 'Подесувања', en: 'Settings' } },
  { key: 'dataimport', name: { mk: 'Вчитај податоци', en: 'Importing data' } },
  { key: 'service', name: { mk: 'Сервис', en: 'Service' } },
  { key: 'rentals', name: { mk: 'Изнајмување', en: 'Rentals' } },
  { key: 'waste', name: { mk: 'Отпад', en: 'Packaging waste' } },
  { key: 'webpage', name: { mk: 'Веб-продавница', en: 'Online store' } },
]

/** The badge of an Express article only a café has (tables, kitchen, the room plan): a shop's
 *  till never shows it. */
export const EXPRESS_CAFE_BADGE: Record<Lang, string> = { mk: 'За угостителство', en: 'For hospitality' }

/** Articles about a module whose own `module` field is empty (the app files them under the
 *  core): the module the website sells them in. */
const SLUG_MODULE: Record<string, ModKey> = {
  'prenos-megju-magacini': 'warehouse', 'magacini-i-vraboteni': 'warehouse', 'seriski-broevi': 'warehouse',
}

/** The badge an article wears: which package or add-on has what it describes — the words Цени
 *  uses, from the one list (site.ts `MODULES` / `moduleBadge`). Until 30.11 the wiki kept its own
 *  copy, and it said „Про" for Набавки and „Стандард" for recurring invoices while Цени said
 *  otherwise (review 2026-11-30). */
export function planBadge(lang: Lang, slug: string, module: string | null | undefined): string | null {
  if (slug === 'partner-kreditni-limit') {
    const finance = MODULES.find((m) => m.key === 'finance')!
    return lang === 'mk'
      ? `Предупредувањето: во секој пакет · блокадата: во ${joinPackNames(finance.in, lang)} или како додаток`
      : `The warning: every package · the block: in ${joinPackNames(finance.in, lang)}, or as an add-on`
  }
  const key = SLUG_MODULE[slug] ?? (module as ModKey | null | undefined)
  return key && MODULES.some((m) => m.key === key) ? moduleBadge(key, lang) : null
}
