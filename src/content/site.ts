// The site's own words, in Macedonian and English (owner 2026-11-26: short, plain,
// natural language; a tab per page). The tasks live in src/content/tasks/, the areas in areas.ts.
// Every claim must be true of the app today (brief 01 §9). `**…**` = highlighted words.
// PRICES AND WHAT EACH PACKAGE HOLDS ARE EXAMPLES until the owner sets them; the pages say so in a <Todo>.

import type { Lang } from '../i18n/ui'

/** The packages (owner 10.12). SaldoDesk is Основен (500): Партнери, Производи, Документи and
 *  Залиха, with the fiscal receipt on the fiscal printer and everything else in Документи. Every
 *  other part of SaldoDesk is a module added to it, as many as a company wants, each 500 a month
 *  and the complex ones 700 (Express, Увоз / Извоз, Изнајмување): Express is 700 ON TOP of
 *  Основен's 500, 1.200 together (owner 10.12). Express is a module, never a package of its own.
 *  Complete left on 10.12 (owner: „only modules are purchased additionally"); the ready packages
 *  are named by business (owner 10.12, „plans by business"): each is Основен with the modules
 *  that business uses and more users, for less than the same bought one by one, and any other
 *  module is added at its price. Про is every module. Rules: a package always costs less than
 *  its parts, a bigger one always costs more, Про pays off from five modules up. The app's
 *  plans carry the same codes (editions.py PLAN_MODULES). Example prices; yearly = 10 months.
 *  The users are examples as well: the app keeps them per plan version (services/plans.py). */
export type PackKey = 'osnoven' | 'prodavnica' | 'rabotilnica' | 'ugostitelstvo' | 'veleprodazba' | 'pro'
export type PackIcon = 'doc' | 'store' | 'wrench' | 'cup' | 'warehouse' | 'globe'
export const YEAR_MONTHS = 10
export const PACKS: { key: PackKey; monthly: number; users: number; icon: PackIcon; ladder?: true; star?: true }[] = [
  { key: 'osnoven', monthly: 500, users: 2, icon: 'doc' },
  { key: 'prodavnica', monthly: 1400, users: 3, icon: 'store', ladder: true },
  { key: 'rabotilnica', monthly: 1600, users: 3, icon: 'wrench', ladder: true },
  { key: 'ugostitelstvo', monthly: 1900, users: 5, icon: 'cup', ladder: true },
  { key: 'veleprodazba', monthly: 2100, users: 5, icon: 'warehouse', ladder: true },
  { key: 'pro', monthly: 2900, users: 10, icon: 'globe', ladder: true, star: true },
]
export const EXTRA_USER = 150
/** The ready packages: the four by business, then Про. Основен + modules is the way SaldoDesk is sold. */
export const LADDER = PACKS.filter((p) => p.ladder)
/** The packages named by business (owner 10.12), cheapest first. */
export const BUSINESS = LADDER.filter((p) => !p.star)
/** The packages modules are added to: every one (each has the office). */
export const WITH_OFFICE: PackKey[] = PACKS.map((p) => p.key)
export const pack = (key: PackKey) => PACKS.find((p) => p.key === key)!
const mod = (key: ModKey) => MODULES.find((m) => m.key === key)!

/** Основен with these modules: the modules and the monthly total. */
export function withModules(keys: ModKey[]): { mods: ModKey[]; total: number } {
  const mods = ADDONS.map((m) => m.key).filter((k) => keys.includes(k))
  return { mods, total: pack('osnoven').monthly + mods.reduce((s, k) => s + (mod(k).addon ?? 0), 0) }
}

/** The cheapest ready package that holds every one of these modules for no
 *  more than Основен with them: what it saves, and what else it holds. null when none does. */
export function readyPackFor(keys: ModKey[]): { key: PackKey; monthly: number; saved: number; extra: ModKey[]; users: number } | null {
  const { mods, total } = withModules(keys)
  const p = PACKS.filter((x) => x.key !== 'osnoven' && WITH_OFFICE.includes(x.key))
    .sort((a, b) => a.monthly - b.monthly)
    .find((x) => x.monthly <= total && mods.every((k) => mod(k).in.includes(x.key)))
  if (!p) return null
  const extra = ADDONS.filter((m) => m.in.includes(p.key) && !mods.includes(m.key)).map((m) => m.key)
  return { key: p.key, monthly: p.monthly, saved: total - p.monthly, extra, users: p.users }
}

/** What a ready package costs against Основен with the same modules and users bought apart:
 *  the modules it holds beyond Основен, the users beyond Основен's, the price apart, the saving. */
export function packSaving(key: PackKey): { extra: ModKey[]; moreUsers: number; apart: number; saved: number } {
  const p = pack(key)
  const start = pack('osnoven')
  const extra = ADDONS.filter((m) => m.in.includes(key))
  const moreUsers = Math.max(0, p.users - start.users)
  const apart = start.monthly + extra.reduce((s, m) => s + (m.addon ?? 0), 0) + moreUsers * EXTRA_USER
  return { extra: extra.map((m) => m.key), moreUsers, apart, saved: apart - p.monthly }
}

/** What Про holds that no package by business does: the honest reason it is the recommended one. */
export function proOnly(): ModKey[] {
  return ADDONS.filter((m) => !BUSINESS.some((b) => m.in.includes(b.key))).map((m) => m.key)
}

/** The app's modules (backend/module_catalog.py; Brother is not sold on the site).
 *  `in` = the packages that include it, as editions.py PLAN_MODULES grants it; to any other
 *  package it is added for `addon` a month. TO MOVE A MODULE BETWEEN PACKAGES, EDIT ITS `in` LIST (and the app's PLAN_MODULES):
 *  the cards, the table, the calculator and the examples on Цени all follow. Prices (owner
 *  10.12): every module 500 a month; the complex ones 700. Express is ONE module, the app's
 *  `kasa`, with the tables, kitchen and bar inside it. The fiscal printer is part of Основен
 *  (owner 10.12), so it has no line of its own: it is in the core's lines. Analysis, recurring
 *  invoices, Спореди and own fields are add-ons in the app (FORMER_CORE_CODES). */
export type ModKey = 'core' | 'kasa' | 'compare' | 'analysis' | 'recurring'
  | 'custom_fields' | 'purchasing' | 'finance' | 'waste' | 'warehouse' | 'webpage' | 'import_export'
  | 'service' | 'rentals'
export type ModIcon = 'doc' | 'warehouse' | 'cart' | 'money' | 'globe' | 'leaf' | 'store' | 'wrench' | 'printer'
  | 'receipt' | 'pin' | 'cup' | 'chart' | 'repeat' | 'columns' | 'sliders'
