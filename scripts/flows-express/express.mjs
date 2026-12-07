// SaldoDesk Express — the recorded steps; one array per step of each task in
// src/content/expressTasks.ts. Played in the café TEST company only (record-express.mjs checks).
// What they leave behind there: „x-brza-prodazba" and „x-naplata-masa" make real sales on the
// fiscal simulator (as a real till would, they are the point of the videos); „x-narachka-masa"
// opens table 4 and pays it off camera afterwards (and „x-naplata-masa" pays the one it opens itself);
// „x-smena-presek" puts 1.000 into the open shift. „x-nov-proizvod" adds a product. „x-vraboten",
// „x-izgled" and „x-raspored" never press their last „Зачувај": they only point at it, so the
// people, the look and the plan stay as they were.
//
// Words the app shows are written in Macedonian and swapped for the English recording by the
// recorder; table names with a number in them are not one of the app's words, so `L` picks them.
const LANG = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : 'mk'
const L = (mk, en) => (LANG === 'en' ? en : mk)
const DRY = process.argv.includes('--dry')
const NEW = `${L('Чај од нане', 'Mint tea')}${DRY ? ` ${String(Date.now()).slice(-4)}` : ''}`
// The product tile, not the bill line of the same name (that one comes first on the page).
const tile = (name) => `main button:has(span:text-is('${name}')) >> nth=-1`
const table = (n, free) => `main button[aria-label='${L(`Маса ${n}, ${free ? 'слободна' : 'зафатена'}`, `Table ${n}, ${free ? 'free' : 'taken'}`)}']`
const NAV = (label) => `header nav a:text-is('${label}')`
const SET_NAV = (label) => `main nav a:text-is('${label}')`
const DIALOG = '[role=dialog]'
const SEND = `main button:has-text('${L('Испрати', 'Send')}')`
// Off camera: table n is made free — if it is taken (a flow's own order, or one an earlier,
// broken run left), what is not sent yet is sent, and the table is paid by card.
const FREE = (n) => [
  { goto: '/kasa/masi' },
  { ifSees: table(n, false), then: [
    { click: table(n, false) }, { ifSees: SEND, then: [{ click: SEND }, { pause: 900 }] },
    { wait: "main button:text-is('Наплати')" }, { click: "main button:text-is('Наплати')" },
    { click: `${DIALOG} button:has-text('Наплати')` }, { click: `${DIALOG} [role=radio]:text-is('Картичка')` },
    { click: `${DIALOG} button:text-is('Печати фискална')` }, { pause: 1500 }, { goto: '/kasa/masi' },
  ] },
  { wait: table(n, true) },
]

