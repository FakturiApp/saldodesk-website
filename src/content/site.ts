// The site's own words, in Macedonian and English (owner 2026-11-26: short, plain,
// natural language; a tab per page). The tasks live in src/content/tasks/, the areas in areas.ts.
// Every claim must be true of the app today (brief 01 §9). `**…**` = highlighted words.
// PRICES AND WHAT EACH PACKAGE HOLDS ARE EXAMPLES until the owner sets them; the pages say so in a <Todo>.

import type { Lang } from '../i18n/ui'

/** The packages, as the app has them (backend/editions.py PLAN_MODULES). The owner's ladder
 *  (07.12): SaldoDesk Express (the touch till alone, `kasa_shop` / `kasa_cafe`) → SaldoDesk
 *  Complete (Стандард + the whole Express) → SaldoDesk Pro (everything, the whole Express too),
 *  Pro the recommended one. Основен and Стандард are the office alone, without a till.
 *  Example prices (owner 2026-11-16, 04.12); yearly = 10 months. The users are examples as
 *  well: the app keeps them per plan version (services/plans.py), not per package. */
export type PackKey = 'express' | 'complete' | 'pro' | 'osnoven' | 'standard'
export type PackIcon = 'pin' | 'store' | 'globe' | 'doc' | 'warehouse'
export const YEAR_MONTHS = 10
export const PACKS: { key: PackKey; monthly: number; users: number; icon: PackIcon; ladder?: true; star?: true }[] = [
  { key: 'express', monthly: 500, users: 2, icon: 'pin', ladder: true },
  { key: 'complete', monthly: 1200, users: 5, icon: 'store', ladder: true },
  { key: 'pro', monthly: 1800, users: 10, icon: 'globe', ladder: true, star: true },
  { key: 'osnoven', monthly: 500, users: 2, icon: 'doc' },
  { key: 'standard', monthly: 1000, users: 5, icon: 'warehouse' },
]
export const EXTRA_USER = 150
/** The main choice: Express, Complete, Pro. */
export const LADDER = PACKS.filter((p) => p.ladder)
/** The office alone, without a till: Основен, Стандард. */
export const OFFICE_ONLY = PACKS.filter((p) => !p.ladder)
/** The packages with the office (its documents): every one but Express, which is the till
 *  alone (editions.py: a Каса plan may not call the office). Add-ons are for these only. */
export const WITH_OFFICE: PackKey[] = PACKS.filter((p) => p.key !== 'express').map((p) => p.key)
export const pack = (key: PackKey) => PACKS.find((p) => p.key === key)!

/** What Complete costs against Стандард and Express bought apart. */
export function completeSaving(): { apart: number; saved: number } {
  const apart = pack('standard').monthly + pack('express').monthly
  return { apart, saved: apart - pack('complete').monthly }
}

/** What Pro holds that Complete does not, and what Complete would cost with the same:
 *  its add-ons and the extra users. The honest reason Pro is the recommended one. */
export function proValue(): { extra: ModKey[]; moreUsers: number; apart: number; saved: number } {
  const complete = pack('complete')
  const pro = pack('pro')
  const extra = MODULES.filter((m) => m.in.includes('pro') && !m.in.includes('complete'))
  const moreUsers = Math.max(0, pro.users - complete.users)
  const apart = complete.monthly + extra.reduce((s, m) => s + (m.addon ?? 0), 0) + moreUsers * EXTRA_USER
  return { extra: extra.map((m) => m.key), moreUsers, apart, saved: apart - pro.monthly }
}

/** The app's modules (backend/module_catalog.py; Brother is not sold on the site).
 *  `in` = the packages that include it, as editions.py PLAN_MODULES grants it; with any other
 *  package that has the office it can be added for `addon` a month. TO MOVE A MODULE BETWEEN
 *  PACKAGES, EDIT ITS `in` LIST (and the app's PLAN_MODULES): the cards, the table and the
 *  module cards on Цени all follow. Example prices. */
