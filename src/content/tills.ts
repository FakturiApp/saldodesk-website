// The till's two modules, each with its own part on „Како работи" (owner 17.12: „in the modules
// that all of them explain stuff, now we have two modules … what each is … videos how they work …
// answers to their questions"). Express (#express) sells in a shop; Express Plus (#express-plus)
// adds the tables, the kitchen, the waiters and the shifts. What each says here is only what the
// till really does (the app repo's docs/help/express/mk); names and prices come from site.ts.
import type { Lang } from '../i18n/ui'
import type { AppIconName } from '../components/AppIcon.astro'
import type { T, TaskIcon } from './tasks/types'
import type { ExpressArea } from './expressTasks'
import { EXPRESS_AREAS, PLUS_AREAS } from './expressTasks'

export type TillKey = 'kasa' | 'kasa_plus'

export interface TillPart {
  key: TillKey
  /** The part's address on „Како работи", the same word as the module's card on Цени. */
  id: 'express' | 'express-plus'
  icon: AppIconName
  /** The part in one sentence: what it is. */
  text: T
  /** „Изберете го ако…": the visitor finds their own business here. */
  pick: T[]
  /** What is inside, in the order of a working day. */
  inside: { icon: TaskIcon; title: T; text: T }[]
  /** Its film: public/video/<file>-mk.mp4 with its poster and subtitles. */
  film: { file: string; caption: T }
  areas: ExpressArea[]
  faq: { q: T; a: T }[]
}

