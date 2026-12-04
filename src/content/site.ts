// The site's own words, in Macedonian and English (owner 2026-11-26: short, plain,
// natural language; a tab per page). The tasks live in src/content/tasks/, the areas in areas.ts.
// Every claim must be true of the app today (brief 01 §9). `**…**` = highlighted words.
// PRICES AND WHAT EACH PACKAGE HOLDS ARE EXAMPLES until the owner sets them; the pages say so in a <Todo>.

import type { Lang } from '../i18n/ui'

/** The packages. Example prices (owner 2026-11-16); yearly = 10 months. */
export type PackKey = 'osnoven' | 'standard' | 'pro'
export const YEAR_MONTHS = 10
export const PACKS: { key: PackKey; monthly: number; users: number; star?: boolean }[] = [
  { key: 'osnoven', monthly: 500, users: 2 },
  { key: 'standard', monthly: 1000, users: 5, star: true },
  { key: 'pro', monthly: 1800, users: 10 },
]
export const EXTRA_USER = 150

/** The till (owner 04.12): SaldoDesk Express, the touch till — its own app, for a shop or a
 *  café — and SaldoDesk Complete, Стандард with the till. In the app: backend/editions.py
 *  (`kasa_shop` / `kasa_cafe`, and `complete` = Стандард's modules + the whole till).
 *  Every line the cards say must stay true of the app. Example prices, like PACKS. */
export type TillKey = 'kasa' | 'complete'
export const TILL: { key: TillKey; monthly: number; icon: 'receipt' | 'store' }[] = [
  { key: 'kasa', monthly: 500, icon: 'receipt' },
  { key: 'complete', monthly: 1200, icon: 'store' },
]
/** What Complete costs against Стандард and Express bought apart. */
export function completeSaving(): { apart: number; saved: number } {
  const standard = PACKS.find((p) => p.key === 'standard')!.monthly
  const kasa = TILL.find((x) => x.key === 'kasa')!.monthly
  const complete = TILL.find((x) => x.key === 'complete')!.monthly
  return { apart: standard + kasa, saved: standard + kasa - complete }
}

/** The app's modules (backend/module_catalog.py; Brother is not sold on the site).
 *  `in` = the packages that include it; with any other package it can be added for
 *  `addon` a month. TO MOVE A MODULE BETWEEN PACKAGES, EDIT ITS `in` LIST: the package
 *  cards, the table and the module cards on Цени all follow. Example prices. */
export type ModKey = 'core' | 'warehouse' | 'purchasing' | 'finance' | 'import_export' | 'waste'
  | 'webpage' | 'service' | 'rentals' | 'fiscal'
export type ModIcon = 'doc' | 'warehouse' | 'cart' | 'money' | 'globe' | 'leaf' | 'store' | 'wrench' | 'printer' | 'receipt'
export const MODULES: { key: ModKey; icon: ModIcon; in: PackKey[]; addon?: number }[] = [
  { key: 'core', icon: 'doc', in: ['osnoven', 'standard', 'pro'] },
  { key: 'warehouse', icon: 'warehouse', in: ['standard', 'pro'], addon: 400 },
  { key: 'purchasing', icon: 'cart', in: ['standard', 'pro'], addon: 300 },
  { key: 'finance', icon: 'money', in: ['pro'], addon: 300 },
  { key: 'import_export', icon: 'globe', in: ['pro'], addon: 500 },
  { key: 'waste', icon: 'leaf', in: ['pro'], addon: 300 },
  { key: 'fiscal', icon: 'receipt', in: [], addon: 300 },
  { key: 'webpage', icon: 'store', in: [], addon: 400 },
  { key: 'service', icon: 'wrench', in: [], addon: 600 },
  { key: 'rentals', icon: 'printer', in: [], addon: 900 },
]

