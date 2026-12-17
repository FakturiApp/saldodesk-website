// The site's own words, in Macedonian and English (owner 2026-11-26: short, plain,
// natural language; a tab per page). The tasks live in src/content/tasks/, the areas in areas.ts.
// Every claim must be true of the app today. `**…**` = highlighted words.
// The plans, the modules and their prices: the owner's decision of 12–13.12 and 16.12 (the app
// repo's docs/website/04-pricing.md).

import type { Lang } from '../i18n/ui'

/** The three plans (owner 12–13.12): Основен, Стандард and Про, each holding the one before it.
 *  They replace every earlier set, the packages by business included. The big workflows are
 *  MODULES, bought on top of a plan and part of none. Every price is a month, without ДДВ;
 *  a year costs 11 months. No extra users are sold: more users means a higher plan. The app's
 *  plans carry the same codes, modules and users (editions.py PLAN_MODULES, PLAN_USERS). */
export type PackKey = 'osnoven' | 'standard' | 'pro'
export type PackIcon = 'doc' | 'store' | 'globe'
export const YEAR_MONTHS = 11
export const PACKS: { key: PackKey; monthly: number; users: number; icon: PackIcon; star?: true }[] = [
  { key: 'osnoven', monthly: 600, users: 5, icon: 'doc' },
  { key: 'standard', monthly: 1200, users: 10, icon: 'store', star: true },
  { key: 'pro', monthly: 1800, users: 25, icon: 'globe' },
]
export const pack = (key: PackKey) => PACKS.find((p) => p.key === key)!
const mod = (key: ModKey) => MODULES.find((m) => m.key === key)!

/** The app's modules (backend/module_catalog.py; Brother is not sold on the site).
 *  `in` = the plans that include it. A module with `addon` is in no plan: it is bought for that
 *  much a month on the plans in `on`. The cards, the table, the calculator, the examples and the
 *  badges on the other pages all follow this list.
 *  Express (shops: the quick sale) and Express Plus (cafés, bars, restaurants: everything in
 *  Express, and the tables, kitchen and shifts) are two modules since 16.12. Express Plus
 *  CONTAINS Express, so a company pays for one of them, never both (`REPLACES`). */
export type ModKey = 'core' | 'kasa' | 'kasa_plus' | 'compare' | 'analysis' | 'recurring'
  | 'custom_fields' | 'purchasing' | 'finance' | 'waste' | 'warehouse' | 'webpage' | 'import_export'
  | 'service' | 'rentals'
export type ModIcon = 'doc' | 'warehouse' | 'cart' | 'money' | 'globe' | 'leaf' | 'store' | 'wrench' | 'printer'
  | 'receipt' | 'pin' | 'cup' | 'chart' | 'repeat' | 'columns' | 'sliders'
const ALL: PackKey[] = ['osnoven', 'standard', 'pro']
const UP: PackKey[] = ['standard', 'pro']
export const MODULES: { key: ModKey; icon: ModIcon; in: PackKey[]; addon?: number; on?: PackKey[] }[] = [
  { key: 'core', icon: 'doc', in: ALL },
  { key: 'warehouse', icon: 'warehouse', in: UP },
  { key: 'purchasing', icon: 'cart', in: UP },
  { key: 'analysis', icon: 'chart', in: UP },
  { key: 'recurring', icon: 'repeat', in: UP },
  { key: 'compare', icon: 'columns', in: UP },
  { key: 'custom_fields', icon: 'sliders', in: UP },
  { key: 'finance', icon: 'money', in: ['pro'] },
  { key: 'import_export', icon: 'globe', in: ['pro'] },
  { key: 'kasa', icon: 'store', in: [], addon: 300, on: ALL },
  { key: 'kasa_plus', icon: 'cup', in: [], addon: 600, on: ALL },
  { key: 'service', icon: 'wrench', in: [], addon: 600, on: ALL },
  { key: 'webpage', icon: 'pin', in: [], addon: 600, on: ALL },
  { key: 'rentals', icon: 'printer', in: [], addon: 600, on: UP },
  { key: 'waste', icon: 'leaf', in: [], addon: 600, on: ['pro'] },
]
/** The modules bought on top of a plan, Express first. */
export const ADDONS = MODULES.filter((m) => m.addon != null)
/** What the higher plans add: every part that is in some plans and not in others. */
export const PLAN_PARTS = MODULES.filter((m) => m.addon == null && m.key !== 'core')
/** A module that contains another one: choosing it takes the other one off the bill. */
export const REPLACES: Partial<Record<ModKey, ModKey>> = { kasa_plus: 'kasa' }