export const TILL_PARTS: TillPart[] = [
  {
    key: 'kasa',
    id: 'express',
    icon: 'store',
    text: {
      mk: 'Брза каса за продавница, маркет, пекара или киоск. Скенирате или допирате производ, наплаќате, и фискалната сметка излегува.',
      en: 'A quick till for a shop, market, bakery or kiosk. Scan or tap a product, take the payment, and the fiscal receipt comes out.',
    },
    pick: [
      { mk: 'Купувачот плаќа веднаш и си оди.', en: 'Your customer pays straight away and leaves.' },
      { mk: 'Продавате со баркод, на парче или со етикети од вага.', en: 'You sell by barcode, by the piece or with scale labels.' },
      { mk: 'Сакате каса што се учи за неколку минути.', en: 'You want a till people learn in a few minutes.' },
    ],
    inside: [
      { icon: 'cart', title: { mk: 'Продажба', en: 'Selling' }, text: { mk: 'Баркод, копчиња во боја и пребарување. Цена, попуст и забелешка за секоја ставка.', en: 'Barcodes, coloured buttons and search. A price, discount and note on every item.' } },
      { icon: 'money', title: { mk: 'Наплата', en: 'Payment' }, text: { mk: 'Готовина, картичка или двете. Кусурот се пресметува сам.', en: 'Cash, card or both. The change is worked out for you.' } },
      { icon: 'receipt', title: { mk: 'Фискална сметка', en: 'Fiscal receipt' }, text: { mk: 'Се печати на вашиот фискален печатач и веднаш е документ во канцеларијата.', en: 'It prints on your fiscal printer and is a document in the office at once.' } },
      { icon: 'chart', title: { mk: 'Дневен извештај', en: 'Daily report' }, text: { mk: 'Прометот за денес на еден екран, и извештајот Z со две допирања.', en: 'Today’s sales on one screen, and the Z report in two taps.' } },
      { icon: 'users', title: { mk: 'Луѓе со ПИН', en: 'People with a PIN' }, text: { mk: 'Секој продава под свое име. Вие решавате кој смее да даде попуст.', en: 'Everyone sells under their own name. You decide who may give a discount.' } },
      { icon: 'history', title: { mk: 'Смени, ако ви требаат', en: 'Shifts, if you need them' }, text: { mk: 'Се вклучуваат со едно копче: почетна готовина, броење и разлика.', en: 'One button turns them on: opening cash, a count and the difference.' } },
    ],
    film: {
      file: 'express-shop',
      caption: {
        mk: 'Скенирање, наплата во готовина, фискалната сметка, дневниот извештај и сметката во „Документи“. Вистинската каса, во измислен маркет.',
        en: 'Scanning, a cash payment, the fiscal receipt, the daily report and the receipt in Documents. The real till, in a made-up market.',
      },
    },
    areas: EXPRESS_AREAS,
    faq: [
      {
        q: { mk: 'Што ми треба за да почнам?', en: 'What do I need to start?' },
        a: { mk: 'Таблет или компјутер и фискален печатач приклучен на компјутер. Скенерот за баркод помага, но не мора. Кажете ни кој печатач го имате и ќе провериме пред да почнете.', en: 'A tablet or a computer, and a fiscal printer connected to a computer. A barcode scanner helps, but you can do without it. Tell us which printer you have and we will check it before you start.' },
      },
      {
        q: { mk: 'Како ги внесувам производите?', en: 'How do I enter my products?' },
        a: { mk: 'Од Excel, сите одеднаш, или еден по еден на самата каса. Кога ќе скенирате баркод што го нема, касата му нуди на сопственикот веднаш да го додаде.', en: 'From Excel, all at once, or one by one on the till itself. When a scanned barcode is unknown, the till offers the owner to add it right there.' },
      },
      {
        q: { mk: 'Што ако снема интернет?', en: 'What if the internet goes down?' },
        a: { mk: 'На поврзан компјутер со SaldoDesk за Windows продавате и печатите до 5 работни дена без интернет, а сметките се праќаат сами кога ќе се врати врската. На таблет започнатата сметка чека, а нови правите кога ќе има интернет.', en: 'On a linked computer with SaldoDesk for Windows you sell and print for up to 5 working days without the internet, and the receipts are sent by themselves when it returns. On a tablet the receipt you started waits, and new ones need the internet.' },
      },
      {
        q: { mk: 'Морам ли да работам во смени?', en: 'Do I have to work in shifts?' },
        a: { mk: 'Не. Express почнува без смени: продавате цел ден и навечер го печатите дневниот извештај. Ако ви затребаат, се вклучуваат со копчето „Вклучи смени“.', en: 'No. Express starts without shifts: you sell all day and print the daily report in the evening. If you need them, the “Turn on shifts” button adds them.' },
      },
      {
        q: { mk: 'Дали касата е одделна од фактурите и залихата?', en: 'Is the till separate from invoices and stock?' },
        a: { mk: 'Не. Истите производи, цени и залиха се во двете. Секоја продажба е фискална сметка во „Документи“, а стоката што се брои се одзема од залихата.', en: 'No. Both use the same products, prices and stock. Every sale is a fiscal receipt in Documents, and counted goods come off the stock.' },
      },
      {
        q: { mk: 'Работи ли со мојата вага?', en: 'Does it work with my scale?' },
        a: { mk: 'Касата ги чита баркод-етикетите што ги печати вагата, со тежина или со цена. Самата вага не се приклучува на касата.', en: 'The till reads the barcode labels your scale prints, with weight or price. The scale itself is not connected to the till.' },
      },
      {
        q: { mk: 'Дали е поврзана со банкарскиот терминал?', en: 'Is it connected to the card terminal?' },
        a: { mk: 'Не уште. Наплаќате на терминалот како досега, па на касата избирате „Картичка“.', en: 'Not yet. You charge on the terminal as now, then choose “Card” on the till.' },
      },
      {
        q: { mk: 'Може ли сторно од касата?', en: 'Can I void a receipt from the till?' },
        a: { mk: 'Засега не. Сторно и копија на фискална сметка уште не се прават од касата.', en: 'Not yet. A storno or a copy of a fiscal receipt cannot be made from the till for now.' },
      },
      {
        q: { mk: 'Колку вработени можат да работат?', en: 'How many people can use it?' },
        a: { mk: 'Колку што дозволува планот: Основен 5, Стандард 10, Про 25. Секој со свој ПИН е еден корисник.', en: 'As many as the plan allows: Basic 5, Standard 10, Pro 25. Everyone with a PIN counts as one user.' },
      },
      {
        q: { mk: 'Можам ли подоцна да преминам на Express Plus?', en: 'Can I move to Express Plus later?' },
        a: { mk: 'Да. Производите, сметките и луѓето остануваат, а веќе платеното за Express се одбива. Не се плаќаат двата модула.', en: 'Yes. Your products, receipts and people stay, and what you already paid for Express is taken off. You never pay for both modules.' },
      },
    ],
  },
  {
    key: 'kasa_plus',
    id: 'express-plus',
    icon: 'cup',
    text: {
      mk: 'Каса за кафич, бар или ресторан. Сè од Express, и маси, кујна и шанк, келнери и смени.',
      en: 'A till for a café, bar or restaurant. Everything in Express, and tables, kitchen and bar, waiters and shifts.',
    },
    pick: [
      { mk: 'Гостите седнуваат, нарачуваат и плаќаат на крајот.', en: 'Your guests sit down, order and pay at the end.' },
      { mk: 'Нарачките одат во кујна или на шанк.', en: 'Orders go to a kitchen or a bar.' },
      { mk: 'Имате келнери што се раздолжуваат.', en: 'You have waiters who settle up.' },
    ],
    inside: [
      { icon: 'pin', title: { mk: 'Сали и маси', en: 'Rooms and tables' }, text: { mk: 'Вашата сала, нацртана. Зелена маса е слободна, црвена има нарачка.', en: 'Your room, drawn. A green table is free, a red one has an order.' } },
      { icon: 'check', title: { mk: 'Кујна и шанк', en: 'Kitchen and bar' }, text: { mk: 'Храната стигнува во кујната, пијалаците на шанкот. Кога нарачката е готова, келнерот го гледа тоа.', en: 'Food reaches the kitchen, drinks the bar. When it is ready, the waiter sees it.' } },
      { icon: 'columns', title: { mk: 'Поделена сметка', en: 'A split bill' }, text: { mk: 'Целата маса, по стол или само избрани ставки.', en: 'The whole table, by seat or only chosen items.' } },
      { icon: 'users', title: { mk: 'Келнери', en: 'Waiters' }, text: { mk: 'На таблет или телефон, секој под свое име. Масата се предава на друг келнер.', en: 'On a tablet or a phone, each under their own name. A table can be handed to another waiter.' } },
      { icon: 'history', title: { mk: 'Смени и раздолжување', en: 'Shifts and settling up' }, text: { mk: 'Почетна готовина, раздолжување по лице, броење и извештајот Z.', en: 'Opening cash, what each person took, the count and the Z report.' } },
      { icon: 'cart', title: { mk: 'Брза продажба', en: 'Quick sale' }, text: { mk: 'Истата каса од Express, за кафе за носење или продажба на шанк.', en: 'The same till as Express, for a takeaway coffee or a sale at the bar.' } },
    ],
    film: {
      file: 'express-plus',
      caption: {
        mk: 'Нарачка на маса до кујната и шанкот, наплата со фискална сметка, сметката во „Документи“ и прометот за денот. Вистинската каса, во измислено кафуле.',
        en: 'A table order sent to the kitchen and the bar, payment with a fiscal receipt, the receipt in Documents and the day’s sales. The real till, in a made-up café.',
      },
    },
    areas: PLUS_AREAS,
    faq: [
      {
        q: { mk: 'Дали го плаќам и Express?', en: 'Do I pay for Express too?' },
        a: { mk: 'Не. Express Plus го содржи целиот Express и го заменува во претплатата.', en: 'No. Express Plus holds all of Express and replaces it in your subscription.' },
      },
      {
        q: { mk: 'На што нарачуваат келнерите?', en: 'What do the waiters order on?' },
        a: { mk: 'На таблет или на телефон, во прелистувач. На свој телефон келнерот се најавува со корисничко име и лозинка, а на заедничка каса со ПИН. Сите ги гледаат истите маси.', en: 'On a tablet or a phone, in the browser. On their own phone a waiter signs in with a user name and password, at a shared till with a PIN. Everyone sees the same tables.' },
      },
      {
        q: { mk: 'Треба ли печатач во кујната?', en: 'Does the kitchen need a printer?' },
        a: { mk: 'Не. Таблет во кујната и таблет на шанкот ги покажуваат нарачките. Нарачка што доцни станува жолта, па црвена.', en: 'No. A tablet in the kitchen and one at the bar show the orders. An order that runs late turns yellow, then red.' },
      },
      {
        q: { mk: 'Можат ли гостите да платат одделно?', en: 'Can guests pay separately?' },
        a: { mk: 'Да. По стол, или ги допирате само ставките што ги плаќа едниот гостин. Остатокот останува на масата.', en: 'Yes. By seat, or tap only the items one guest pays for. The rest stays on the table.' },
      },
      {
        q: { mk: 'Што ако снема интернет?', en: 'What if the internet goes down?' },
        a: { mk: 'Компјутер со SaldoDesk за Windows продава понатаму на „Брза продажба“. Масите ги делат сите уреди, па чекаат додека не се врати врската.', en: 'A computer with SaldoDesk for Windows keeps selling in Quick sale. The tables are shared by every device, so they wait until the connection is back.' },
      },
      {
        q: { mk: 'Се одземаат ли состојките на јадењата од залихата?', en: 'Do a dish’s ingredients come off the stock?' },
        a: { mk: 'Не, касата нема нормативи. Кафето и јадењата се продаваат без броење, а шишињата и лименките се одземаат од залихата.', en: 'No, there are no recipes. Coffee and dishes are sold without counting; bottles and cans come off the stock.' },
      },
      {
        q: { mk: 'Колку вработени можат да работат?', en: 'How many people can use it?' },
        a: { mk: 'Колку што дозволува планот: Основен 5, Стандард 10, Про 25. Секој со свој ПИН е еден корисник.', en: 'As many as the plan allows: Basic 5, Standard 10, Pro 25. Everyone with a PIN counts as one user.' },
      },
      {
        q: { mk: 'Како вежба нов вработен?', en: 'How does a new employee practise?' },
        a: { mk: 'Менаџерот вклучува „Обука“ на уредот. Вработениот вежба на „Брза продажба“: ништо не се печати и ништо не влегува во прометот. Маса за вежба отвора менаџерот.', en: 'A manager turns on Training on the device. The employee practises in Quick sale: nothing prints and nothing counts in the sales. A practice table is opened by the manager.' },
      },
    ],
  },
]