/** The price of a module: most are 500 a month, the complex ones 700 (owner 10.12). */
export const MODULE_PRICE = 500
export const COMPLEX_PRICE = 700
export const MODULES: { key: ModKey; icon: ModIcon; in: PackKey[]; addon?: number }[] = [
  { key: 'core', icon: 'doc', in: ['osnoven', 'prodavnica', 'rabotilnica', 'ugostitelstvo', 'veleprodazba', 'pro'] },
  { key: 'kasa', icon: 'pin', in: ['prodavnica', 'ugostitelstvo', 'pro'], addon: COMPLEX_PRICE },
  { key: 'warehouse', icon: 'warehouse', in: ['ugostitelstvo', 'veleprodazba', 'pro'], addon: MODULE_PRICE },
  { key: 'purchasing', icon: 'cart', in: ['prodavnica', 'rabotilnica', 'ugostitelstvo', 'veleprodazba', 'pro'], addon: MODULE_PRICE },
  { key: 'finance', icon: 'money', in: ['veleprodazba', 'pro'], addon: MODULE_PRICE },
  { key: 'service', icon: 'wrench', in: ['rabotilnica', 'pro'], addon: MODULE_PRICE },
  { key: 'compare', icon: 'columns', in: ['pro'], addon: MODULE_PRICE },
  { key: 'analysis', icon: 'chart', in: ['veleprodazba', 'pro'], addon: MODULE_PRICE },
  { key: 'recurring', icon: 'repeat', in: ['rabotilnica', 'pro'], addon: MODULE_PRICE },
  { key: 'custom_fields', icon: 'sliders', in: ['pro'], addon: MODULE_PRICE },
  { key: 'waste', icon: 'leaf', in: ['pro'], addon: MODULE_PRICE },
  { key: 'webpage', icon: 'store', in: ['pro'], addon: MODULE_PRICE },
  { key: 'import_export', icon: 'globe', in: ['pro'], addon: COMPLEX_PRICE },
  { key: 'rentals', icon: 'printer', in: ['pro'], addon: COMPLEX_PRICE },
]
/** The modules added to Основен for a price: the calculator's list, Express first. */
export const ADDONS = MODULES.filter((m) => m.addon != null)

/** Example setups on Цени (owner 09.12: „make examples for each one"): a business and the
 *  modules it would add to Основен. Every total comes from MODULES and PACKS, never typed. */
export type SetupKey = 'cafe' | 'restaurant' | 'shop' | 'wholesale' | 'repair' | 'copiers'
export const SETUPS: { key: SetupKey; icon: ModIcon; mods: ModKey[] }[] = [
  { key: 'cafe', icon: 'cup', mods: ['kasa'] },
  { key: 'restaurant', icon: 'warehouse', mods: ['kasa', 'warehouse', 'purchasing'] },
  { key: 'shop', icon: 'store', mods: ['kasa', 'purchasing'] },
  { key: 'wholesale', icon: 'cart', mods: ['warehouse', 'purchasing', 'finance', 'analysis'] },
  { key: 'repair', icon: 'wrench', mods: ['service'] },
  { key: 'copiers', icon: 'printer', mods: ['rentals', 'recurring'] },
]

/** The order names are said in: from the smallest to the largest. */
export const SAY_ORDER: PackKey[] = ['osnoven', 'prodavnica', 'rabotilnica', 'ugostitelstvo', 'veleprodazba', 'pro']

/** Words joined the way people say them: „А", „А и Б", „А, Б и В" (or „А, Б или В"). */
export function joinWords(words: string[], lang: Lang, joiner: 'and' | 'or' = 'and'): string {
  const last = SITE[lang].prices[joiner]
  return words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')}${last}${words[words.length - 1]}`
}

/** Package names joined the way people say them, from the smallest to the largest. */
export function joinPackNames(keys: PackKey[], lang: Lang, joiner: 'and' | 'or' = 'and'): string {
  const P = SITE[lang].prices
  return joinWords([...keys].sort((a, b) => SAY_ORDER.indexOf(a) - SAY_ORDER.indexOf(b)).map((k) => P.packs[k].name), lang, joiner)
}

/** Where a module stands, in the words Цени uses — the ONE badge „Како работи" and the wiki
 *  wear too (review 2026-11-30: three lists said three different things about Набавки and
 *  recurring invoices). Owner 10.12: a module's price is said ON TOP of Основен („Express
 *  costs 700 additional to that 500"). null for the core: nothing to say.
 *  To move a module, edit its `in` list above; every page follows. */
export function moduleBadge(key: ModKey, lang: Lang): string | null {
  const m = MODULES.find((x) => x.key === key)
  if (!m || m.addon == null) return null
  return SITE[lang].prices.badge(m.addon.toLocaleString(lang === 'mk' ? 'de-DE' : 'en-US'))
}

/** The offer the site promises on every page: the trial, no card, paying by invoice, the data
 *  after the trial. The app must keep each promise before the site is public (review
 *  2026-11-30: the app gives the core with no end date and a separate 30-day trial per add-on,
 *  started by hand). Until the owner has checked them, every page carries a marker and
 *  `npm run check:launch` refuses the build, listing them. Set it to true only when each
 *  claim below is true in the app. */
export const OFFER_CONFIRMED = false
export const OFFER_CLAIMS = [
  'Бесплатна проба, со сите модули (секоја нова фирма, без да вклучува рачно)',
  'Без картичка за пробата',
  'Плаќање по фактура, со банкарски трансфер; ништо не се наплаќа автоматски',
  'По пробата без плаќање: податоците остануваат за читање и извоз',
]

/** `short`: the name in the comparison table and in a list of words; `example`: the „Пример:“ line
 *  on the module's card, a concrete business and what the module does for it, true of the app today. */
interface ModText { name: string; short?: string; who: string; lines: string[]; example: string }