/** What a plan adds to the one before it. */
export function planAdds(key: PackKey): ModKey[] {
  const before = PACKS[PACKS.findIndex((p) => p.key === key) - 1]
  return PLAN_PARTS.filter((m) => m.in.includes(key) && !(before && m.in.includes(before.key))).map((m) => m.key)
}

/** Example setups on Цени (owner 09.12: „make examples for each one"): a business, the plan
 *  that fits it and the modules it would add. Every total comes from MODULES and PACKS. */
export type SetupKey = 'shop' | 'cafe' | 'restaurant' | 'wholesale' | 'repair' | 'copiers'
export const SETUPS: { key: SetupKey; icon: ModIcon; pack: PackKey; mods: ModKey[] }[] = [
  { key: 'shop', icon: 'store', pack: 'osnoven', mods: ['kasa'] },
  { key: 'cafe', icon: 'cup', pack: 'osnoven', mods: ['kasa_plus'] },
  { key: 'restaurant', icon: 'warehouse', pack: 'standard', mods: ['kasa_plus'] },
  { key: 'wholesale', icon: 'cart', pack: 'pro', mods: [] },
  { key: 'repair', icon: 'wrench', pack: 'osnoven', mods: ['service'] },
  { key: 'copiers', icon: 'printer', pack: 'standard', mods: ['rentals'] },
]
/** The monthly price of a plan with these modules. */
export const setupTotal = (key: PackKey, mods: ModKey[]) =>
  pack(key).monthly + mods.reduce((s, k) => s + (mod(k).addon ?? 0), 0)

/** The order names are said in: from the smallest to the largest. */
export const SAY_ORDER: PackKey[] = ['osnoven', 'standard', 'pro']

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

/** Where a module stands, in the words Цени uses: the ONE badge „Како работи" and the wiki wear
 *  too (review 2026-11-30: three lists said three different things about Набавки and recurring
 *  invoices). A module says its price, a part of a plan says which plans hold it. null for the
 *  core: nothing to say. To move a module, edit MODULES above; every page follows. */