export type ModKey = 'core' | 'warehouse' | 'purchasing' | 'finance' | 'import_export' | 'waste'
  | 'webpage' | 'service' | 'rentals' | 'fiscal'
export type ModIcon = 'doc' | 'warehouse' | 'cart' | 'money' | 'globe' | 'leaf' | 'store' | 'wrench' | 'printer' | 'receipt'
export const MODULES: { key: ModKey; icon: ModIcon; in: PackKey[]; addon?: number }[] = [
  { key: 'core', icon: 'doc', in: ['osnoven', 'standard', 'complete', 'pro'] },
  { key: 'fiscal', icon: 'receipt', in: ['express', 'osnoven', 'standard', 'complete', 'pro'] },
  { key: 'warehouse', icon: 'warehouse', in: ['standard', 'complete', 'pro'], addon: 400 },
  { key: 'purchasing', icon: 'cart', in: ['standard', 'complete', 'pro'], addon: 300 },
  { key: 'finance', icon: 'money', in: ['standard', 'complete', 'pro'], addon: 300 },
  { key: 'import_export', icon: 'globe', in: ['pro'], addon: 500 },
  { key: 'waste', icon: 'leaf', in: ['pro'], addon: 300 },
  { key: 'webpage', icon: 'store', in: ['pro'], addon: 400 },
  { key: 'service', icon: 'wrench', in: ['pro'], addon: 600 },
  { key: 'rentals', icon: 'printer', in: ['pro'], addon: 900 },
]

/** The till's own parts, which the app sells only inside a package (module_catalog.py:
 *  `kasa`, `kasa_tables` are customer-hidden; SaldoDesk for Windows comes with the till). */
export type TillFeat = 'kasa' | 'tables' | 'offline'
export const TILL_FEATS: { key: TillFeat; icon: 'pin' | 'cup' | 'monitor'; in: PackKey[] }[] = [
  { key: 'kasa', icon: 'pin', in: ['express', 'complete', 'pro'] },
  { key: 'tables', icon: 'cup', in: ['express', 'complete', 'pro'] },
  { key: 'offline', icon: 'monitor', in: ['express', 'complete', 'pro'] },
]

/** The order names are said in: from the smallest to the largest. */
const SAY_ORDER: PackKey[] = ['express', 'osnoven', 'standard', 'complete', 'pro']

/** Package names joined the way people say them: „А", „А и Б", „А, Б и В". */
export function joinPackNames(keys: PackKey[], lang: Lang): string {
  const P = SITE[lang].prices
  const names = [...keys].sort((a, b) => SAY_ORDER.indexOf(a) - SAY_ORDER.indexOf(b)).map((k) => P.packs[k].name)
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')}${P.and}${names[names.length - 1]}`
}

/** Where a module stands, in the words Цени uses — the ONE badge „Како работи" and the wiki
 *  wear too (review 2026-11-30: three lists said three different things about Набавки and
 *  recurring invoices). null when every package with the office has it: nothing to say.
 *  To move a module, edit its `in` list above; every page follows. */
