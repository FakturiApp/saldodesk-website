// SaldoDesk Express — the recorded steps of EXPRESS_AREAS (src/content/expressTasks.ts), one array
// per step, played in the demo market (record-express.mjs --till shop), which works without shifts.
// What they leave behind there: three real sales on the fiscal simulator, an X and the day's Z,
// shifts turned on and off again, and one new product. „x-vraboten" and „x-izgled" never press
// their last „Зачувај": the people and the look stay as they were.
//
// Words the app shows are written in Macedonian and swapped for the English recording by the
// recorder; `L` picks those that are not one of the app's words.
const LANG = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : 'mk'
const L = (mk, en) => (LANG === 'en' ? en : mk)
const DRY = process.argv.includes('--dry')
const NEW = `${L('Сок од боровинка 1 л', 'Blueberry juice 1 l')}${DRY ? ` ${String(Date.now()).slice(-4)}` : ''}`
// The product tile, not the receipt's line of the same name (that one comes first on the page).
const tile = (name) => `main button:has(span:text-is('${name}')) >> nth=-1`
const NAV = (label) => `header nav a:text-is('${label}')`
const DIALOG = '[role=dialog]'
const SEARCH = "main input[placeholder='Барај производ или скенирај']"
const PAY = "main button:text-is('Наплати')"
const PRINT = `${DIALOG} button:text-is('Печати фискална')`
const LEB = '5310000001071', MLEKO = '5310000001637', SOK = '5310000002269'
/** An empty till, whatever a broken run left in it. */
const EMPTY = [{ goto: '/kasa/prodazba' }, { wait: SEARCH }, { ifSees: "main button:text-is('Исчисти сè')", then: [{ click: "main button:text-is('Исчисти сè')" }, { click: `${DIALOG} button:text-is('Исчисти сè')` }, { pause: 400 }] }, { pause: 500 }]

export const FLOWS = {
  'x-skeniranje': {
    prep: [...EMPTY, { goto: '/kasa/smetki' }, { pause: 500 }],
    steps: [
      [{ click: NAV(L('Продажба', 'Sale')) }, { wait: SEARCH }, { pause: 600 }, { scan: LEB }, { pause: 700 }],
      [{ scan: MLEKO }, { scan: MLEKO }, { scan: SOK }, { pause: 600 }],
      [{ click: PAY }, { wait: PRINT }, { pause: 900 }],
      [{ click: `${DIALOG} button:has-text('500')`, aside: true }, { pause: 1300 }],
      [{ click: PRINT }, { pause: 2200 }],
    ],
  },
  'x-brza-prodazba': {
    prep: EMPTY,
    steps: [
      [{ click: tile('Пекара') }, { pause: 900 }],
      [{ click: tile('Бурек со сирење') }, { pause: 350 }, { click: tile('Бурек со сирење') }, { pause: 350 }, { click: tile('Ѓеврек') }, { pause: 900 }],
      [{ type: SEARCH, text: 'јогурт' }, { pause: 500 }, { click: tile('Јогурт 1 л') }, { pause: 900 }],
      [{ click: PAY }, { wait: PRINT }, { pause: 700 }, { click: `${DIALOG} [role=radio]:text-is('Картичка')` }, { pause: 1000 }],
      [{ click: PRINT }, { pause: 2200 }],
    ],
  },
  'x-den-izveshtaj': {
    prep: [{ goto: '/kasa/prodazba' }, { pause: 600 }],
    steps: [
      [{ click: NAV('Дневен извештај') }, { wait: "main button:text-is('Пресек (X)')" }, { pause: 700 }, { hover: "main :text-is('Вкупно')" }, { pause: 1300 }],
      [{ click: "main button:text-is('Пресек (X)')" }, { pause: 1800 }],
      [{ click: "main button:text-is('Дневен извештај (Z)')" }, { wait: `${DIALOG} button:text-is('Печати Z')` }, { pause: 1200 }],
      [{ click: `${DIALOG} button:text-is('Печати Z')` }, { pause: 2200 }],
    ],
  },
  'x-vkluci-smeni': {
    prep: [{ goto: '/kasa/den' }, { wait: "main button:text-is('Вклучи смени')" }, { pause: 600 }],
    steps: [
      [{ click: "main button:text-is('Вклучи смени')" }, { wait: `${DIALOG} button:text-is('${L('Отвори смена', 'Open shift')}')` }, { pause: 1200 }],
      [{ click: `${DIALOG} button:text-is('1')` }, { click: `${DIALOG} button:text-is('5')` }, { click: `${DIALOG} button:text-is('0')` }, { click: `${DIALOG} button:text-is('0')` }, { pause: 900 }],
      [{ click: `${DIALOG} button:text-is('${L('Отвори смена', 'Open shift')}')` }, { wait: "main button:text-is('Затвори смена')" }, { pause: 1600 }],
    ],
    api: 'shifts-off',
  },
  'x-nov-proizvod': {
    prep: [{ goto: '/kasa/upravuvanje' }, { pause: 800 }],
    steps: [
      [{ click: "main nav a:text-is('Производи и цени')" }, { wait: `main button:text-is('${L('+ Нов производ', '+ New product')}')` }, { pause: 800 }],
      [{ click: `main button:text-is('${L('+ Нов производ', '+ New product')}')` }, { wait: `${DIALOG} label:has-text('${L('Цена со ДДВ', 'Price incl. VAT')}') input` }, { pause: 700 }],
      [{ type: `${DIALOG} label:has-text('Име') input >> nth=0`, text: NEW }, { type: `${DIALOG} label:has-text('${L('Цена со ДДВ', 'Price incl. VAT')}') input`, text: '135' }, { pause: 700 }],
      [{ select: `${DIALOG} label:has-text('Категорија') select`, value: { label: 'Пијалаци' } }, { pause: 1100 }],
      [{ hover: `${DIALOG} [role=radiogroup][aria-label='${L('Се води залиха?', 'Is stock kept?')}'] [role=radio]:text-is('${L('Да', 'Yes')}')` }, { pause: 900 }, { type: `${DIALOG} label:has-text('Количина (на залиха сега)') input`, text: '24' }, { pause: 900 }],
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
    prep: [{ goto: '/kasa/prodazba' }, { pause: 600 }],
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
}