/** Package names joined the way people say them: „А", „А и Б", „А, Б и В". */
export function joinPackNames(keys: PackKey[], lang: Lang): string {
  const P = SITE[lang].prices
  const names = keys.map((k) => P.packs[k].name)
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')}${P.and}${names[names.length - 1]}`
}

/** Where a module stands, in the words Цени uses — the ONE badge „Како работи" and the wiki
 *  wear too (review 2026-11-30: three lists said three different things about Набавки and
 *  recurring invoices). null when the module is in every package: nothing to say.
 *  To move a module, edit its `in` list above; every page follows. */
export function moduleBadge(key: ModKey, lang: Lang): string | null {
  const m = MODULES.find((x) => x.key === key)
  if (!m) return null
  const P = SITE[lang].prices
  if (m.in.length === PACKS.length) return null
  return m.in.length ? P.inPacks(joinPackNames(m.in, lang)) : P.addonAll
}

/** The offer the site promises on every page: the trial, no card, paying by invoice, the data
 *  after the trial. The app must keep each promise before the site is public (review
 *  2026-11-30: the app gives the core with no end date and a separate 30-day trial per add-on,
 *  started by hand). Until the owner has checked them, every page carries a marker and
 *  `npm run check:launch` refuses the build, listing them. Set it to true only when each
 *  claim below is true in the app. */
export const OFFER_CONFIRMED = false
export const OFFER_CLAIMS = [
  '30 дена бесплатно, со сите модули (секоја нова фирма, без да вклучува рачно)',
  'Без картичка за пробата',
  'Плаќање по фактура, со банкарски трансфер; ништо не се наплаќа автоматски',
  'По пробата без плаќање: податоците остануваат за читање и извоз',
]

interface ModText { name: string; who: string; lines: string[] }