const mk = {
  home: {
    title: 'Фактури, залиха и долгови **на едно место.**',
    text: 'Програма за македонски фирми. Работи во прелистувач, без инсталација.',
    cta2: 'Погледнете како работи',
    note: 'Бесплатно · без картичка',
    alt: 'Нова фактура во SaldoDesk: под ставката се залихата, набавната цена и последната платена цена.',
    whatTitle: 'Што можете да правите',
    allFeatures: 'Сè што може програмата',
    tourTitle: 'Прошетајте низ програмата',
    tourText: 'Секој дел од програмата, со вистински екрани и чекори за секоја работа.',
    tourCta: 'Како работи',
    priceTitle: (from: string) => `Од ${from} ден. месечно`,
    priceText: 'Основен со модулите што ви требаат, или пакет за вашата дејност. Пробајте бесплатно. Плаќате по фактура.',
    priceCta: 'Погледнете ги цените',
    /** Основен, the packages by business and Про, right under the hero (owner 07.12, 10.12). */
    products: {
      title: 'Кој SaldoDesk ви треба?',
      text: 'Основата и модулите што ви требаат, или пакет за вашата дејност. Секој го пробувате бесплатно.',
      business: 'Пакети по дејност',
      from: (v: string) => `од ${v}`,
      eyebrow: 'SaldoDesk',
      perMonth: 'ден. месечно',
      whoLabel: 'За кого',
      whyLabel: 'Зошто',
      priceLink: 'Цена и состав',
      expressLink: 'Повеќе за Express',
      cards: {
        osnoven: {
          who: 'Секоја фирма: продавница, кафич, сервис или трговија.',
          what: 'Партнери, производи, документи и залиха, со фискална сметка на фискален печатач. Модулите, како касата Express или Сервис, ги додавате кога ќе ви затребаат, по нивната цена.',
          why: 'Плаќате само за она што го користите.',
        },
        business: {
          who: 'Продавница, работилница, кафич или ресторан, трговија на големо.',
          what: 'Основен со модулите што ги користи вашата дејност, во еден пакет и со повеќе корисници.',
          why: 'Секој пакет чини помалку од истите модули земени одделно.',
        },
        pro: {
          who: 'Увозник, извозник или поголема фирма.',
          what: 'Сè што има SaldoDesk: сите модули, со касата Express, увоз и извоз, амбалажа и веб-продавница, и 10 корисници.',
          why: 'Се исплати кога ви требаат пет или повеќе модули.',
        },
      } as Record<'osnoven' | 'business' | 'pro', { who: string; what: string; why: string }>,
    },
  },
  kako: {
    title: 'Како работи',
    text: 'Изберете SaldoDesk или модулот Express, па одете дел по дел, онака како е подредено во менито. Сликите и видеата се од програмата, на измислена фирма.',
    explore: 'Разгледајте го екранот',
    exploreHint: 'Кликнете на број.',
    tasks: 'Што правите тука',
    steps: 'Чекори',
    more: 'Цело упатство',
    top: 'Назад на врвот',
    next: 'Следен чекор',
    replay: 'Пушти повторно',
    pause: 'Паузирај го видеото',
    play: 'Пушти го видеото',
    pick: 'Изберете',
    officeIndex: 'Деловите на SaldoDesk',
    tillIndex: 'Деловите на модулот Express',
    railLabel: 'Брзо до дел',
    office: { name: 'SaldoDesk', sub: 'Фактури, залиха, плаќања и извештаи' },
    till: { name: 'Модул Express', sub: 'Каса на допир за ресторан, продавница или кафич' },
  },
  prices: {
    title: 'Цени',
    text: 'Пробајте бесплатно. Потоа плаќате по фактура.',
    todo: 'цените и составот на пакетите се примерни',
    month: 'Месечно',
    year: 'Годишно',
    yearBadge: (free: number) => (free === 1 ? '1 месец бесплатно' : `${free} месеци бесплатно`),
    perMonth: 'месечно',
    perYear: 'годишно',
    yearAsMonth: (v: string) => `= ${v} ден. месечно`,
    perMonthShort: '/мес.',
    users: (n: number) => `${n} корисници`,
    star: 'Препорачано',
    eyebrow: 'SaldoDesk',
    packs: {
      osnoven: { name: 'Основен', who: 'Основата за секоја фирма' },
      prodavnica: { name: 'Продавница', who: 'Маркет, пекара, бутик или киоск: брза каса со баркод и листа за нарачка по добавувач.' },
      rabotilnica: { name: 'Работилница', who: 'Сервис за апарати, возила или машини: налози во работилница и на терен, и фактури што се прават сами.' },
      ugostitelstvo: { name: 'Угостителство', who: 'Кафич, бар или ресторан: маси, кујна и шанк, залиха по магацин и набавки.' },
      veleprodazba: { name: 'Велепродажба', who: 'Трговија на големо и дистрибуција: магацини, набавки, кредитен лимит и споредба со лани.' },
      pro: { name: 'Про', who: 'Сите модули на SaldoDesk, за поголема фирма.' },
    } as Record<PackKey, { name: string; who: string }>,
    /** The packages by business and Про (owner 10.12). */
    ladder: {
      title: 'Пакети по дејност',
      text: 'Секој пакет е Основен со модулите што ги користи таа дејност, и со повеќе корисници. Чини помалку од истите модули земени одделно. На секој пакет додавате и други модули, по нивната цена.',
      plus: 'Основен, плус:',
      pro: {
        lead: 'Сè од пакетите по дејност, плус:',
        moreUsers: (pro: number, from: number) => `${pro} корисници наместо ${from}`,
      },
      saving: (apart: string, saved: string) => `Одделно: ${apart} ден. месечно. Со пакетот заштедувате ${saved} ден.`,
    },
    /** Основен + modules: how SaldoDesk is sold (owner 10.12). */
    build: {
      title: 'Основен + модули по избор',
      text: (mod: string, complex: string) => `SaldoDesk е Основен: партнери, производи, документи и залиха, со фискална сметка и сè друго во Документи. Сè останато се модули. Додавате колку сакате и кога сакате, а секој модул се плаќа месечно: ${mod} ден., а посложените ${complex} ден.`,
      included: 'Во Основен',
    },
    /** The calculator: Основен plus the ticked modules. */
    calc: {
      title: 'Пресметајте ја цената',
      text: 'Изберете ги модулите што ви требаат. Основен е секогаш вклучен.',
      legend: 'Модули за Основен',
      modules: 'модули',
      users: (n: number, extra: string) => `${n} корисници. Секој нов корисник: +${extra} ден. месечно.`,
      better: (name: string, users: number, price: string) => `${name} го има сето ова, со ${users} корисници, за ${price} ден. месечно.`,
      saved: (v: string) => `Тоа е ${v} ден. помалку.`,
      see: (name: string) => `Погледнете го ${name}`,
    },
    /** Express as a module inside SaldoDesk (owner 09.12). The app: the office's menu item
     *  „Каса" (frontend app/nav.ts, module `kasa`) opens the till at /kasa. */
    asModule: {
      title: 'Express: касата е модул',
      text: 'Express е модул на SaldoDesk: екран на допир за продавница, кафич, бар или ресторан. Во менито има свој таб, „Express“. Го додавате кога ќе ви треба и го пробувате бесплатно, како секој друг модул. Ако повеќе не ви треба, го исклучувате.',
      price: (price: string, base: string, total: string) => `Express чини ${price} ден. месечно, над Основен од ${base} ден.: вкупно ${total} ден. месечно. Масите, кујната и шанкот се вклучени.`,
      parts: ['Брза фискална сметка, преку пулт', 'Маси, кујна и шанк, за угостителство'],
      inPacks: (names: string) => `Вклучен е и во пакетите ${names}.`,
      seePacks: 'Погледнете ги пакетите',
    },
    /** Example setups: SETUPS above. */
    setups: {
      title: 'Примери: колку би платиле',
      text: 'Неколку фирми и модулите што би ги зеле. Цената е Основен плус модулите.',
      total: 'Вкупно, месечно',
      year: (v: string) => `Годишно ${v} ден.`,
      better: (name: string, plus: string, price: string, saved: string) => `${name} го има сето ова, плус ${plus}, за ${price} ден. месечно. Заштедувате ${saved} ден.`,
      same: (name: string, plus: string) => `За истата цена, ${name} го има сето ова, плус ${plus}.`,
      otherMods: 'сите други модули',
      see: (name: string) => `Погледнете го ${name}`,
      items: {
        cafe: { title: 'Кафич или бар', text: 'Маси и нарачки на таблет, фискална сметка и смена. Фактурите и залихата се во Основен.' },
        restaurant: { title: 'Ресторан со магацин и набавки', text: 'Маси, кујна и шанк, залиха по магацин за намирниците и листа за нарачка по добавувач.' },
        shop: { title: 'Продавница', text: 'Брза каса со баркод и фискална сметка, и листа за нарачка по добавувач кога залихата ќе падне.' },
        wholesale: { title: 'Трговија на големо', text: 'Повеќе магацини, листа за нарачка, кредитен лимит по купувач, потсетници за доспеани фактури и споредба со лани.' },
        repair: { title: 'Сервис за апарати', text: 'Машините на купувачите, сервисни налози во работилница и на терен, понуди и фактури.' },
        copiers: { title: 'Изнајмување копири', text: 'Договори и читања на броилата за секој копир, а фактурите што се исти секој месец се прават сами.' },
      } as Record<SetupKey, { title: string; text: string }>,
    },
    compareTitle: 'Пакетите, еден до друг',
    compareText: 'Модулите се делови од програмата. Некои се во пакетот, а другите ги додавате кога ќе ви затребаат, на секој пакет.',
    compareBuild: 'Цената на секој модул за Основен, со пресметка, е погоре во „Основен + модули по избор“.',
    compareSwipe: 'Лизгајте ја табелата лево и десно за сите пакети.',
    module: 'Можност',
    usersRow: 'Корисници',
    /** The core's row in the comparison: „Основен пакет" there would read as the Основен package. */
    coreRow: { name: 'Документи и залиха', who: 'Фактури, понуди, залиха, плаќања, ДДВ и фискални сметки' },
    extraUser: 'Дополнителен корисник',
    extraUserShort: 'Доп. корисник',
    included: 'Вклучено',
    notIncluded: 'Не е вклучено',
    legendIncluded: 'вклучено во пакетот',
    legendAddon: 'се додава, месечно',
    legendNot: 'не е вклучено',
    modulesTitle: 'Модулите одблиску',
    modulesText: 'Што прави секој модул, со пример од вистинска работа.',
    example: 'Пример:',
    inPacks: (names: string) => `Во пакетите ${names}`,
    and: ' и ',
    or: ' или ',
    badge: (price: string) => `Модул: Основен + ${price} ден. месечно`,
    addonAny: 'На Основен или на друг пакет',
    mods: {
      core: { name: 'Основен пакет', who: 'Сè што ѝ треба на секоја фирма', lines: ['Партнери и производи', 'Фактура, понуда, испратница, приемница и другите документи', 'е-Фактура', 'Фискална сметка на фискален печатач и дневен извештај', 'Залиха: пренос, попис, нивелација, требување', 'Плаќања, аванси и долгови', 'ДДВ книги и ДДВ-04', 'Промет и добивка', 'Премин од друга програма'], example: 'мала трговска фирма издава фактури, прима стока со приемница и на крајот на месецот ги вади ДДВ книгите.' },
      kasa: { name: 'Express', who: 'Каса на допир за продавница, кафич, бар или ресторан', lines: ['Продажба на допир: таблет, компјутер или телефон', 'Баркод, плочки и пребарување', 'Фискална сметка на фискален печатач', 'Смена, пресек X и дневен извештај Z', 'Маси, нарачки до кујна и шанк, поделена сметка', 'Келнери и нивното раздолжување', 'Секоја продажба е документ во SaldoDesk', 'Продава и без интернет, со SaldoDesk за Windows'], example: 'кафич ги гледа масите на таблет, келнерот праќа нарачка до шанкот, а навечер смената се затвора со извештај Z.' },
      compare: { name: 'Спореди', who: 'Кога избирате меѓу неколку', lines: ['Производи, партнери, документи или машини', 'Од 2 до 5, едни до други', 'Со разликите меѓу нив'], example: 'продавница става три печатачи еден до друг и веднаш ги гледа разликите.' },
      analysis: { name: 'Анализи', who: 'Кога сакате да видите што се менува', lines: ['Два периоди еден до друг', 'Споредба со истиот период лани', 'Нови и изгубени купувачи', 'Бавни производи'], example: 'дистрибутер го споредува овој месец со истиот лани и гледа кои купувачи престанале да купуваат.' },
      recurring: { name: 'Фактури што се повторуваат', who: 'Кога фактурирате исто секој месец', lines: ['Фактурата се прави сама, по распоред', 'Секој месец или по друг циклус', 'Како нацрт или веднаш издадена'], example: 'сметководствено биро ја фактурира месечната услуга, а фактурите се прават сами секој месец.' },
      custom_fields: { name: 'Свои полиња и распоред', who: 'Кога формите треба да бидат по ваше', lines: ['Свои полиња на партнерите, производите и сервисот', 'Преименување и криење на полињата', 'Свој распоред на полињата'], example: 'продавница за делови за автомобили додава поле „Модел на возило“ на производите и ги крие полињата што не ги користи.' },
      purchasing: { name: 'Набавки', who: 'Кога нарачувате редовно', lines: ['Листа за нарачка по добавувач', 'Минимална залиха и количина за нарачка', 'Основен добавувач на производот'], example: 'маркет добива листа што да нарача од секој добавувач, според минималната залиха.' },
      finance: { name: 'Финансии / Банкарство', short: 'Финансии', who: 'Кога ги следите долговите', lines: ['Кредитен лимит по купувач', 'Лимит кон добавувач', 'Потсетници за доспеани фактури по е-пошта'], example: 'дистрибутер на пијалаци запира фактура над кредитниот лимит на купувачот и праќа потсетници за доспеаните фактури по е-пошта.' },
      waste: { name: 'Управување со отпад', who: 'Кога пријавувате амбалажа', lines: ['Видови пакување и палети', 'Пакување по производ', 'Месечен извештај за амбалажа (ПАКОМАК)'], example: 'производител на сокови го вади месечниот извештај за амбалажата за ПАКОМАК.' },
      warehouse: { name: 'Магацинско работење', who: 'Кога имате повеќе магацини', lines: ['Повеќе магацини', 'Минимална залиха по магацин', 'Сериски броеви и серии со рок на траење', 'Барања за пренос', 'Ознаки, слика и компатибилни производи'], example: 'фирма со продавница и магацин во друг град ја гледа залихата по магацин и ги следи сериите со рок на траење.' },
      webpage: { name: 'Веб-страница', who: 'Кога имате веб-продавница', lines: ['Врска со продавница на WooCommerce', 'Име, шифра, цена и залиха', 'Категории и брендови'], example: 'продавница за спортска опрема ги има истите цени и залиха во SaldoDesk и во својата продавница на WooCommerce.' },
      import_export: { name: 'Увоз / Извоз', who: 'Кога купувате или продавате во странство', lines: ['Девизна фактура', 'Увоз по набавна цена, со зависните трошоци', 'Извозна фактура во странска валута'], example: 'увозник на плочки ја прима стоката по набавна цена со царината и превозот, а во странство продава во евра.' },
      service: { name: 'Сервис', who: 'Кога поправате апарати', lines: ['Машините на купувачите', 'Сервисни налози во работилница и на терен', 'Понуди и фактурирање', 'Приговори'], example: 'сервис за бела техника ги прима машините, ги води налозите во работилница и на терен и ја фактурира поправката.' },
      rentals: { name: 'Изнајмување', who: 'Кога изнајмувате копири и печатачи', lines: ['Договори за изнајмување', 'Читања на броилата', 'Месечно фактурирање'], example: 'фирма што изнајмува копири ги запишува броилата секој месец и од нив ги фактурира копиите.' },
    } as Record<ModKey, ModText>,
    /** SaldoDesk for Windows (owner 04.12): ONE installer, two icons, offline selling.
     *  The installer is handed out by the app to a signed-in administrator (it links the
     *  PC to the company's server); the site says where, never a public file. Every line
     *  must stay true of the app: Express → Подесувања → Компјутери, Подесувања →
     *  Синхронизација → Компјутери, `OFFLINE_LIMIT_WORKING_DAYS` = 5. */
    desktop: {
      title: 'SaldoDesk за Windows: касата продава и без интернет',
      text: 'Една инсталација за компјутерот на касата или во канцеларијата, со две икони: SaldoDesk и SaldoDesk Express. Кога интернетот ќе падне, касата продолжува да продава и да печати фискални сметки. Сè се праќа само штом се врати врската.',
      lines: [
        'Една инсталација, две икони: SaldoDesk и SaldoDesk Express',
        'Производите, цените, ДДВ и залихата се и на компјутерот',
        'Без интернет: продажба и фискална сметка на печатачот на тој компјутер',
        'Сметките се праќаат сами. Бројот го дава серверот, па ниедна не се брои двапати',
        'Колку компјутери ви требаат, секој со свој код за поврзување',
        'Нова верзија се нуди сама и се проверува пред да се инсталира',
      ],
      howTitle: 'Каде се презема',
      how: [
        'Отворете сметка или најавете се.',
        'Во SaldoDesk Express: Подесувања → Компјутери. Во канцеларијата: Подесувања → Синхронизација → Компјутери.',
        '„Преземи SaldoDesk за Windows“, инсталирајте, па поврзете го компјутерот со кодот.',
      ],
      note: 'Windows 10 или 11 (64-битен). Без интернет поврзаниот компјутер работи до 5 работни дена: продава и ја води целата смена (отворање, влог и подигање, X и Z). Масите чекаат на серверот. Таблет и телефон работат преку серверот, со интернет.',
      cta: 'Најавете се за преземање',
    },
    factsTitle: 'Како се плаќа',
    facts: [
      'Без картичка за пробата.',
      'Плаќате по фактура, со банкарски трансфер.',
      'Ништо не се наплаќа автоматски.',
      'Ако не продолжите, податоците остануваат достапни за читање и извоз.',
    ],
  },
  contact: {
    title: 'Контакт',
    text: 'Јавете се или пишете. Ќе ви ја покажеме програмата за 15 минути.',
    person: 'Лице за контакт',
    todoPerson: 'име и улога',
    phone: 'Телефон / Viber',
    email: 'Е-пошта',
    hours: 'Работно време',
    todoPhone: 'телефонски број',
    todoEmail: 'е-пошта',
    todoHours: 'денови и часови',
  },
  cta: { title: 'Пробајте го на вашата фирма.', note: 'Бесплатно · без картичка' },
  /** SaldoDesk Express's own page (owner 07.12): what it is, how it works, the two ways of
   *  selling, what you can make your own and who it is for. Only `cta` and `guide` are read
   *  today (the page itself became Како работи's Express part on 08.12). The pictures are the
   *  till's real screens on a made-up café. */
  express: {
    eyebrow: 'SaldoDesk Express',
    title: 'Каса на допир, **брза и едноставна.**',
    text: 'Express е касата на SaldoDesk. Продавате на допир, печатите фискална сметка и ја затворате смената со дневен извештај. За киоск, пекара, продавница, кафуле или бар.',
    cta: 'Пробајте Express',
    priceLink: 'Цена и состав на Express',
    note: 'Бесплатно · без картичка · таблет, компјутер или телефон',
    alt: 'Брза продажба во SaldoDesk Express: сметка лево, производите по категории десно',
    stepsTitle: 'Како работи',
    guide: {
      title: 'SaldoDesk Express, чекор по чекор',
      text: 'Касата, дел по дел. Секој чекор има кратко видео од самата каса, на измислено кафуле.',
      link: 'Секој чекор на видео',
      about: 'Што е SaldoDesk Express',
    },
    /** The module's film on „Како работи" (owner 10.12: a demo video for every module, Express first).
     *  Shown only once its file is in public/video (the owner approves it first). */
    film: {
      label: 'Филм за SaldoDesk Express',
      caption: 'Нарачка на маса до кујната и шанкот, наплата со фискална сметка, сметката во „Документи“ и прометот за денот. Вистинската каса, на измислено кафуле.',
      langNote: '',
      track: 'Македонски',
    },
    steps: [
      { title: 'Подесете ја', text: 'Изберете продавница или угостителство. Express ви подготвува категории, а за угостителство и готово мени и маси. Производите и цените ги ставате по свое.' },
      { title: 'Продавајте на допир', text: 'Допрете производ, скенирајте баркод или пребарајте. Количина, попуст и паркирана сметка се на едно допирање.' },
      { title: 'Наплатете', text: 'Готовина, картичка или двете. Касата го пресметува кусурот и ја печати фискалната сметка.' },
      { title: 'Затворете ја смената', text: 'Пресек X во текот на денот. На крајот ја броите готовината и печатите дневен извештај Z.' },
    ],
    modesTitle: 'Еден Express, два начина на продажба',
    modes: {
      shop: {
        title: 'Продавница, пекара, киоск',
        points: ['Баркод скенер и етикети од вага', 'Брзи банкноти за кусур', 'Паркирана сметка додека купувачот се враќа по нешто', 'Попуст со право или со ПИН на одговорниот'],
      },
      cafe: {
        title: 'Кафуле, бар, ресторан',
        points: ['Салата нацртана како што е, со вашите маси', 'Нарачки до кујна и шанк, со белешки', 'Поделена сметка: по гостин или по ставка', 'Преместување, спојување и предавање маса'],
      },
    },
    screensTitle: 'Екраните, онакви какви што се',
    screensText: 'Сликите се од самата каса, на измислено кафуле.',
    screens: [
      { img: 'express-masi', title: 'Маси', text: 'Салата ја гледате како што е. Зафатената маса е обоена, со износот, минутите и келнерот. Допрете ја и сте во сметката.' },
      { img: 'express-smetka', title: 'Сметка на маса', text: 'Додавате во тури и ја праќате нарачката. Наплаќате сè, по гостин или избрани ставки, со брз попуст на едно допирање.' },
      { img: 'express-kujna', title: 'Кујна и шанк', text: 'Секоја нарачка е картичка. По 10 минути добива жолт раб, по 15 црвен, а нова нарачка ѕвони. Минутите ги одредувате вие.' },
    ],
    makeTitle: 'Прилагодете ја по свое',
    makeText: 'Сè се подесува од Подесувања (⚙), без повик до нас. Секоја промена на изгледот ја гледате однапред.',
    make: [
      { img: 'express-raspored', title: 'Распоред на просториите', text: 'Нацртајте ја салата и терасата. Маси квадратни, правоаголни, тркалезни, овални или шанкерски, со столици, фотељи, столчиња или клупи. Додајте шанк, врати, прозорци, цвеќе и натписи.' },
      { img: 'express-podesuvanja', title: 'Изглед на касата', text: 'Големина, облик и боја на копчињата, слика на производот и поголем текст. Секој уред може да има светла или темна тема и свој јазик.' },
    ],
    makePoints: ['Боја и слика за секој производ', 'Брзи попусти и брзи банкноти', 'Македонски, албански или англиски', 'Звук за нова нарачка во кујната'],
    featuresTitle: 'Што уште има во Express',
    features: [
      { icon: 'receipt', title: 'Фискална сметка', text: 'На фискален печатач, со сите стапки на ДДВ.' },
      { icon: 'users', title: 'Секој со свој ПИН', text: 'Лицето што продава се менува со ПИН. Цените и попустите ги менува само кој смее.' },
      { icon: 'monitor', title: 'Продава и без интернет', text: 'На компјутер со SaldoDesk за Windows касата продава и кога интернетот ќе падне.' },
      { icon: 'history', title: 'Смена и промет', text: 'Пресек X, дневен извештај Z, промет по ден и месецот во Excel.' },
      { icon: 'doc', title: 'Цени од Excel', text: 'Производите и цените ги внесувате од табела, а многу цени менувате одеднаш.' },
      { icon: 'shield', title: 'Режим за обука', text: 'Нов вработен вежба на вистинската каса, без да печати и без да се запише продажба.' },
      { icon: 'lock', title: 'Заклучен уред', text: 'Излезот од касата бара ПИН на менаџер, па уредот во локалот останува во касата.' },
      { icon: 'pin', title: 'Упатство во касата', text: 'Пребарливо упатство за секој екран, достапно од Подесувања.' },
    ],
    whoTitle: 'За кого е Express',
    who: ['Киоск и трафика', 'Пекара и слаткарница', 'Мала продавница', 'Кафуле и бар', 'Брза храна', 'Ресторан'],
    star: 'Препорачано',
  },
}