export const FLOWS = {
  'x-brza-prodazba': {
    prep: [{ goto: '/kasa/masi' }, { pause: 600 }],
    steps: [
      [{ click: NAV('Брза продажба') }, { wait: "main input[placeholder='Барај производ или скенирај']" }, { pause: 700 }],
      [{ click: tile('Топли напитоци') }, { pause: 900 }],
      [{ click: tile('Капучино') }, { pause: 350 }, { click: tile('Капучино') }, { pause: 350 }, { click: tile('Еспресо') }, { pause: 900 }],
      [{ click: "main button:text-is('Наплати')" }, { wait: `${DIALOG} button:text-is('Печати фискална')` }, { pause: 900 }],
      [{ click: `${DIALOG} button:has-text('500')`, aside: true }, { pause: 1300 }],
      [{ click: `${DIALOG} button:text-is('Печати фискална')` }, { pause: 2200 }],
    ],
  },
  'x-narachka-masa': {
    prep: [...FREE(4), { pause: 600 }],
    steps: [
      [{ click: table(4, true) }, { wait: "main input[placeholder='Барај производ или скенирај']" }, { pause: 900 }],
      [{ click: tile('Бургер') }, { pause: 400 }, { click: tile('Кока-кола') }, { pause: 400 }, { click: tile('Кока-кола') }, { pause: 1000 }],
      [{ click: SEND }, { pause: 1500 }],
      [{ goto: '/kasa/masi' }, { wait: table(4, false) }, { hover: table(4, false) }, { pause: 1600 }],
    ],
    after: FREE(4),
  },
  'x-kujna': {
    prep: [{ goto: '/kasa/masi' }, { pause: 600 }],
    steps: [
      [{ click: NAV('Кујна') }, { wait: "main button:text-is('ГОТОВО')" }, { hover: "main button:text-is('ГОТОВО') >> nth=0" }, { pause: 1200 }],
      [{ click: `main [role=radio]:text-is('${L('Шанк', 'Bar')}')` }, { pause: 1100 }, { click: "main [role=radio]:text-is('Кујна')" }, { pause: 900 }],
      [{ click: "main button:text-is('ГОТОВО') >> nth=-1" }, { pause: 1300 }],
      [{ click: "main [role=radio]:text-is('Готови')" }, { pause: 1500 }],
    ],
  },
  'x-naplata-masa': {
    // Its own table: table 6 gets an order first, sent to the bar, off camera.
    prep: [
      ...FREE(6), { click: table(6, true) }, { wait: "main input[placeholder='Барај производ или скенирај']" },
      { click: tile('Капучино') }, { click: tile('Колач') }, { click: SEND }, { pause: 900 }, { goto: '/kasa/masi' }, { wait: table(6, false) }, { pause: 600 },
    ],
    steps: [
      [{ click: table(6, false) }, { wait: "main button:text-is('Наплати')" }, { pause: 1000 }],
      [{ click: "main button:text-is('Наплати')" }, { wait: `${DIALOG} button:has-text('Наплати')` }, { pause: 500 }, { hover: `${DIALOG} :text-is('Избери ставки')` }, { pause: 1300 }],
      [{ click: `${DIALOG} button:has-text('Наплати')` }, { wait: `${DIALOG} button:text-is('Печати фискална')` }, { pause: 900 }],
      [{ click: `${DIALOG} [role=radio]:text-is('Картичка')` }, { pause: 1200 }],
      [{ click: `${DIALOG} button:text-is('Печати фискална')` }, { pause: 1200 }, { goto: '/kasa/masi' }, { wait: table(6, true) }, { hover: table(6, true) }, { pause: 1300 }],
    ],
  },
  'x-smena-presek': {
    prep: [{ goto: '/kasa/masi' }, { pause: 600 }],
    steps: [
      [{ click: NAV('Смена') }, { wait: "main button:text-is('Влог во каса')" }, { pause: 1300 }],
      [{ click: "main button:text-is('Влог во каса')" }, { wait: `${DIALOG} button:text-is('Во ред')` }, { pause: 400 },
        { click: `${DIALOG} button:text-is('1')` }, { click: `${DIALOG} button:text-is('0')` }, { click: `${DIALOG} button:text-is('0')` }, { click: `${DIALOG} button:text-is('0')` }, { pause: 800 }],
      [{ click: `${DIALOG} button:text-is('Во ред')` }, { pause: 900 }, { hover: "main :text-is('Треба да има')" }, { pause: 1300 }],
      [{ hover: "main button:text-is('Затвори смена')" }, { pause: 1500 }],
    ],
  },
  'x-nov-proizvod': {
    prep: [{ goto: '/kasa/upravuvanje' }, { pause: 800 }],
    steps: [
      [{ click: "main nav a:text-is('Производи и цени')" }, { wait: `main button:text-is('${L('+ Нов производ', '+ New product')}')` }, { pause: 800 }],
      [{ click: `main button:text-is('${L('+ Нов производ', '+ New product')}')` }, { wait: `${DIALOG} label:has-text('${L('Цена со ДДВ', 'Price incl. VAT')}') input` }, { pause: 700 }],
      [{ type: `${DIALOG} label:has-text('Име') input >> nth=0`, text: NEW }, { type: `${DIALOG} label:has-text('${L('Цена со ДДВ', 'Price incl. VAT')}') input`, text: '90' }, { pause: 700 }],
      [{ select: `${DIALOG} label:has-text('Категорија') select`, value: { label: 'Топли напитоци' } }, { pause: 1100 }],
      // „Се води залиха?" (07.12): a café's new item starts at Не — a tea is made, not counted.
      [{ hover: `${DIALOG} [role=radiogroup][aria-label='${L('Се води залиха?', 'Is stock kept?')}'] [role=radio]:text-is('${L('Не', 'No')}')` }, { pause: 1600 }],
      [{ click: `${DIALOG} button:text-is('Зачувај')` }, { pause: 1300 }],
    ],
  },
  'x-vraboten': {
    prep: [{ goto: '/kasa/upravuvanje' }, { pause: 800 }],
    steps: [
      [{ click: "main nav a:text-is('Луѓе')" }, { wait: "main button:has-text('Додај човек')" }, { pause: 900 }],
      [{ click: "main button:has-text('Додај човек')" }, { wait: `${DIALOG} label:has-text('${L('Име и презиме', 'Full name')}') input` }, { pause: 700 }],
      [{ type: `${DIALOG} label:has-text('${L('Име и презиме', 'Full name')}') input`, text: L('Марко Стојанов', 'Marko Stojanov') }, { pause: 700 }],
      [{ click: `${DIALOG} button:has-text('Шеф на смена')` }, { pause: 1100 }],
      [{ type: `${DIALOG} label:has-text('ПИН') input`, text: '4821' }, { pause: 500 }, { hover: `${DIALOG} button:text-is('Зачувај')` }, { pause: 1500 }],
    ],
  },
  'x-podesuvanja': {
    prep: [{ goto: '/kasa/masi' }, { pause: 600 }],
    steps: [
      [{ click: "header a[href='/kasa/podesuvanja']" }, { wait: `main a:has-text('${L('Податоци за фирмата', 'Company details')}')` }, { pause: 1000 }],
      [{ hover: "main h2:text-is('Продажба и изглед')", on: true }, { pause: 600 }, { scroll: 320 }, { hover: "main h2:text-is('Вие и помош')", on: true }, { pause: 900 }],
      [{ click: `main nav a:text-is('${L('Податоци за фирмата', 'Company details')}')` }, { wait: "main label:has-text('Име на фирмата') input" }, { pause: 1300 }],
      [{ click: "main nav a:text-is('Овој уред')" }, { wait: "main [role=radio]:text-is('Темна')" }, { pause: 500 },
        // Point at the other theme, then choose „Темна“: every video stays dark (owner 07.12).
        { hover: `main [role=radio]:text-is('${L('Светла', 'Light')}')` }, { pause: 900 }, { click: "main [role=radio]:text-is('Темна')" }, { pause: 1300 }],
    ],
  },
  'x-izgled': {
    prep: [{ goto: '/kasa/podesuvanja' }, { pause: 800 }],
    steps: [
      [{ click: `main nav a:text-is("${L('Изглед на касата', "The till's look")}")` }, { wait: "main [role=radio]:text-is('Полни')" }, { pause: 1000 }],
      [{ click: "main [role=radio]:text-is('Силни')" }, { pause: 300 }, { scroll: -600 }, { pause: 1300 },
        { scroll: 600 }, { pause: 300 }, { click: "main [role=radio]:text-is('Полни')" }, { pause: 300 }, { scroll: -600 }, { pause: 1300 }],
      [{ click: "main [role=radio]:text-is('Многу заоблени')" }, { pause: 500 }, { scroll: -600 }, { pause: 1300 }],
      [{ hover: "button:text-is('Зачувај')" }, { pause: 1500 }],
    ],
  },
  'x-raspored': {
    prep: [{ goto: '/kasa/podesuvanja' }, { pause: 800 }],
    steps: [
      [{ click: "main nav a:text-is('Маси')" }, { wait: "main [role=radiogroup][aria-label='Боја за новите маси']" }, { scroll: 260 }, { pause: 900 }],
      [{ click: "main [role=radiogroup][aria-label='Боја за новите маси'] [role=radio][aria-label='Сина']" }, { pause: 1100 }],
      [{ scroll: 250 }, { pause: 500 }, { drag: "main button[aria-label^='Тркалезна'] >> nth=1", to: 'main [data-room-canvas]', at: [0.04, 0.86] }, { pause: 1200 }],
      [{ click: "main aside [role=radiogroup][aria-label='Облик'] [role=radio]:has-text('Овална')" }, { pause: 900 },
        { click: "main aside [role=radiogroup][aria-label='Столици'] [role=radio]:has-text('Фотељи')" }, { pause: 1000 }],
      [{ drag: 'main [data-resize]', by: [56, 0] }, { pause: 1200 }],
      [{ hover: "main button:text-is('Зачувај') >> nth=0" }, { pause: 1500 }],
    ],
  },
}