const mk = {
  home: {
    title: 'Фактури, залиха и долгови **на едно место.**',
    text: 'Програма за македонски фирми. Работи во прелистувач, без инсталација.',
    cta2: 'Погледнете како работи',
    note: '30 дена бесплатно · без картичка',
    alt: 'Нова фактура во SaldoDesk: под ставката се залихата, набавната цена и последната платена цена.',
    whatTitle: 'Што можете да правите',
    allFeatures: 'Сè што може програмата',
    tourTitle: 'Прошетајте низ програмата',
    tourText: 'Секој дел од програмата, со вистински екрани и чекори за секоја работа.',
    tourCta: 'Како работи',
    priceTitle: (from: string) => `Од ${from} ден. месечно`,
    priceText: 'Три пакети, 30 дена бесплатно со сите модули. Плаќате по фактура.',
    priceCta: 'Погледнете ги цените',
  },
  kako: {
    title: 'Како работи',
    text: 'Програмата, дел по дел, онака како е подредена во менито. Сликите се од програмата, на измислена фирма.',
    explore: 'Разгледајте го екранот',
    exploreHint: 'Кликнете на број.',
    tasks: 'Што правите тука',
    steps: 'Чекори',
    more: 'Цело упатство',
    top: 'Назад на врвот',
    next: 'Следен чекор',
    replay: 'Пушти повторно',
  },
  prices: {
    title: 'Цени',
    text: '30 дена бесплатно, со сите модули. Потоа плаќате по фактура.',
    todo: 'цените и составот на пакетите се примерни',
    month: 'Месечно',
    year: 'Годишно',
    yearBadge: '2 месеци бесплатно',
    perMonth: 'месечно',
    perYear: 'годишно',
    yearAsMonth: (v: string) => `= ${v} ден. месечно`,
    perMonthShort: '/мес.',
    users: (n: number) => `${n} корисници`,
    star: 'Препорачано',
    packs: {
      osnoven: { name: 'Основен', who: 'За мала фирма' },
      standard: { name: 'Стандард', who: 'За трговија' },
      pro: { name: 'Про', who: 'За увоз и поголем промет' },
    } as Record<PackKey, { name: string; who: string }>,
    includes: 'Вклучени модули',
    canAdd: (n: number) => `+ уште ${n} модули по избор`,
    compareTitle: 'Што има во секој пакет',
    compareText: 'Модулите се делови од програмата. Некои се во пакетот, другите ги додавате кога ќе ви затребаат.',
    module: 'Модул',
    usersRow: 'Корисници',
    extraUser: 'Дополнителен корисник',
    extraUserShort: 'Доп. корисник',
    included: 'Вклучено',
    legendIncluded: 'вклучено во пакетот',
    legendAddon: 'се додава, месечно',
    modulesTitle: 'Модулите одблиску',
    inEvery: 'Во секој пакет',
    inPacks: (names: string) => `Во ${names}`,
    and: ' и ',
    addonAll: 'Додаток за секој пакет',
    addonOthers: (names: string) => `Додаток за ${names}`,
    mods: {
      core: { name: 'Основен пакет', who: 'Сè што ѝ треба на секоја фирма', lines: ['Партнери и производи', 'Фактура, понуда, испратница, приемница и другите документи', 'Залиха: пренос, попис, нивелација, требување', 'Плаќања, аванси и долгови', 'ДДВ книги и ДДВ-04', 'Промет и добивка', 'Фактури што се повторуваат', 'Свои полиња во формите', 'Премин од друга програма'] },
      warehouse: { name: 'Магацинско работење', who: 'Кога имате повеќе магацини', lines: ['Повеќе магацини', 'Минимална залиха по магацин', 'Сериски броеви и серии со рок на траење', 'Барања за пренос', 'Ознаки, слика и компатибилни производи'] },
      purchasing: { name: 'Набавки', who: 'Кога нарачувате редовно', lines: ['Листа за нарачка по добавувач', 'Минимална залиха и количина за нарачка', 'Основен добавувач на производот'] },
      finance: { name: 'Финансии / Банкарство', who: 'Кога ги следите долговите', lines: ['Кредитен лимит по купувач', 'Лимит кон добавувач', 'Потсетници за доспеани фактури по е-пошта'] },
      import_export: { name: 'Увоз / Извоз', who: 'Кога купувате или продавате во странство', lines: ['Девизна фактура', 'Увоз по набавна цена, со зависните трошоци', 'Извозна фактура во странска валута'] },
      waste: { name: 'Управување со отпад', who: 'Кога пријавувате амбалажа', lines: ['Видови пакување и палети', 'Пакување по производ', 'Месечен извештај за амбалажа (ПАКОМАК)'] },
      fiscal: { name: 'Фискални уреди', who: 'Кога издавате фискални сметки', lines: ['Фискална сметка на фискален печатач', 'Сторна сметка', 'Дневен извештај'] },
      webpage: { name: 'Веб-страница', who: 'Кога имате веб-продавница', lines: ['Врска со продавница на WooCommerce', 'Име, шифра, цена и залиха', 'Категории и брендови'] },
      service: { name: 'Сервис', who: 'Кога поправате апарати', lines: ['Машините на купувачите', 'Сервисни налози во работилница и на терен', 'Понуди и фактурирање', 'Приговори'] },
      rentals: { name: 'Изнајмување', who: 'Кога изнајмувате копири и печатачи', lines: ['Договори за изнајмување', 'Читања на броилата', 'Месечно фактурирање'] },
    } as Record<ModKey, ModText>,
    till: {
      title: 'За продавница, кафуле и ресторан',
      text: 'SaldoDesk Express е каса на допир — своја програма. Ја користите сама, или заедно со канцеларијата во SaldoDesk Complete.',
      kasa: {
        name: 'SaldoDesk Express',
        who: 'Каса на допир за продавница или угостителство',
        cta: 'Отворете Express',
        lines: [
          'Продажба на допир: таблет, компјутер или телефон',
          'Фискална сметка на фискален печатач',
          'Маси, келнери и нарачки за кујна (угостителство)',
          'Смена, пресек X и дневен извештај Z',
          'Производи и цени, и увоз од Excel',
          'Секој продава со свој ПИН; цените ги менува само администраторот',
        ],
      },
      complete: {
        name: 'SaldoDesk Complete',
        who: 'Канцеларијата (Стандард) и Express заедно',
        cta: 'Пробајте бесплатно',
        lines: [
          'Сè од пакетот Стандард',
          'Целиот Express, за продавница и угостителство',
          'Секоја продажба на касата е документ во канцеларијата',
          'Секоја нова залиха влегува со документ — нивелација',
          'Една залиха: касата и канцеларијата ја гледаат истата',
        ],
      },
      saving: (apart: string, saved: string) => `Одделно ${apart} ден. — заштедувате ${saved} ден. месечно`,
      upgrade: 'Почнавте само со Express? Кога ќе ви треба канцеларијата, преминувате на Complete — касата, производите и продажбите остануваат.',
    },
    /** SaldoDesk for Windows (owner 04.12): ONE installer, two icons, offline selling.
     *  The installer is handed out by the app to a signed-in administrator (it links the
     *  PC to the company's server) — the site says where, never a public file. Every line
     *  must stay true of the app: Express → Управување → Компјутери, Подесувања →
     *  Синхронизација → Компјутери, `OFFLINE_LIMIT_WORKING_DAYS` = 5. */
    desktop: {
      title: 'SaldoDesk за Windows — касата продава и без интернет',
      text: 'Една инсталација за компјутерот на касата или во канцеларијата, со две икони: SaldoDesk и SaldoDesk Express. Кога интернетот ќе падне, касата продолжува да продава и да печати фискални сметки, а сè се праќа само штом се врати врската.',
      lines: [
        'Една инсталација, две икони: SaldoDesk и SaldoDesk Express',
        'Производите, цените, ДДВ и залихата се и на компјутерот',
        'Без интернет: продажба и фискална сметка на печатачот на тој компјутер',
        'Сметките се праќаат сами; бројот го дава серверот, ниедна не се брои двапати',
        'Колку компјутери ви требаат — секој се поврзува со свој код',
        'Нова верзија се нуди сама и се проверува пред да се инсталира',
      ],
      howTitle: 'Каде се презема',
      how: [
        'Отворете сметка или најавете се.',
        'Во SaldoDesk Express: Управување → Компјутери. Во канцеларијата: Подесувања → Синхронизација → Компјутери.',
        '„Преземи SaldoDesk за Windows“, инсталирајте, па поврзете го компјутерот со кодот.',
      ],
      note: 'Windows 10 или 11 (64-битен). Без интернет компјутерот работи до 5 работни дена; масите, смената и извештаите X/Z чекаат на врската. Таблет и телефон работат преку прелистувач, со интернет.',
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
  cta: { title: 'Пробајте го на вашата фирма.', note: '30 дена бесплатно · без картичка' },
}

const en: typeof mk = {
  home: {
    title: 'Invoices, stock and debts **in one place.**',
    text: 'Business software for companies in North Macedonia. Runs in your browser, nothing to install.',
    cta2: 'See how it works',
    note: '30 days free · no card needed',
    alt: 'A new invoice in SaldoDesk: under the line, the stock, the cost price and the last price paid.',
    whatTitle: 'What you can do',
    allFeatures: 'Everything the program does',
    tourTitle: 'Walk through the program',
    tourText: 'Every part of the program, with real screens and the steps for each job.',
    tourCta: 'How it works',
    priceTitle: (from: string) => `From ${from} MKD a month`,
    priceText: 'Three packages, 30 days free with every module. You pay by invoice.',
    priceCta: 'See pricing',
  },
  kako: {
    title: 'How it works',
    text: 'The program, part by part, in the order of its menu. The pictures are from the program, with a made-up company.',
    explore: 'Explore the screen',
    exploreHint: 'Click a number.',
    tasks: 'What you do here',
    steps: 'Steps',
    more: 'Full guide',
    top: 'Back to top',
    next: 'Next step',
    replay: 'Play again',
  },
  prices: {
    title: 'Pricing',
    text: '30 days free, with every module. After that, you pay by invoice.',
    todo: 'example prices and package contents',
    month: 'Monthly',
    year: 'Yearly',
    yearBadge: '2 months free',
    perMonth: 'per month',
    perYear: 'per year',
    yearAsMonth: (v: string) => `= ${v} MKD a month`,
    perMonthShort: '/mo',
    users: (n: number) => `${n} users`,
    star: 'Recommended',
    packs: {
      osnoven: { name: 'Basic', who: 'For a small business' },
      standard: { name: 'Standard', who: 'For trading companies' },
      pro: { name: 'Pro', who: 'For importers and larger sales' },
    } as Record<PackKey, { name: string; who: string }>,
    includes: 'Modules included',
    canAdd: (n: number) => `+ ${n} more modules to choose from`,
    compareTitle: 'What each package includes',
    compareText: 'Modules are parts of the program. Some come with the package; you add the others when you need them.',
    module: 'Module',
    usersRow: 'Users',
    extraUser: 'Extra user',
    extraUserShort: 'Extra user',
    included: 'Included',
    legendIncluded: 'included in the package',
    legendAddon: 'added on, per month',
    modulesTitle: 'The modules up close',
    inEvery: 'In every package',
    inPacks: (names: string) => `In ${names}`,
    and: ' and ',
    addonAll: 'Add-on for any package',
    addonOthers: (names: string) => `Add-on for ${names}`,
    mods: {
      core: { name: 'Core', who: 'What every business needs', lines: ['Partners and products', 'Invoices, quotes, delivery notes, goods receipts and the other documents', 'Stock: transfers, stock-takes, revaluations, requisitions', 'Payments, advances and debts', 'VAT books and VAT-04', 'Sales and profit', 'Recurring invoices', 'Your own fields on forms', 'Import from another program'] },
      warehouse: { name: 'Warehouse management', who: 'When you have several warehouses', lines: ['Several warehouses', 'Minimum stock per warehouse', 'Serial numbers and batches with expiry dates', 'Transfer requests', 'Tags, a picture and compatible products'] },
      purchasing: { name: 'Purchasing and bills', who: 'When you reorder regularly', lines: ['Reorder list per supplier', 'Minimum stock and reorder quantity', 'Main supplier of a product'] },
      finance: { name: 'Finance / Banking', who: 'When you keep debts under control', lines: ['Credit limit per customer', 'Limit towards a supplier', 'E-mail reminders for overdue invoices'] },
      import_export: { name: 'Import / Export', who: 'When you buy or sell abroad', lines: ['Foreign-currency invoices', 'Imports at landed cost, with the extra costs', 'Export invoices in a foreign currency'] },
      waste: { name: 'Waste management', who: 'When you report packaging', lines: ['Packaging types and pallets', 'Packaging per product', 'Monthly packaging report (PAKOMAK)'] },
      fiscal: { name: 'Fiscal devices', who: 'When you issue fiscal receipts', lines: ['Fiscal receipts on a fiscal printer', 'Refund receipts', 'Daily report'] },
      webpage: { name: 'Webpage sync', who: 'When you have an online store', lines: ['Link to a WooCommerce store', 'Name, code, price and stock', 'Categories and brands'] },
      service: { name: 'Service', who: 'When you repair equipment', lines: ['Your customers’ machines', 'Service orders in the workshop and on site', 'Quotes and invoicing', 'Complaints'] },
      rentals: { name: 'Rentals', who: 'When you rent out copiers and printers', lines: ['Rental agreements', 'Meter readings', 'Monthly invoicing'] },
    } as Record<ModKey, ModText>,
    till: {
      title: 'For shops, cafés and restaurants',
      text: 'SaldoDesk Express is a touch till — an app of its own. Use it on its own, or together with the office in SaldoDesk Complete.',
      kasa: {
        name: 'SaldoDesk Express',
        who: 'A touch till for a shop or a café',
        cta: 'Open Express',
        lines: [
          'Sell by touch: tablet, computer or phone',
          'Fiscal receipts on a fiscal printer',
          'Tables, waiters and kitchen orders (hospitality)',
          'Shifts, X report and daily Z report',
          'Products and prices, with import from Excel',
          'Everyone sells with their own PIN; only the admin changes prices',
        ],
      },
      complete: {
        name: 'SaldoDesk Complete',
        who: 'The office (Standard) and Express together',
        cta: 'Try it free',
        lines: [
          'Everything in the Standard package',
          'All of Express, for shops and hospitality',
          'Every sale at the till is a document in the office',
          'Every new stock quantity comes in with a document — a stock adjustment',
          'One stock: the till and the office see the same',
        ],
      },
      saving: (apart: string, saved: string) => `${apart} MKD apart — you save ${saved} MKD a month`,
      upgrade: 'Started with Express alone? When you need the office, move to Complete — the till, the products and the sales stay.',
    },
    desktop: {
      title: 'SaldoDesk for Windows — the till sells without the internet',
      text: 'One installer for the till’s computer or the office, with two icons: SaldoDesk and SaldoDesk Express. When the internet goes down the till keeps selling and printing fiscal receipts, and everything is sent by itself once the link is back.',
      lines: [
        'One installer, two icons: SaldoDesk and SaldoDesk Express',
        'Products, prices, VAT and stock are on the computer too',
        'Without the internet: sales and fiscal receipts on that computer’s printer',
        'Receipts go up by themselves; the server numbers them, none is counted twice',
        'As many computers as you need — each links with its own code',
        'A new version is offered by itself and checked before it installs',
      ],
      howTitle: 'Where to download it',
      how: [
        'Create an account or sign in.',
        'In SaldoDesk Express: Manage → Computers. In the office: Settings → Synchronization → Computers.',
        '“Download SaldoDesk for Windows”, install it, then link the computer with the code.',
      ],
      note: 'Windows 10 or 11 (64-bit). Without the internet a computer works for up to 5 working days; tables, the shift and X/Z reports wait for the link. Tablets and phones work in the browser, online.',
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
  cta: { title: 'Try it on your own business.', note: '30 days free · no card needed' },
}

export const SITE: Record<Lang, typeof mk> = { mk, en }

/** What a search engine and a shared link show for each page (review 2026-11-30: every page had
 *  the same description, and titles like „Цени — SaldoDesk" named no product). The page's own
 *  heading stays as it is; `title` gets „ — SaldoDesk" added by the layout. */
export const SEO: Record<Lang, Record<'kako-raboti' | 'ceni' | 'pomosh' | 'kontakt', { title: string; description: string }>> = {
  mk: {
    'kako-raboti': {
      title: 'Како работи програмата за фактури и залиха',
      description: 'Фактура, залиха, плаќања, ДДВ-04 и извештаи во SaldoDesk: вистински екрани и кратко видео за секој чекор.',
    },
    ceni: {
      title: 'Цени на програмата за фактури и залиха',
      description: 'Три пакети и модули по избор, SaldoDesk Express — каса на допир за продавница и кафуле, и Complete. 30 дена бесплатно, без картичка; потоа плаќате по фактура.',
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
      description: 'Invoices, stock, payments, VAT-04 and reports in SaldoDesk: real screens and a short video for every step.',
    },
    ceni: {
      title: 'Pricing for the invoicing and stock software',
      description: 'Three packages and modules to choose from, SaldoDesk Express — a touch till for shops and cafés, and Complete. 30 days free, no card; after that you pay by invoice.',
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
