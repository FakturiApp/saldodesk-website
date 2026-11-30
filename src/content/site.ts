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

interface ModText { name: string; who: string; lines: string[] }

const mk = {
  home: {
    title: 'Фактури, залиха и долгови **на едно место.**',
    text: 'Програма за македонски фирми. Работи во прелистувач, без инсталација.',
    cta2: 'Погледнете како работи',
    note: '30 дена бесплатно · без картичка',
    alt: 'Почетниот екран на SaldoDesk',
    whatTitle: 'Што можете да правите',
    allFeatures: 'Сè што може програмата',
    tourTitle: 'Прошетајте низ програмата',
    tourText: 'Секој дел од програмата, со вистински екрани и чекори за секоја работа.',
    tourCta: 'Како работи',
    priceTitle: 'Од 500 ден. месечно',
    priceText: 'Три плана, 30 дена бесплатно со сите модули. Плаќате по фактура.',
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
    alt: 'The SaldoDesk home screen',
    whatTitle: 'What you can do',
    allFeatures: 'Everything the program does',
    tourTitle: 'Walk through the program',
    tourText: 'Every part of the program, with real screens and the steps for each job.',
    tourCta: 'How it works',
    priceTitle: 'From 500 MKD a month',
    priceText: 'Three plans, 30 days free with every module. You pay by invoice.',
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