const en: typeof mk = {
  home: {
    title: 'Invoices, stock and debts **in one place.**',
    text: 'Business software for companies in North Macedonia. Runs in your browser, nothing to install.',
    cta2: 'See how it works',
    note: 'Free · no card needed',
    alt: 'A new invoice in SaldoDesk: under the line, the stock, the cost price and the last price paid.',
    whatTitle: 'What you can do',
    allFeatures: 'Everything the program does',
    tourTitle: 'Walk through the program',
    tourText: 'Every part of the program, with real screens and the steps for each job.',
    tourCta: 'How it works',
    priceTitle: (from: string) => `From ${from} MKD a month`,
    priceText: 'Basic with the modules you need, or a package for your line of business. Try it free. You pay by invoice.',
    priceCta: 'See pricing',
    products: {
      title: 'Which SaldoDesk do you need?',
      text: 'The base and the modules you need, or a package for your line of business. You can try each one free.',
      business: 'Packages by business',
      from: (v: string) => `from ${v}`,
      eyebrow: 'SaldoDesk',
      perMonth: 'MKD a month',
      whoLabel: 'For',
      whyLabel: 'Why',
      priceLink: 'Price and contents',
      expressLink: 'More about Express',
      cards: {
        osnoven: {
          who: 'Any business: a shop, café, repair service or trading company.',
          what: 'Partners, products, documents and stock, with fiscal receipts on a fiscal printer. You add modules, like the Express till or Service, when you need them, at their price.',
          why: 'You pay only for what you use.',
        },
        business: {
          who: 'A shop, workshop, café or restaurant, or a wholesaler.',
          what: 'Basic with the modules your line of business uses, in one package and with more users.',
          why: 'Each package costs less than the same modules taken one by one.',
        },
        pro: {
          who: 'An importer, exporter or larger business.',
          what: 'Everything SaldoDesk does: every module, with the Express till, import and export, packaging waste and the online store link, and 10 users.',
          why: 'It pays off when you need five modules or more.',
        },
      },
    },
  },
  kako: {
    title: 'How it works',
    text: 'Choose SaldoDesk or the Express module, then go part by part, in the order of the menu. The pictures and videos are from the program, with a made-up company.',
    explore: 'Explore the screen',
    exploreHint: 'Click a number.',
    tasks: 'What you do here',
    steps: 'Steps',
    more: 'Full guide',
    top: 'Back to top',
    next: 'Next step',
    replay: 'Play again',
    pause: 'Pause the video',
    play: 'Play the video',
    pick: 'Choose',
    officeIndex: 'Parts of SaldoDesk',
    tillIndex: 'Parts of the Express module',
    railLabel: 'Jump to a part',
    office: { name: 'SaldoDesk', sub: 'Invoices, stock, payments and reports' },
    till: { name: 'Express module', sub: 'A touch till for a restaurant, shop or café' },
  },
  prices: {
    title: 'Pricing',
    text: 'Try it free. After that, you pay by invoice.',
    todo: 'example prices and package contents',
    month: 'Monthly',
    year: 'Yearly',
    yearBadge: (free: number) => (free === 1 ? '1 month free' : `${free} months free`),
    perMonth: 'per month',
    perYear: 'per year',
    yearAsMonth: (v: string) => `= ${v} MKD a month`,
    perMonthShort: '/mo',
    users: (n: number) => `${n} users`,
    star: 'Recommended',
    eyebrow: 'SaldoDesk',
    packs: {
      osnoven: { name: 'Basic', who: 'The base for every business' },
      prodavnica: { name: 'Shop', who: 'A market, bakery, boutique or kiosk: a quick till with barcodes and a reorder list per supplier.' },
      rabotilnica: { name: 'Workshop', who: 'Repairs of appliances, vehicles or machines: service orders in the workshop and on site, and invoices that make themselves.' },
      ugostitelstvo: { name: 'Hospitality', who: 'A café, bar or restaurant: tables, kitchen and bar, stock per warehouse and purchasing.' },
      veleprodazba: { name: 'Wholesale', who: 'Wholesale and distribution: warehouses, purchasing, credit limits and comparison with last year.' },
      pro: { name: 'Pro', who: 'Every module of SaldoDesk, for a larger business.' },
    } as Record<PackKey, { name: string; who: string }>,
    ladder: {
      title: 'Packages by business',
      text: 'Each package is Basic with the modules that line of business uses, and more users. It costs less than the same modules taken one by one. You can add other modules to any package, at their price.',
      plus: 'Basic, plus:',
      pro: {
        lead: 'Everything in the packages by business, plus:',
        moreUsers: (pro: number, from: number) => `${pro} users instead of ${from}`,
      },
      saving: (apart: string, saved: string) => `Apart: ${apart} MKD a month. With the package you save ${saved} MKD.`,
    },
    build: {
      title: 'Basic + the modules you choose',
      text: (mod: string, complex: string) => `SaldoDesk is Basic: partners, products, documents and stock, with the fiscal receipt and everything else in Documents. Everything else is a module. You add as many as you like, whenever you like, and each module is paid monthly: ${mod} MKD, and the more complex ones ${complex} MKD.`,
      included: 'In Basic',
    },
    calc: {
      title: 'Work out your price',
      text: 'Pick the modules you need. Basic is always included.',
      legend: 'Modules for Basic',
      modules: 'modules',
      users: (n: number, extra: string) => `${n} users. Each extra user: +${extra} MKD a month.`,
      better: (name: string, users: number, price: string) => `${name} has all of this, with ${users} users, for ${price} MKD a month.`,
      saved: (v: string) => `That is ${v} MKD less.`,
      see: (name: string) => `See ${name}`,
    },
    asModule: {
      title: 'Express: the till is a module',
      text: 'Express is a module of SaldoDesk: a touch screen for a shop, café, bar or restaurant. It has its own tab in the menu, “Express”. You add it when you need it and try it free, like any other module. When you no longer need it, you switch it off.',
      price: (price: string, base: string, total: string) => `Express costs ${price} MKD a month on top of Basic at ${base} MKD: ${total} MKD a month in all. The tables, kitchen and bar are included.`,
      parts: ['Quick fiscal receipt, over the counter', 'Tables, kitchen and bar, for hospitality'],
      inPacks: (names: string) => `It is also included in the ${names} packages.`,
      seePacks: 'See the packages',
    },
    setups: {
      title: 'Examples: what you would pay',
      text: 'A few businesses and the modules they would take. The price is Basic plus the modules.',
      total: 'Total, per month',
      year: (v: string) => `Yearly ${v} MKD`,
      better: (name: string, plus: string, price: string, saved: string) => `${name} has all of this, plus ${plus}, for ${price} MKD a month. You save ${saved} MKD.`,
      same: (name: string, plus: string) => `For the same price, ${name} has all of this, plus ${plus}.`,
      otherMods: 'every other module',
      see: (name: string) => `See ${name}`,
      items: {
        cafe: { title: 'Café or bar', text: 'Tables and orders on a tablet, fiscal receipts and shifts. Invoices and stock live in Basic.' },
        restaurant: { title: 'Restaurant with a store room and purchasing', text: 'Tables, kitchen and bar, stock per warehouse for the ingredients, and a reorder list per supplier.' },
        shop: { title: 'Shop', text: 'A quick till with barcodes and fiscal receipts, and a reorder list per supplier when stock runs low.' },
        wholesale: { title: 'Wholesale', text: 'Several warehouses, a reorder list, a credit limit per customer, reminders for overdue invoices and comparison with last year.' },
        repair: { title: 'Appliance repair', text: 'Your customers’ machines, service orders in the workshop and on site, quotes and invoices.' },
        copiers: { title: 'Copier rental', text: 'Agreements and meter readings for every copier, and the invoices that are the same every month make themselves.' },
      } as Record<SetupKey, { title: string; text: string }>,
    },
    compareTitle: 'The packages side by side',
    compareText: 'Modules are parts of the program. Some come with the package, and you add the others when you need them, to any package.',
    compareBuild: 'The price of every module for Basic, with the calculator, is above under “Basic + the modules you choose”.',
    compareSwipe: 'Swipe the table left and right to see every package.',
    module: 'Feature',
    usersRow: 'Users',
    coreRow: { name: 'Documents and stock', who: 'Invoices, quotes, stock, payments, VAT and fiscal receipts' },
    extraUser: 'Extra user',
    extraUserShort: 'Extra user',
    included: 'Included',
    notIncluded: 'Not included',
    legendIncluded: 'included in the package',
    legendAddon: 'added on, per month',
    legendNot: 'not included',
    modulesTitle: 'The modules up close',
    modulesText: 'What each module does, with an example from real work.',
    example: 'Example:',
    inPacks: (names: string) => `In the ${names} packages`,
    and: ' and ',
    or: ' or ',
    badge: (price: string) => `Module: Basic + ${price} MKD a month`,
    addonAny: 'On Basic or any other package',
    mods: {
      core: { name: 'Core', who: 'What every business needs', lines: ['Partners and products', 'Invoices, quotes, delivery notes, goods receipts and the other documents', 'e-Invoice', 'Fiscal receipts on a fiscal printer, and the daily report', 'Stock: transfers, stock-takes, revaluations, requisitions', 'Payments, advances and debts', 'VAT books and VAT-04', 'Sales and profit', 'Import from another program'], example: 'a small trading company issues invoices, books goods in with a goods receipt and gets the VAT books at the end of the month.' },
      kasa: { name: 'Express', who: 'A touch till for a shop, café, bar or restaurant', lines: ['Sell by touch: tablet, computer or phone', 'Barcodes, tiles and search', 'Fiscal receipts on a fiscal printer', 'Shifts, X report and daily Z report', 'Tables, orders to the kitchen and the bar, a split bill', 'Waiters and their end-of-shift settlement', 'Every sale is a document in SaldoDesk', 'Sells without the internet, with SaldoDesk for Windows'], example: 'a café sees its tables on a tablet, the waiter sends the order to the bar, and at night the shift closes with a Z report.' },
      compare: { name: 'Compare', who: 'When you choose between a few', lines: ['Products, partners, documents or machines', '2 to 5 of them, side by side', 'With the differences between them'], example: 'a shop puts three printers side by side and sees the differences at once.' },
      analysis: { name: 'Analysis reports', who: 'When you want to see what is changing', lines: ['Two periods side by side', 'Comparison with the same period last year', 'New and lost customers', 'Slow-moving products'], example: 'a distributor compares this month with the same month last year and sees which customers stopped buying.' },
      recurring: { name: 'Recurring invoices', who: 'When you bill the same every month', lines: ['The invoice makes itself, on a schedule', 'Every month or another cycle', 'As a draft or issued straight away'], example: 'a bookkeeping office bills its monthly fee, and the invoices make themselves every month.' },
      custom_fields: { name: 'Own fields and form layout', who: 'When the forms should fit your business', lines: ['Your own fields on partners, products and service', 'Rename and hide fields', 'Your own layout of the fields'], example: 'a car parts shop adds a “Vehicle model” field to its products and hides the fields it does not use.' },
      purchasing: { name: 'Purchasing and bills', who: 'When you reorder regularly', lines: ['Reorder list per supplier', 'Minimum stock and reorder quantity', 'Main supplier of a product'], example: 'a mini-market gets a list of what to order from each supplier, based on minimum stock.' },
      finance: { name: 'Finance / Banking', short: 'Finance', who: 'When you keep debts under control', lines: ['Credit limit per customer', 'Limit towards a supplier', 'E-mail reminders for overdue invoices'], example: 'a drinks distributor stops an invoice above a customer’s credit limit and e-mails reminders for overdue invoices.' },
      waste: { name: 'Waste management', who: 'When you report packaging', lines: ['Packaging types and pallets', 'Packaging per product', 'Monthly packaging report (PAKOMAK)'], example: 'a juice maker gets the monthly packaging report for PAKOMAK.' },
      warehouse: { name: 'Warehouse management', who: 'When you have several warehouses', lines: ['Several warehouses', 'Minimum stock per warehouse', 'Serial numbers and batches with expiry dates', 'Transfer requests', 'Tags, a picture and compatible products'], example: 'a company with a shop and a warehouse in another town sees stock per warehouse and tracks batches with expiry dates.' },
      webpage: { name: 'Webpage sync', who: 'When you have an online store', lines: ['Link to a WooCommerce store', 'Name, code, price and stock', 'Categories and brands'], example: 'a sports shop keeps the same prices and stock in SaldoDesk and in its WooCommerce store.' },
      import_export: { name: 'Import / Export', who: 'When you buy or sell abroad', lines: ['Foreign-currency invoices', 'Imports at landed cost, with the extra costs', 'Export invoices in a foreign currency'], example: 'a tile importer books goods in at landed cost, with customs and transport, and sells abroad in euros.' },
      service: { name: 'Service', who: 'When you repair equipment', lines: ['Your customers’ machines', 'Service orders in the workshop and on site', 'Quotes and invoicing', 'Complaints'], example: 'a home appliance repair shop takes in machines, runs the jobs in the workshop and on site, and invoices the repair.' },
      rentals: { name: 'Rentals', who: 'When you rent out copiers and printers', lines: ['Rental agreements', 'Meter readings', 'Monthly invoicing'], example: 'a company renting out copiers records the meters every month and invoices the copies from them.' },
    } as Record<ModKey, ModText>,
    desktop: {
      title: 'SaldoDesk for Windows: the till sells without the internet',
      text: 'One installer for the till’s computer or the office, with two icons: SaldoDesk and SaldoDesk Express. When the internet goes down, the till keeps selling and printing fiscal receipts. Everything is sent by itself once the link is back.',
      lines: [
        'One installer, two icons: SaldoDesk and SaldoDesk Express',
        'Products, prices, VAT and stock are on the computer too',
        'Without the internet: sales and fiscal receipts on that computer’s printer',
        'Receipts go up by themselves. The server numbers them, so none is counted twice',
        'As many computers as you need, each linked with its own code',
        'A new version is offered by itself and checked before it installs',
      ],
      howTitle: 'Where to download it',
      how: [
        'Create an account or sign in.',
        'In SaldoDesk Express: Settings → Computers. In the office: Settings → Synchronization → Computers.',
        '“Download SaldoDesk for Windows”, install it, then link the computer with the code.',
      ],
      note: 'Windows 10 or 11 (64-bit). Without the internet a linked computer works for up to 5 working days: it sells and runs the whole shift (open, cash in and out, X and Z). Tables wait for the server. Tablets and phones work through the server, with the internet.',
      cta: 'Sign in to download',
    },
    factsTitle: 'How payment works',
    facts: [
      'No card needed for the trial.',
      'You pay by invoice, by bank transfer.',
      'Nothing is charged automatically.',
      'If you stop, your data stays available to read and export.',
    ],
  },
  contact: {
    title: 'Contact',
    text: 'Call or write to us. We’ll show you the program in 15 minutes.',
    person: 'Contact person',
    todoPerson: 'name and role',
    phone: 'Phone / Viber',
    email: 'E-mail',
    hours: 'Hours',
    todoPhone: 'phone number',
    todoEmail: 'e-mail address',
    todoHours: 'days and hours',
  },
  cta: { title: 'Try it on your own business.', note: 'Free · no card needed' },
  express: {
    eyebrow: 'SaldoDesk Express',
    title: 'A touch till, **quick and simple.**',
    text: 'Express is the SaldoDesk till. You sell by touch, print the fiscal receipt and close the shift with the daily report. For a kiosk, bakery, shop, café or bar.',
    cta: 'Try Express',
    priceLink: 'Express price and contents',
    note: 'Free · no card needed · tablet, computer or phone',
    alt: 'Quick sale in SaldoDesk Express: the receipt on the left, the products by category on the right',
    stepsTitle: 'How it works',
    guide: {
      title: 'SaldoDesk Express, step by step',
      text: 'The till, part by part. Every step has a short video from the till itself, in a made-up café.',
      link: 'Every step on video',
      about: 'What SaldoDesk Express is',
    },
    film: {
      label: 'A film about SaldoDesk Express',
      caption: 'A table order sent to the kitchen and the bar, payment with a fiscal receipt, the receipt in Documents and the day’s sales. The real till, in a made-up café.',
      langNote: 'The film is in Macedonian, with English subtitles.',
      track: 'English',
    },
    steps: [
      { title: 'Set it up', text: 'Choose a shop or hospitality. Express prepares the categories, and for hospitality a ready menu and tables too. You set your own products and prices.' },
      { title: 'Sell by touch', text: 'Tap a product, scan a barcode or search. Quantity, discount and a parked receipt are one tap away.' },
      { title: 'Take payment', text: 'Cash, card or both. The till works out the change and prints the fiscal receipt.' },
      { title: 'Close the shift', text: 'An X report during the day. At the end you count the cash and print the daily Z report.' },
    ],
    modesTitle: 'One Express, two ways of selling',
    modes: {
      shop: {
        title: 'Shop, bakery, kiosk',
        points: ['Barcode scanner and scale labels', 'Quick banknotes for the change', 'A parked receipt while the customer goes back for something', 'Discounts with the right, or with a manager\'s PIN'],
      },
      cafe: {
        title: 'Café, bar, restaurant',
        points: ['The room drawn as it is, with your tables', 'Orders to the kitchen and the bar, with notes', 'A split bill: by guest or by item', 'Moving, merging and handing over a table'],
      },
    },
    screensTitle: 'The screens, as they are',
    screensText: 'The pictures come from the till itself, in a made-up café.',
    screens: [
      { img: 'express-masi', title: 'Tables', text: 'You see the room as it is. A busy table is coloured, with its amount, minutes and waiter. Tap it and you are in the bill.' },
      { img: 'express-smetka', title: 'A table\'s bill', text: 'Add in rounds and send the order. Charge it all, by guest or chosen items, with a quick discount in one tap.' },
      { img: 'express-kujna', title: 'Kitchen and bar', text: 'Every order is a card. After 10 minutes it gets an amber edge, after 15 a red one, and a new order chimes. You choose the minutes.' },
    ],
    makeTitle: 'Make it your own',
    makeText: 'Everything is set in Settings (⚙), without calling us. You see every change to the look before you save it.',
    make: [
      { img: 'express-raspored', title: 'Room layout', text: 'Draw the room and the terrace. Square, long, round, oval or bar tables, with chairs, armchairs, stools or benches. Add the bar, doors, windows, plants and labels.' },
      { img: 'express-podesuvanja', title: 'The till\'s look', text: 'Button size, shape and colour, the product picture and larger text. Each device can have a light or dark theme and its own language.' },
    ],
    makePoints: ['A colour and a picture for every product', 'Quick discounts and quick banknotes', 'Macedonian, Albanian or English', 'A chime for a new order in the kitchen'],
    featuresTitle: 'What else is in Express',
    features: [
      { icon: 'receipt', title: 'Fiscal receipt', text: 'On a fiscal printer, with every VAT rate.' },
      { icon: 'users', title: 'Everyone with their own PIN', text: 'The person selling changes with a PIN. Only those allowed change prices and discounts.' },
      { icon: 'monitor', title: 'Sells without the internet', text: 'On a computer with SaldoDesk for Windows, the till keeps selling when the internet goes down.' },
      { icon: 'history', title: 'Shift and turnover', text: 'X report, daily Z report, turnover by day and the month in Excel.' },
      { icon: 'doc', title: 'Prices from Excel', text: 'Enter products and prices from a spreadsheet, and change many prices at once.' },
      { icon: 'shield', title: 'Training mode', text: 'A new employee practises on the real till, without printing and without a sale being recorded.' },
      { icon: 'lock', title: 'Locked device', text: 'Leaving the till needs a manager\'s PIN, so the device in the venue stays on the till.' },
      { icon: 'pin', title: 'A guide in the till', text: 'A searchable guide to every screen, opened from Settings.' },
    ],
    whoTitle: 'Who Express is for',
    who: ['Kiosk', 'Bakery and pastry shop', 'Small shop', 'Café and bar', 'Fast food', 'Restaurant'],
    star: 'Recommended',
  },
}