/** „Express или Express Plus?": one table, the same rows for both. true = has it, a text = how. */
export const TILL_TABLE: { row: T; kasa: boolean | T; kasa_plus: boolean | T }[] = [
  { row: { mk: 'Продажба со баркод и на допир', en: 'Selling by barcode and by touch' }, kasa: true, kasa_plus: true },
  { row: { mk: 'Готовина, картичка или двете', en: 'Cash, card or both' }, kasa: true, kasa_plus: true },
  { row: { mk: 'Фискална сметка и дневен извештај Z', en: 'Fiscal receipts and the daily Z report' }, kasa: true, kasa_plus: true },
  { row: { mk: 'Производи, цени и луѓе со ПИН', en: 'Products, prices and people with a PIN' }, kasa: true, kasa_plus: true },
  { row: { mk: 'Продажба без интернет, на Windows', en: 'Selling without the internet, on Windows' }, kasa: true, kasa_plus: { mk: 'Брза продажба', en: 'Quick sale' } },
  { row: { mk: 'Смени', en: 'Shifts' }, kasa: { mk: 'По избор', en: 'If you want them' }, kasa_plus: { mk: 'Од почеток', en: 'From the start' } },
  { row: { mk: 'Сали и маси', en: 'Rooms and tables' }, kasa: false, kasa_plus: true },
  { row: { mk: 'Кујна и шанк', en: 'Kitchen and bar' }, kasa: false, kasa_plus: true },
  { row: { mk: 'Поделена сметка на маса', en: 'A split table bill' }, kasa: false, kasa_plus: true },
]

