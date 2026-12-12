// Every word the site shows, in Macedonian and English. Macedonian is the source.
// Albanian is not published yet (owner 2026-11-26): its route, switch and copy come back
// when a native speaker writes it. Add 'sq' to LANGS and a `sq` copy wherever `en` has one.

export const LANGS = ['mk', 'en'] as const
export type Lang = (typeof LANGS)[number]

export const LANG_LABEL: Record<Lang, string> = { mk: 'МК', en: 'EN' }
export const LANG_NAME: Record<Lang, string> = { mk: 'Македонски', en: 'English' }

export function isLang(v: string | undefined): v is Lang {
  return (LANGS as readonly string[]).includes(v ?? '')
}

/** Where the app lives — the one place the site names it. A build setting
 *  (`PUBLIC_APP_URL`, e.g. http://192.168.0.16:5150/ while testing on a phone,
 *  scripts/phone-preview.ps1), else the hosted address. */
export const APP_URL = (import.meta.env.PUBLIC_APP_URL || 'https://app.saldodesk.mk/').replace(/\/*$/, '/')
/** The site's two doors into the app (owner 2026-11-28). Nothing secret ever
 *  rides them — no account, no token: the app reads them once and cleans its
 *  own address (the app's lib/entryLink.ts).
 *   „Пробајте" → the app's new-company form, in this page's language;
 *   „Најава"   → the app: its login, or — when this browser is already signed
 *                in there — straight into the program. */
export const signupUrl = (lang: Lang) => `${APP_URL}?signup=1&lang=${lang}`
export const loginUrl = (lang: Lang) => `${APP_URL}?lang=${lang}`
/** Express's door (the app's `/kasa`): a new company, Основен with the Express module on its free trial (owner 10.12: no till-only package). */
export const kasaSignupUrl = (lang: Lang) => `${APP_URL}kasa?signup=1&lang=${lang}`
/** A package by business (owner 10.12: Продавница, Работилница, Угостителство, Велепродажба) or Про:
 *  the office's sign-up, opening the firm on that package with its modules on its free trial. The
 *  app takes the same codes (editions.py SIGNUP_PLANS). */
export const packSignupUrl = (lang: Lang, pack: 'prodavnica' | 'rabotilnica' | 'ugostitelstvo' | 'veleprodazba' | 'pro') =>
  `${APP_URL}?signup=1&lang=${lang}&package=${pack}`

/** The pages besides the home page. One slug in every language, so switching
 *  language keeps the visitor on the same page. */
export const PAGES = ['kako-raboti', 'ceni', 'pomosh', 'kontakt', 'uslovi', 'privatnost'] as const
export type Page = (typeof PAGES)[number]

/** The tabs in the top bar (owner 2026-11-26: Функции and Преглед became one, „Како работи";
 *  08.12: no tab of its own for SaldoDesk Express; it lives under „Како работи“, #express, among the modules). */
export const NAV: Page[] = ['kako-raboti', 'ceni', 'pomosh', 'kontakt']

const mk = {
  'site.title': 'Програма за фактури, залиха и ДДВ | SaldoDesk',
  'site.description':
    'Фактури, залиха, долгови и ДДВ за македонски фирми. Работи во прелистувач. Пробајте бесплатно.',
  'skip': 'Прескокни до содржината',
  'menu': 'Мени',
  'menu.close': 'Затвори мени',
  'pan.hint': 'Повлечете со прст за да го видите целиот екран',
  'spot.prev': 'Претходна точка',
  'spot.next': 'Следна точка',
  'spot.of': 'од',
  'video.zoom': 'Одблиску',
  'video.fit': 'Цел кадар',
  'video.full': 'На цел екран',
  'cta.free': 'Бесплатно',
  'cta.noCard': 'без картичка',
  'lang.label': 'Јазик',
  'nav.main': 'Главно мени',
  'cta.trial': 'Пробајте бесплатно',
  'cta.trialShort': 'Пробајте',
  'cta.login': 'Најава',
  'theme.toLight': 'Светла тема',
  'theme.toDark': 'Темна тема',
  'page.kako-raboti': 'Како работи',
  'page.express': 'Express',
  'page.ceni': 'Цени',
  'page.kontakt': 'Контакт',
  'page.pomosh': 'Помош',
  'page.uslovi': 'Услови за користење',
  'page.privatnost': 'Приватност',
  'top': 'Назад на врвот',
  'footer.rights': 'Сите права задржани.',
  'footer.company': 'Назив на фирмата, адреса и ЕДБ',
  'todo': 'ПОПОЛНИ',
  'legal.todo': 'текстот го подготвува правник',
  '404.title': 'Страницата не постои',
  '404.back': 'Назад на почетната',
  '404.description': 'Оваа страница не постои на SaldoDesk. Од почетната стигнувате до сè друго.',
  'desc.uslovi': 'Условите за користење на SaldoDesk, програмата за фактури, залиха и каса.',
  'desc.privatnost': 'Како SaldoDesk ги чува и користи податоците на вашата фирма.',
  'desc.express': 'SaldoDesk Express, каса на допир за ресторан, продавница или кафич. Погледнете како работи.',
}

const en: typeof mk = {
  'site.title': 'Invoicing, stock and VAT software for North Macedonia | SaldoDesk',
  'site.description':
    'Invoices, stock, debts and VAT for businesses in North Macedonia. Runs in your browser. Try it free.',
  'skip': 'Skip to content',
  'menu': 'Menu',
  'menu.close': 'Close menu',
  'pan.hint': 'Drag with your finger to see the whole screen',
  'spot.prev': 'Previous spot',
  'spot.next': 'Next spot',
  'spot.of': 'of',
  'video.zoom': 'Close-up',
  'video.fit': 'Whole frame',
  'video.full': 'Full screen',
  'cta.free': 'Free',
  'cta.noCard': 'no card needed',
  'lang.label': 'Language',
  'nav.main': 'Main menu',
  'cta.trial': 'Try it free',
  'cta.trialShort': 'Try it free',
  'cta.login': 'Log in',
  'theme.toLight': 'Light theme',
  'theme.toDark': 'Dark theme',
  'page.kako-raboti': 'How it works',
  'page.express': 'Express',
  'page.ceni': 'Pricing',
  'page.kontakt': 'Contact',
  'page.pomosh': 'Help',
  'page.uslovi': 'Terms of use',
  'page.privatnost': 'Privacy',
  'top': 'Back to top',
  'footer.rights': 'All rights reserved.',
  'footer.company': 'Company name, address and tax number',
  'todo': 'TO FILL IN',
  'legal.todo': 'a lawyer is preparing this text',
  '404.title': 'Page not found',
  '404.back': 'Back to the home page',
  '404.description': 'This page does not exist on SaldoDesk. The home page takes you everywhere else.',
  'desc.uslovi': 'The terms of use of SaldoDesk, the program for invoices, stock and the till.',
  'desc.privatnost': 'How SaldoDesk keeps and uses your company’s data.',
  'desc.express': 'SaldoDesk Express, a touch till for a restaurant, shop or café. See how it works.',
}

export type Key = keyof typeof mk
const DICTS: Record<Lang, typeof mk> = { mk, en }

export function useT(lang: Lang) {
  return (key: Key) => DICTS[lang][key]
}

export const pageHref = (lang: Lang, page?: Page) => (page ? `/${lang}/${page}/` : `/${lang}/`)

/** Prices: `1.000` in Macedonian, `1,000` in English. */
export const fmtNum = (lang: Lang, n: number) => n.toLocaleString(lang === 'mk' ? 'de-DE' : 'en-US')
export const CURRENCY: Record<Lang, string> = { mk: 'ден.', en: 'MKD' }