export function moduleBadge(key: ModKey, lang: Lang): string | null {
  const m = MODULES.find((x) => x.key === key)
  if (!m || m.key === 'core') return null
  const P = SITE[lang].prices
  return m.addon != null
    ? P.badge(m.addon.toLocaleString(lang === 'mk' ? 'de-DE' : 'en-US'))
    : P.inPacks(joinPackNames(m.in, lang))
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
    priceText: 'Три пакети и модули по избор. Пробајте бесплатно. Плаќате по фактура.',
    priceCta: 'Погледнете ги цените',
    /** The three plans, right under the hero (owner 07.12; the plans of 12–13.12). */
    products: {
      title: 'Кој SaldoDesk ви треба?',
      text: 'Секој пакет го има и претходниот. Каса, сервис или веб-продавница додавате како модул.',
      eyebrow: 'SaldoDesk',
      perMonth: 'ден. месечно',
      whoLabel: 'За кого',
      whyLabel: 'Зошто',
      priceLink: 'Цена и состав',
      expressLink: 'Express или Express Plus?',
      cards: {
        osnoven: {
          who: 'Мала фирма на едно место: продавница, кафич, сервис или трговија.',
          what: 'Партнери, производи, документи и залиха, со фискална сметка, ДДВ книги и ДДВ-04. За 5 корисници.',
          why: 'Целосна програма за мала фирма. Каса или сервис додавате како модул.',
        },
        standard: {
          who: 'Трговија со повеќе магацини.',
          what: 'Сè од Основен, плус повеќе магацини, серии и сериски броеви, листа за нарачка, анализи и фактури што се повторуваат. За 10 корисници.',
          why: 'Гледате што се менува и што треба да нарачате.',
        },
        pro: {
          who: 'Увозник, извозник или поголема трговија.',
          what: 'Сè од Стандард, плус девизни фактури и увоз, извозни фактури, кредитен лимит и потсетници. За 25 корисници.',
          why: 'Контрола над парите и над увозот.',
        },
      } as Record<PackKey, { who: string; what: string; why: string }>,
    },
  },
  kako: {
    title: 'Како работи',
    text: 'Одете дел по дел, онака како е подредено во менито, па модулите, меѓу нив и касите Express и Express Plus. Сликите и видеата се од програмата, на измислена фирма.',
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
    officeIndex: 'Деловите на SaldoDesk',
    railLabel: 'Брзо до дел',
  },
  prices: {
    title: 'Цени',
    text: 'Пробајте бесплатно. Потоа плаќате по фактура. Сите цени се без ДДВ.',
    month: 'Месечно',
    year: 'Годишно',
    yearBadge: (free: number) => (free === 1 ? '1 месец бесплатно' : `${free} месеци бесплатно`),
    perMonth: 'месечно',
    perYear: 'годишно',
    yearAsMonth: (v: string) => `= ${v} ден. месечно`,
    perMonthShort: '/мес.',
    users: (n: number) => `${n} корисници`,
    star: 'Препорачано за трговија',
    eyebrow: 'SaldoDesk',
    packs: {
      osnoven: { name: 'Основен', who: 'Мала фирма, едно место' },
      standard: { name: 'Стандард', who: 'Трговија со повеќе магацини' },
      pro: { name: 'Про', who: 'Увозници и поголеми трговци' },
    } as Record<PackKey, { name: string; who: string }>,
    /** The three plans (owner 12–13.12). */
    plans: {
      title: 'Три пакети',
      text: 'Секој пакет го има сè од претходниот, и повеќе корисници. Пробата е иста за сите: пакетот го избирате на крајот.',
      included: 'Што има',
      plus: (name: string) => `Сè од ${name}, плус:`,
      more: 'Повеќе од 25 корисници? Јавете се.',
    },
    /** The calculator: a plan and the ticked modules. */
    calc: {
      title: 'Пресметајте ја цената',
      text: 'Изберете пакет и модулите што ви требаат.',
      planLegend: 'Пакет',
      legend: 'Модули',
      modules: 'модули',
      only: (names: string) => `Со ${names}`,
      contains: 'Express Plus го содржи Express, па се плаќа само едниот.',
    },
    /** Example setups: SETUPS above. */
    setups: {
      title: 'Примери: колку би платиле',
      text: 'Неколку фирми, пакетот што им одговара и модулите што би ги додале.',
      total: 'Вкупно, месечно',
      year: (v: string) => `Годишно ${v} ден.`,
      items: {
        shop: { title: 'Продавница', text: 'Брза каса со баркод, фискална сметка и дневен извештај. Фактурите и залихата се во Основен.' },
        cafe: { title: 'Кафич или бар', text: 'Маси и нарачки на таблет, кујна и шанк, фискална сметка и смена.' },
        restaurant: { title: 'Ресторан со магацин и набавки', text: 'Маси, кујна и шанк, залиха по магацин за намирниците и листа за нарачка по добавувач.' },
        wholesale: { title: 'Увоз и трговија на големо', text: 'Повеќе магацини, листа за нарачка, девизни фактури, кредитен лимит по купувач и потсетници за доспеани фактури.' },
        repair: { title: 'Сервис за апарати', text: 'Машините на купувачите, сервисни налози во работилница и на терен, понуди и фактури.' },
        copiers: { title: 'Изнајмување копири', text: 'Договори и читања на броилата за секој копир, а фактурите што се исти секој месец се прават сами.' },
      } as Record<SetupKey, { title: string; text: string }>,
    },
    compareTitle: 'Пакетите, еден до друг',
    compareText: 'Што има секој пакет, и кој модул на кој пакет се додава.',
    compareSwipe: 'Лизгајте ја табелата лево и десно за сите пакети.',
    module: 'Можност',
    usersRow: 'Корисници',
    /** The core's row in the comparison: „Основен пакет" there would read as the Основен package. */
    coreRow: { name: 'Документи и залиха', who: 'Фактури, понуди, залиха, плаќања, ДДВ и фискални сметки' },
    included: 'Вклучено',
    notIncluded: 'Не е вклучено',
    legendIncluded: 'вклучено во пакетот',
    legendAddon: 'се додава, месечно',
    legendNot: 'не е вклучено',
    modulesTitle: 'Модули по избор',
    modulesText: 'Модулите не се дел од пакетите. Го додавате само она што ви треба, кога ќе ви затреба, и го исклучувате кога повеќе не ви треба.',
    partsTitle: 'Што додаваат Стандард и Про',
    partsText: 'Овие делови се во пакетот, без доплата.',
    withBase: (total: string, per: string) => `Со Основен: ${total} ден. ${per}`,
    withPlan: (name: string, total: string, per: string) => `Со ${name}: ${total} ден. ${per}`,
    onPacks: (names: string) => `За ${names}`,
    onAll: 'За секој пакет',
    tryModule: 'Пробајте го',
    howLink: 'Како работи',
    example: 'Пример:',
    inPacks: (names: string) => `Во ${names}`,
    and: ' и ',
    or: ' или ',
    badge: (price: string) => `Модул: + ${price} ден. месечно`,
    mods: {
      core: { name: 'Основен пакет', who: 'Сè што ѝ треба на секоја фирма', lines: ['Партнери и производи', 'Фактура, понуда, испратница, приемница и другите документи', 'е-Фактура', 'Фискална сметка на фискален печатач и дневен извештај', 'Залиха: пренос, попис, нивелација, требување', 'Плаќања, аванси и долгови', 'ДДВ книги и ДДВ-04', 'Промет и добивка', 'Премин од друга програма'], example: 'мала трговска фирма издава фактури, прима стока со приемница и на крајот на месецот ги вади ДДВ книгите.' },
      kasa: { name: 'Express', who: 'Брза каса за продавница, маркет, пекара или киоск', lines: ['Продажба на допир: таблет, компјутер или телефон', 'Баркод, копчиња во боја и пребарување', 'Готовина, картичка или двете', 'Фискална сметка на фискален печатач', 'Дневен извештај Z на крајот на денот', 'Смени по избор, со едно копче', 'Секоја продажба е документ во SaldoDesk', 'Продава и без интернет, со SaldoDesk за Windows'], example: 'пекара ги скенира или ги допира производите, печати фискална сметка, а навечер го вади дневниот извештај.' },
      kasa_plus: { name: 'Express Plus', who: 'Каса за кафич, бар или ресторан', lines: ['Сè од Express, со истата брза продажба', 'Сали и маси, со отворена сметка на секоја маса', 'Скенирање и допир и на маса', 'Нарачки до кујна и шанк', 'Поделена сметка и преместување на маса', 'Смени, келнери и нивното раздолжување'], example: 'кафич ги гледа масите на таблет, келнерот праќа нарачка до шанкот, а навечер смената се затвора со извештај Z.' },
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
  /** Express on „Како работи" (owner 12.12: a module like every other): its intro and its film. */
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
    priceText: 'Three plans and the modules you choose. Try it free. You pay by invoice.',
    priceCta: 'See pricing',
    products: {
      title: 'Which SaldoDesk do you need?',
      text: 'Each plan holds everything in the one before it. A till, a service desk or an online store is added as a module.',
      eyebrow: 'SaldoDesk',
      perMonth: 'MKD a month',
      whoLabel: 'For',
      whyLabel: 'Why',
      priceLink: 'Price and contents',
      expressLink: 'Express or Express Plus?',
      cards: {
        osnoven: {
          who: 'A small business in one place: a shop, café, repair service or trading company.',
          what: 'Partners, products, documents and stock, with fiscal receipts, VAT books and VAT-04. For 5 users.',
          why: 'A complete program for a small business. You add a till or a service desk as a module.',
        },
        standard: {
          who: 'A trading business with several warehouses.',
          what: 'Everything in Basic, plus several warehouses, batches and serial numbers, a reorder list, analysis reports and recurring invoices. For 10 users.',
          why: 'You see what is changing and what to reorder.',
        },
        pro: {
          who: 'An importer, exporter or larger trading business.',
          what: 'Everything in Standard, plus foreign-currency invoices and imports, export invoices, credit limits and reminders. For 25 users.',
          why: 'Control over your money and your imports.',
        },
      },
    },
  },
  kako: {
    title: 'How it works',
    text: 'Go part by part, in the order of the menu, then the modules, among them the Express and Express Plus tills. The pictures and videos are from the program, with a made-up company.',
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
    officeIndex: 'Parts of SaldoDesk',
    railLabel: 'Jump to a part',
  },
  prices: {
    title: 'Pricing',
    text: 'Try it free. After that, you pay by invoice. All prices are without VAT.',
    month: 'Monthly',
    year: 'Yearly',
    yearBadge: (free: number) => (free === 1 ? '1 month free' : `${free} months free`),
    perMonth: 'per month',
    perYear: 'per year',
    yearAsMonth: (v: string) => `= ${v} MKD a month`,
    perMonthShort: '/mo',
    users: (n: number) => `${n} users`,
    star: 'Recommended for trade',
    eyebrow: 'SaldoDesk',
    packs: {
      osnoven: { name: 'Basic', who: 'A small business in one place' },
      standard: { name: 'Standard', who: 'Trade with several warehouses' },
      pro: { name: 'Pro', who: 'Importers and larger traders' },
    } as Record<PackKey, { name: string; who: string }>,
    plans: {
      title: 'Three plans',
      text: 'Each plan holds everything in the one before it, and more users. The trial is the same for all: you choose the plan at the end.',
      included: 'What it has',
      plus: (name: string) => `Everything in ${name}, plus:`,
      more: 'More than 25 users? Get in touch.',
    },
    calc: {
      title: 'Work out your price',
      text: 'Pick a plan and the modules you need.',
      planLegend: 'Plan',
      legend: 'Modules',
      modules: 'modules',
      only: (names: string) => `With ${names}`,
      contains: 'Express Plus contains Express, so you pay for only one of them.',
    },
    setups: {
      title: 'Examples: what you would pay',
      text: 'A few businesses, the plan that fits them and the modules they would add.',
      total: 'Total, per month',
      year: (v: string) => `Yearly ${v} MKD`,
      items: {
        shop: { title: 'Shop', text: 'A quick till with barcodes, fiscal receipts and the daily report. Invoices and stock live in Basic.' },
        cafe: { title: 'Café or bar', text: 'Tables and orders on a tablet, kitchen and bar, fiscal receipts and shifts.' },
        restaurant: { title: 'Restaurant with a store room and purchasing', text: 'Tables, kitchen and bar, stock per warehouse for the ingredients, and a reorder list per supplier.' },
        wholesale: { title: 'Import and wholesale', text: 'Several warehouses, a reorder list, foreign-currency invoices, a credit limit per customer and reminders for overdue invoices.' },
        repair: { title: 'Appliance repair', text: 'Your customers’ machines, service orders in the workshop and on site, quotes and invoices.' },
        copiers: { title: 'Copier rental', text: 'Agreements and meter readings for every copier, and the invoices that are the same every month make themselves.' },
      } as Record<SetupKey, { title: string; text: string }>,
    },
    compareTitle: 'The plans side by side',
    compareText: 'What each plan has, and which module can be added to which plan.',
    compareSwipe: 'Swipe the table left and right to see every plan.',
    module: 'Feature',
    usersRow: 'Users',
    coreRow: { name: 'Documents and stock', who: 'Invoices, quotes, stock, payments, VAT and fiscal receipts' },
    included: 'Included',
    notIncluded: 'Not included',
    legendIncluded: 'included in the plan',
    legendAddon: 'added on, per month',
    legendNot: 'not included',
    modulesTitle: 'Modules you choose',
    modulesText: 'Modules are not part of the plans. You add only what you need, when you need it, and switch it off when you no longer do.',
    partsTitle: 'What Standard and Pro add',
    partsText: 'These parts come with the plan, at no extra cost.',
    withBase: (total: string, per: string) => `With Basic: ${total} MKD ${per}`,
    withPlan: (name: string, total: string, per: string) => `With ${name}: ${total} MKD ${per}`,
    onPacks: (names: string) => `For ${names}`,
    onAll: 'For every plan',
    tryModule: 'Try it',
    howLink: 'How it works',
    example: 'Example:',
    inPacks: (names: string) => `In ${names}`,
    and: ' and ',
    or: ' or ',
    badge: (price: string) => `Module: + ${price} MKD a month`,
    mods: {
      core: { name: 'Core', who: 'What every business needs', lines: ['Partners and products', 'Invoices, quotes, delivery notes, goods receipts and the other documents', 'e-Invoice', 'Fiscal receipts on a fiscal printer, and the daily report', 'Stock: transfers, stock-takes, revaluations, requisitions', 'Payments, advances and debts', 'VAT books and VAT-04', 'Sales and profit', 'Import from another program'], example: 'a small trading company issues invoices, books goods in with a goods receipt and gets the VAT books at the end of the month.' },
      kasa: { name: 'Express', who: 'A quick till for a shop, market, bakery or kiosk', lines: ['Sell by touch: tablet, computer or phone', 'Barcodes, coloured buttons and search', 'Cash, card or both', 'Fiscal receipts on a fiscal printer', 'The daily Z report at the end of the day', 'Shifts if you want them, with one button', 'Every sale is a document in SaldoDesk', 'Sells without the internet, with SaldoDesk for Windows'], example: 'a bakery scans or taps its products, prints the fiscal receipt, and runs the daily report in the evening.' },
      kasa_plus: { name: 'Express Plus', who: 'A till for a café, bar or restaurant', lines: ['Everything in Express, with the same quick sale', 'Rooms and tables, with an open bill on every table', 'Scan or tap at a table too', 'Orders to the kitchen and the bar', 'A split bill and moving to another table', 'Shifts, waiters and their end-of-shift settlement'], example: 'a café sees its tables on a tablet, the waiter sends the order to the bar, and at night the shift closes with a Z report.' },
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
}

export const SITE: Record<Lang, typeof mk> = { mk, en }

/** What a search engine and a shared link show for each page (review 2026-11-30: every page had
 *  the same description, and titles like „Цени — SaldoDesk" named no product). The page's own
 *  heading stays as it is; `title` gets „ — SaldoDesk" added by the layout. */
export const SEO: Record<Lang, Record<'kako-raboti' | 'ceni' | 'pomosh' | 'kontakt', { title: string; description: string }>> = {
  mk: {
    'kako-raboti': {
      title: 'Како работи програмата за фактури и залиха',
      description: 'Фактура, залиха, плаќања, ДДВ-04 и извештаи во SaldoDesk, и касите Express и Express Plus: вистински екрани и кратко видео за секој чекор.',
    },
    ceni: {
      title: 'Цени на програмата за фактури и залиха',
      description: 'Основен од 600 ден. месечно, Стандард и Про. Модули по избор: касата Express за продавници, Express Plus за кафулиња и ресторани, Сервис. Пробајте бесплатно, без картичка.',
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
      description: 'Invoices, stock, payments, VAT-04 and reports in SaldoDesk, and the Express and Express Plus tills: real screens and a short video for every step.',
    },
    ceni: {
      title: 'Pricing for the invoicing and stock software',
      description: 'Basic from 600 MKD a month, Standard and Pro. Modules you choose: the Express till for shops, Express Plus for cafés and restaurants, Service. Try it free, no card needed.',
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