export const SITE: Record<Lang, typeof mk> = { mk, en }

/** What a search engine and a shared link show for each page (review 2026-11-30: every page had
 *  the same description, and titles like „Цени — SaldoDesk" named no product). The page's own
 *  heading stays as it is; `title` gets „ — SaldoDesk" added by the layout. */
export const SEO: Record<Lang, Record<'kako-raboti' | 'ceni' | 'pomosh' | 'kontakt' | 'express', { title: string; description: string }>> = {
  mk: {
    'kako-raboti': {
      title: 'Како работи програмата за фактури и залиха',
      description: 'Фактура, залиха, плаќања, ДДВ-04 и извештаи во SaldoDesk, и модулот Express, касата на допир: вистински екрани и кратко видео за секој чекор.',
    },
    ceni: {
      title: 'Цени на програмата за фактури и залиха',
      description: 'Основен за секоја фирма и модули по избор, како касата Express, Сервис или Магацинско. Или пакет за вашата дејност: Продавница, Работилница, Угостителство, Велепродажба или Про. Пробајте бесплатно, без картичка.',
    },
    express: {
      title: 'SaldoDesk Express: каса на допир за ресторан, продавница или кафич',
      description: 'Каса на допир за киоск, пекара, продавница, кафуле и бар: фискална сметка, маси и келнери, смена и дневен извештај. Продава и без интернет, на Windows.',
    },
    pomosh: {
      title: 'Упатства: фактура, сторно, ДДВ-04, залиха',
      description: 'Упатства за SaldoDesk чекор по чекор: фактура, сторно, аванс, залиха, плаќања, ДДВ-04 и подесувања.',
    },
    kontakt: {
      title: 'Контакт',
      description: 'Јавете се или пишете: ќе ви ја покажеме програмата SaldoDesk за 15 минути.',
    },
  },
  en: {
    'kako-raboti': {
      title: 'How the invoicing and stock software works',
      description: 'Invoices, stock, payments, VAT-04 and reports in SaldoDesk, and the Express module, the touch till: real screens and a short video for every step.',
    },
    ceni: {
      title: 'Pricing for the invoicing and stock software',
      description: 'Basic for every business plus the modules you choose, like the Express till, Service or Warehouse management. Or a package for your line of business: Shop, Workshop, Hospitality, Wholesale or Pro. Try it free, no card needed.',
    },
    express: {
      title: 'SaldoDesk Express: a touch till for restaurants, shops and cafés',
      description: 'A touch till for kiosks, bakeries, shops, cafés and bars: fiscal receipts, tables and waiters, shifts and the daily report. It sells without the internet on Windows.',
    },
    pomosh: {
      title: 'Guides: invoices, credit notes, VAT-04, stock',
      description: 'Step-by-step SaldoDesk guides: invoices, credit notes, advances, stock, payments, VAT-04 and settings.',
    },
    kontakt: {
      title: 'Contact',
      description: 'Call or write to us: we’ll show you SaldoDesk in 15 minutes.',
    },
  },
}