export function moduleBadge(key: ModKey, lang: Lang): string | null {
  const m = MODULES.find((x) => x.key === key)
  if (!m) return null
  const P = SITE[lang].prices
  if (WITH_OFFICE.every((k) => m.in.includes(k))) return null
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
  'Бесплатна проба, со сите модули (секоја нова фирма, без да вклучува рачно)',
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
    note: 'Бесплатно · без картичка',
    alt: 'Нова фактура во SaldoDesk: под ставката се залихата, набавната цена и последната платена цена.',
    whatTitle: 'Што можете да правите',
    allFeatures: 'Сè што може програмата',
    tourTitle: 'Прошетајте низ програмата',
    tourText: 'Секој дел од програмата, со вистински екрани и чекори за секоја работа.',
    tourCta: 'Како работи',
    priceTitle: (from: string) => `Од ${from} ден. месечно`,
    priceText: 'Express, Complete и Про, и два пакети само за канцеларија. Пробајте бесплатно. Плаќате по фактура.',
    priceCta: 'Погледнете ги цените',
    /** The three products, right under the hero (owner 07.12). */
    products: {
      title: 'Кој SaldoDesk ви треба?',
      text: 'Касата, канцеларијата или сè заедно. Секој пакет го пробувате бесплатно.',
      eyebrow: 'SaldoDesk',
      perMonth: 'ден. месечно',
      whoLabel: 'За кого',
      whyLabel: 'Зошто',
      priceLink: 'Цена и состав',
      expressLink: 'Повеќе за Express',
      cards: {
        express: {
          who: 'Киоск, пекара, мала продавница, кафуле или бар.',
          what: 'Брза каса на допир со фискална сметка, едноставна за секој продавач. Во угостителство: маси, келнери и нарачки за кујна.',
          why: 'Продавате преку пулт или шанк и не ви треба канцеларија.',
        },
        complete: {
          who: 'Трговска фирма со продавница, кафуле или ресторан.',
          what: 'Канцеларијата и касата заедно: фактури, залиха, магацини, набавки и финансии, а касата продава од истата залиха.',
          why: 'Продавате и на каса и на фирми, и сакате сè на едно место.',
        },
        pro: {
          who: 'Увозник, извозник или поголема фирма.',
          what: 'Сè што има SaldoDesk: канцеларијата и целиот Express, со увоз и извоз, амбалажа, веб-продавница и најмногу корисници.',
          why: 'Најмногу можности за најдобра вкупна цена. Она што на Complete би го доплаќале, тука е веќе вклучено.',
        },
      } as Record<'express' | 'complete' | 'pro', { who: string; what: string; why: string }>,
    },
  },
  kako: {
    title: 'Како работи',
    text: 'Изберете ја програмата, па одете дел по дел, онака како е подредена во менито. Сликите и видеата се од програмата, на измислена фирма.',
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
    pick: 'Изберете програма',
    officeIndex: 'Деловите на SaldoDesk',
    tillIndex: 'Деловите на SaldoDesk Express',
    railLabel: 'Брзо до дел',
    office: { name: 'SaldoDesk', sub: 'Фактури, залиха, плаќања и извештаи' },
    till: { name: 'SaldoDesk Express', sub: 'Каса на допир за ресторан, продавница или кафич' },
  },
  prices: {
    title: 'Цени',
    text: 'Пробајте бесплатно. Потоа плаќате по фактура.',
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
    eyebrow: 'SaldoDesk',
    packs: {
      express: { name: 'Express', who: 'Каса на допир за ресторан, продавница или кафич' },
      complete: { name: 'Complete', who: 'Канцеларијата и касата заедно' },
      pro: { name: 'Про', who: 'Сè во еден пакет, за поголема фирма' },
      osnoven: { name: 'Основен', who: 'За мала фирма' },
      standard: { name: 'Стандард', who: 'За трговија' },
    } as Record<PackKey, { name: string; who: string }>,
    /** The ladder: Express, Complete, Pro (owner 07.12). */
    ladder: {
      title: 'Изберете го вашиот SaldoDesk',
      text: 'Express е касата. Complete е канцеларијата со касата. Про е сè што има SaldoDesk, во еден пакет.',
      express: {
        cta: 'Отворете Express',
        lines: [
          'Продажба на допир: таблет, компјутер или телефон',
          'Фискална сметка на фискален печатач',
          'Маси, келнери и нарачки за кујна, за угостителство',
          'Смена, пресек X и дневен извештај Z',
          'Производи и цени, и увоз од Excel',
          'Секој продава со свој ПИН, а цените ги менува само сопственикот',
        ],
        note: 'Само каса. Фактурите до фирми, залихата по документи и ДДВ книгите се во Complete и Про.',
      },
      complete: {
        lines: [
          'Сè од Стандард: документи, залиха, магацини, набавки и финансии',
          'Целиот Express, за продавница и угостителство',
          'Секоја продажба на касата е документ во канцеларијата',
          'Новата залиха влегува со документ (нивелација)',
          'Една залиха: касата и канцеларијата ја гледаат истата',
        ],
      },
      pro: {
        lead: 'Сè од Complete, со целиот Express. Плус:',
        moreUsers: (pro: number, complete: number) => `${pro} корисници наместо ${complete}`,
      },
      saving: (apart: string, saved: string) => `Стандард и Express одделно: ${apart} ден. Заштедувате ${saved} ден. месечно.`,
      proValue: (apart: string, saved: string) => `Complete со истите модули и корисници чини ${apart} ден. Со Про заштедувате ${saved} ден. месечно.`,
      upgrade: 'Почнавте само со Express? Кога ќе ви треба канцеларијата, преминувате на Complete или Про. Касата, производите и продажбите остануваат.',
    },
    /** The office alone, without a till: Основен and Стандард. */
    office: {
      title: 'Само канцеларија, без каса',
      text: 'За фирми што не продаваат преку каса на допир: фактури, залиха, плаќања и ДДВ. Ако подоцна ви треба каса, од Стандард преминувате на Complete.',
    },
    includes: 'Вклучени модули',
    canAdd: (n: number) => `+ уште ${n} модули по избор`,
    compareTitle: 'Express, Complete и Про, еден до друг',
    compareText: 'Модулите се делови од програмата. Некои се во пакетот, другите ги додавате кога ќе ви затребаат, во секој пакет со канцеларија.',
    compareOffice: 'Основен и Стандард се погоре, под „Само канцеларија, без каса“.',
    module: 'Можност',
    usersRow: 'Корисници',
    feats: {
      kasa: { name: 'Каса на допир', who: 'Скенирање, плочки и наплата' },
      tables: { name: 'Маси, келнери и кујна', who: 'За кафуле, бар и ресторан' },
      offline: { name: 'Каса без интернет', who: 'SaldoDesk за Windows' },
    } as Record<TillFeat, { name: string; who: string }>,
    /** The core's row in the comparison: „Основен пакет" there would read as the Основен package. */
    coreRow: { name: 'Документи и залиха', who: 'Фактури, понуди, залиха, плаќања и ДДВ' },
    extraUser: 'Дополнителен корисник',
    extraUserShort: 'Доп. корисник',
    included: 'Вклучено',
    notIncluded: 'Не е вклучено',
    legendIncluded: 'вклучено во пакетот',
    legendAddon: 'се додава, месечно',
    legendNot: 'не е вклучено',
    modulesTitle: 'Модулите одблиску',
    inEvery: 'Во секој пакет',
    inOffice: 'Во секој пакет со канцеларија',
    inPacks: (names: string) => `Во ${names}`,
    and: ' и ',
    addonAll: 'Додаток за секој пакет со канцеларија',
    addonOthers: (names: string) => `Додаток за ${names}`,
    mods: {
      core: { name: 'Основен пакет', who: 'Сè што ѝ треба на секоја фирма', lines: ['Партнери и производи', 'Фактура, понуда, испратница, приемница и другите документи', 'Залиха: пренос, попис, нивелација, требување', 'Плаќања, аванси и долгови', 'ДДВ книги и ДДВ-04', 'Промет и добивка', 'Фактури што се повторуваат', 'Свои полиња во формите', 'Премин од друга програма'] },
      warehouse: { name: 'Магацинско работење', who: 'Кога имате повеќе магацини', lines: ['Повеќе магацини', 'Минимална залиха по магацин', 'Сериски броеви и серии со рок на траење', 'Барања за пренос', 'Ознаки, слика и компатибилни производи'] },
      purchasing: { name: 'Набавки', who: 'Кога нарачувате редовно', lines: ['Листа за нарачка по добавувач', 'Минимална залиха и количина за нарачка', 'Основен добавувач на производот'] },
      finance: { name: 'Финансии / Банкарство', who: 'Кога ги следите долговите', lines: ['Кредитен лимит по купувач', 'Лимит кон добавувач', 'Потсетници за доспеани фактури по е-пошта'] },
      import_export: { name: 'Увоз / Извоз', who: 'Кога купувате или продавате во странство', lines: ['Девизна фактура', 'Увоз по набавна цена, со зависните трошоци', 'Извозна фактура во странска валута'] },
      waste: { name: 'Управување со отпад', who: 'Кога пријавувате амбалажа', lines: ['Видови пакување и палети', 'Пакување по производ', 'Месечен извештај за амбалажа (ПАКОМАК)'] },
      fiscal: { name: 'Фискални уреди', who: 'Кога издавате фискални сметки', lines: ['Фискална сметка на фискален печатач', 'Сторна сметка, во канцеларијата', 'Дневен извештај'] },
      webpage: { name: 'Веб-страница', who: 'Кога имате веб-продавница', lines: ['Врска со продавница на WooCommerce', 'Име, шифра, цена и залиха', 'Категории и брендови'] },
      service: { name: 'Сервис', who: 'Кога поправате апарати', lines: ['Машините на купувачите', 'Сервисни налози во работилница и на терен', 'Понуди и фактурирање', 'Приговори'] },
      rentals: { name: 'Изнајмување', who: 'Кога изнајмувате копири и печатачи', lines: ['Договори за изнајмување', 'Читања на броилата', 'Месечно фактурирање'] },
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
   *  selling, what you can make your own, who it is for, and how it stands next to Complete
   *  and Про. The pictures are the till's real screens on a made-up café. */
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
    compareTitle: 'Express, Complete или Про?',
    compareText: 'Сите три ја имаат истата каса. Разликата е колку од фирмата водите во SaldoDesk.',
    compare: {
      express: 'Само касата. Едноставна и брза, за продажба преку пулт или шанк.',
      complete: 'Касата и канцеларијата заедно: фактури до фирми, залиха по документи, набавки и финансии.',
      pro: 'Сè што има SaldoDesk во еден пакет, со најмногу корисници. Најдобриот избор кога фирмата расте.',
    },
    compareLink: 'Споредете ги пакетите',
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
    priceText: 'Express, Complete and Pro, plus two packages for the office alone. Try it free. You pay by invoice.',
    priceCta: 'See pricing',
    products: {
      title: 'Which SaldoDesk do you need?',
      text: 'The till, the office, or everything together. You can try every package free.',
      eyebrow: 'SaldoDesk',
      perMonth: 'MKD a month',
      whoLabel: 'For',
      whyLabel: 'Why',
      priceLink: 'Price and contents',
      expressLink: 'More about Express',
      cards: {
        express: {
          who: 'A kiosk, bakery, small shop, café or bar.',
          what: 'A fast touch till with fiscal receipts, simple for every cashier. For hospitality: tables, waiters and kitchen orders.',
          why: 'You sell over a counter or a bar and don’t need an office.',
        },
        complete: {
          who: 'A trading company with a shop, café or restaurant.',
          what: 'The office and the till together: invoices, stock, warehouses, purchasing and finance, with the till selling from the same stock.',
          why: 'You sell both at the till and to other businesses, and want it all in one place.',
        },
        pro: {
          who: 'An importer, exporter or larger business.',
          what: 'Everything SaldoDesk does: the office and all of Express, with import and export, packaging waste, an online store link and the most users.',
          why: 'The most features for the best overall price. What you would pay extra for on Complete is already included.',
        },
      },
    },
  },
  kako: {
    title: 'How it works',
    text: 'Choose the program, then go part by part, in the order of its menu. The pictures and videos are from the program, with a made-up company.',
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
    pick: 'Choose a program',
    officeIndex: 'Parts of SaldoDesk',
    tillIndex: 'Parts of SaldoDesk Express',
    railLabel: 'Jump to a part',
    office: { name: 'SaldoDesk', sub: 'Invoices, stock, payments and reports' },
    till: { name: 'SaldoDesk Express', sub: 'A touch till for a restaurant, shop or café' },
  },
  prices: {
    title: 'Pricing',
    text: 'Try it free. After that, you pay by invoice.',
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
    eyebrow: 'SaldoDesk',
    packs: {
      express: { name: 'Express', who: 'A touch till for a restaurant, shop or café' },
      complete: { name: 'Complete', who: 'The office and the till together' },
      pro: { name: 'Pro', who: 'Everything in one package, for a larger business' },
      osnoven: { name: 'Basic', who: 'For a small business' },
      standard: { name: 'Standard', who: 'For trading companies' },
    } as Record<PackKey, { name: string; who: string }>,
    ladder: {
      title: 'Choose your SaldoDesk',
      text: 'Express is the till. Complete is the office with the till. Pro is everything SaldoDesk does, in one package.',
      express: {
        cta: 'Open Express',
        lines: [
          'Sell by touch: tablet, computer or phone',
          'Fiscal receipts on a fiscal printer',
          'Tables, waiters and kitchen orders, for hospitality',
          'Shifts, X report and daily Z report',
          'Products and prices, with import from Excel',
          'Everyone sells with their own PIN, and only the owner changes prices',
        ],
        note: 'The till alone. Invoices to businesses, stock by documents and the VAT books come with Complete and Pro.',
      },
      complete: {
        lines: [
          'Everything in Standard: documents, stock, warehouses, purchasing and finance',
          'All of Express, for shops and hospitality',
          'Every sale at the till is a document in the office',
          'New stock comes in with a document (a stock adjustment)',
          'One stock: the till and the office see the same',
        ],
      },
      pro: {
        lead: 'Everything in Complete, with all of Express. Plus:',
        moreUsers: (pro: number, complete: number) => `${pro} users instead of ${complete}`,
      },
      saving: (apart: string, saved: string) => `Standard and Express apart: ${apart} MKD. You save ${saved} MKD a month.`,
      proValue: (apart: string, saved: string) => `Complete with the same modules and users costs ${apart} MKD. With Pro you save ${saved} MKD a month.`,
      upgrade: 'Started with Express alone? When you need the office, move to Complete or Pro. The till, the products and the sales stay.',
    },
    office: {
      title: 'Office only, no till',
      text: 'For businesses that don’t sell over a touch till: invoices, stock, payments and VAT. If you need a till later, move from Standard to Complete.',
    },
    includes: 'Modules included',
    canAdd: (n: number) => `+ ${n} more modules to choose from`,
    compareTitle: 'Express, Complete and Pro side by side',
    compareText: 'Modules are parts of the program. Some come with the package, and you add the others when you need them, in any package with the office.',
    compareOffice: 'Basic and Standard are above, under “Office only, no till”.',
    module: 'Feature',
    usersRow: 'Users',
    feats: {
      kasa: { name: 'Touch till', who: 'Scanning, tiles and payment' },
      tables: { name: 'Tables, waiters and kitchen', who: 'For cafés, bars and restaurants' },
      offline: { name: 'Offline till', who: 'SaldoDesk for Windows' },
    } as Record<TillFeat, { name: string; who: string }>,
    coreRow: { name: 'Documents and stock', who: 'Invoices, quotes, stock, payments and VAT' },
    extraUser: 'Extra user',
    extraUserShort: 'Extra user',
    included: 'Included',
    notIncluded: 'Not included',
    legendIncluded: 'included in the package',
    legendAddon: 'added on, per month',
    legendNot: 'not included',
    modulesTitle: 'The modules up close',
    inEvery: 'In every package',
    inOffice: 'In every package with the office',
    inPacks: (names: string) => `In ${names}`,
    and: ' and ',
    addonAll: 'Add-on for any package with the office',
    addonOthers: (names: string) => `Add-on for ${names}`,
    mods: {
      core: { name: 'Core', who: 'What every business needs', lines: ['Partners and products', 'Invoices, quotes, delivery notes, goods receipts and the other documents', 'Stock: transfers, stock-takes, revaluations, requisitions', 'Payments, advances and debts', 'VAT books and VAT-04', 'Sales and profit', 'Recurring invoices', 'Your own fields on forms', 'Import from another program'] },
      warehouse: { name: 'Warehouse management', who: 'When you have several warehouses', lines: ['Several warehouses', 'Minimum stock per warehouse', 'Serial numbers and batches with expiry dates', 'Transfer requests', 'Tags, a picture and compatible products'] },
      purchasing: { name: 'Purchasing and bills', who: 'When you reorder regularly', lines: ['Reorder list per supplier', 'Minimum stock and reorder quantity', 'Main supplier of a product'] },
      finance: { name: 'Finance / Banking', who: 'When you keep debts under control', lines: ['Credit limit per customer', 'Limit towards a supplier', 'E-mail reminders for overdue invoices'] },
      import_export: { name: 'Import / Export', who: 'When you buy or sell abroad', lines: ['Foreign-currency invoices', 'Imports at landed cost, with the extra costs', 'Export invoices in a foreign currency'] },
      waste: { name: 'Waste management', who: 'When you report packaging', lines: ['Packaging types and pallets', 'Packaging per product', 'Monthly packaging report (PAKOMAK)'] },
      fiscal: { name: 'Fiscal devices', who: 'When you issue fiscal receipts', lines: ['Fiscal receipts on a fiscal printer', 'Refund receipts, in the office', 'Daily report'] },
      webpage: { name: 'Webpage sync', who: 'When you have an online store', lines: ['Link to a WooCommerce store', 'Name, code, price and stock', 'Categories and brands'] },
      service: { name: 'Service', who: 'When you repair equipment', lines: ['Your customers’ machines', 'Service orders in the workshop and on site', 'Quotes and invoicing', 'Complaints'] },
      rentals: { name: 'Rentals', who: 'When you rent out copiers and printers', lines: ['Rental agreements', 'Meter readings', 'Monthly invoicing'] },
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
    compareTitle: 'Express, Complete or Pro?',
    compareText: 'All three have the same till. The difference is how much of the business you run in SaldoDesk.',
    compare: {
      express: 'Just the till. Simple and quick, for selling over a counter or a bar.',
      complete: 'The till and the office together: invoices to businesses, stock by documents, purchasing and finance.',
      pro: 'Everything SaldoDesk has in one package, with the most users. The best choice as the business grows.',
    },
    compareLink: 'Compare the packages',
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
      description: 'Фактура, залиха, плаќања, ДДВ-04 и извештаи во SaldoDesk, и касата SaldoDesk Express: вистински екрани и кратко видео за секој чекор.',
    },
    ceni: {
      title: 'Цени на програмата за фактури и залиха',
      description: 'SaldoDesk Express е каса на допир за ресторан, продавница или кафич. Complete ги спојува канцеларијата и касата, а Про нуди сè во еден пакет. Пробајте бесплатно, без картичка, а потоа плаќате по фактура.',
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
      description: 'Invoices, stock, payments, VAT-04 and reports in SaldoDesk, and the SaldoDesk Express till: real screens and a short video for every step.',
    },
    ceni: {
      title: 'Pricing for the invoicing and stock software',
      description: 'SaldoDesk Express is a touch till for restaurants, shops and cafés. Complete joins the office and the till, and Pro gives you everything in one package. Try it free, no card, and after that you pay by invoice.',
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
