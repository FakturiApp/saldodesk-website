// SaldoDesk Express Plus — the recorded steps of PLUS_AREAS (src/content/expressTasks.ts), one array
// per step, played in the demo café (record-express.mjs --till cafe).
// What they leave behind there: „x-naplata-masa" and „x-podelena-smetka" make real sales on the
// fiscal simulator; every table a flow opens is paid off camera afterwards; „x-smena-presek" puts
// 1.000 into the open shift; „x-raspored" never presses „Зачувај".
//
// Words the app shows are written in Macedonian and swapped for the English recording by the
// recorder; table names with a number in them are not one of the app's words, so `L` picks them.
const LANG = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : 'mk'
const L = (mk, en) => (LANG === 'en' ? en : mk)
const DRY = process.argv.includes('--dry')
// The product tile, not the bill line of the same name (that one comes first on the page).
const tile = (name) => `main button:has(span:text-is('${name}')) >> nth=-1`
// A taken table's name goes on (what is sent, whether it is ready), so only its start is asked.
const table = (n, free) => `main button[aria-label^='${L(`Маса ${n}, ${free ? 'слободна' : 'зафатена'}`, `Table ${n}, ${free ? 'free' : 'taken'}`)}']`
const NAV = (label) => `header nav a:text-is('${label}')`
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
  'x-narachka-masa': {
    prep: [...FREE(1), ...FREE(4), { pause: 600 }],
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
  'x-podelena-smetka': {
    prep: [
      ...FREE(2), { click: table(2, true) }, { wait: "main input[placeholder='Барај производ или скенирај']" },
      { click: tile('Бургер') }, { click: tile('Палачинка') }, { click: tile('Кока-кола') }, { click: tile('Лимонада') }, { click: SEND }, { pause: 900 }, { goto: '/kasa/masi' }, { wait: table(2, false) }, { pause: 600 },
    ],
    steps: [
      [{ click: table(2, false) }, { wait: "main button:text-is('Наплати')" }, { pause: 700 }, { click: "main button:text-is('Наплати')" }, { wait: `${DIALOG} button:has-text('Наплати')` }, { pause: 900 }],
      [{ click: `${DIALOG} [role=radio]:text-is('Избери ставки')` }, { pause: 1000 }],
      [{ click: `${DIALOG} button:has-text('Бургер')` }, { pause: 500 }, { click: `${DIALOG} button:has-text('Кока-кола')` }, { pause: 1100 }],
      [{ click: `${DIALOG} button:has-text('Наплати')` }, { wait: `${DIALOG} button:text-is('Печати фискална')` }, { pause: 500 }, { click: `${DIALOG} [role=radio]:text-is('Картичка')` }, { pause: 400 }, { click: `${DIALOG} button:text-is('Печати фискална')` }, { pause: 1800 }],
    ],
    after: FREE(2),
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
  'x-raspored': {
    prep: [{ goto: '/kasa/podesuvanja' }, { pause: 800 }],
    steps: [
      [{ click: "main nav a:text-is('Приказ и распоред на масите')" }, { wait: 'main [data-room-canvas]' }, { pause: 900 }, { hover: "main button:text-is('Нова просторија')" }, { scroll: 420 }, { pause: 700 }],
      [{ drag: "main button[aria-label^='Тркалезна'] >> nth=1", to: 'main [data-room-canvas]', at: [0.04, 0.86] }, { pause: 1200 }],
      [{ ifSees: "main [data-room-canvas] :text-is('14')", then: [{ click: "main [data-room-canvas] :text-is('14')" }] }, { pause: 500 }, { click: "main aside [role=radiogroup][aria-label='Облик'] [role=radio]:has-text('Овална')" }, { pause: 900 },
        { click: "main aside [role=radiogroup][aria-label='Столици'] [role=radio]:has-text('Фотељи')" }, { pause: 1000 }],
      [{ drag: 'main [data-resize]', by: [56, 0] }, { pause: 1200 }],
      [{ hover: "main button:text-is('Зачувај') >> nth=0" }, { pause: 1500 }],
    ],
  },
}