export const TILL_WORDS: Record<Lang, {
  which: string; whichText: string; pick: (name: string) => string; inside: string; tasks: string; faq: string
  price: string; priceNote: (base: string) => string; tryIt: (name: string) => string; has: string; hasNot: string; perMonth: string; allOf: string; allOfLink: string
}> = {
  mk: {
    which: 'Express или Express Plus?',
    whichText: 'Доволен е еден. Express Plus има сè што има Express.',
    pick: (name) => `Изберете ${name} ако`,
    inside: 'Што има внатре',
    tasks: 'Чекор по чекор',
    faq: 'Прашања и одговори',
    price: 'Цена',
    priceNote: (base) => `Се додава на план, од Основен (${base}). Без ДДВ.`,
    tryIt: (name) => `Пробајте ${name}`,
    has: 'Има',
    hasNot: 'Нема',
    perMonth: 'месечно',
    allOf: 'Продажбата, производите, вработените и изгледот се исти како во Express.',
    allOfLink: 'Погледнете ги чекорите на Express',
  },
  en: {
    which: 'Express or Express Plus?',
    whichText: 'You need only one. Express Plus has everything in Express.',
    pick: (name) => `Choose ${name} if`,
    inside: 'What is inside',
    tasks: 'Step by step',
    faq: 'Questions and answers',
    price: 'Price',
    priceNote: (base) => `Added to a plan, from Basic (${base}). Without VAT.`,
    tryIt: (name) => `Try ${name}`,
    has: 'Yes',
    hasNot: 'No',
    perMonth: 'a month',
    allOf: 'Selling, products, people and the look are the same as in Express.',
    allOfLink: 'See the Express steps',
  },
}
