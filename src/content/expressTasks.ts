// SaldoDesk Express, step by step (owner 07.12: „instructional videos like we have for main
// SaldoDesk but for SaldoDesk Express … each step by step … its own section"). The same shape
// as „Како работи": every step is ONE visible action with its own short video, recorded in the
// till by scripts/record-express.mjs from scripts/flows-express/express.mjs (one flow step per
// task step) into public/rec/<lang>/<id>/<n>.webm. The ids start with „x-", so they never meet
// the office's tasks. Shown on the Express page, area by area.
// `help`: the till's own guides on the wiki, as 'express/<slug>' (src/content/help/express/,
// the page /pomosh/express/<slug>/).
import type { Task } from './tasks/types'
import type { T } from './tasks/types'

export interface ExpressArea {
  id: string
  /** components/AppIcon.astro */
  icon: 'home' | 'product' | 'money' | 'trend' | 'gear' | 'store' | 'printer'
  title: T
  intro: T
  tasks: Task[]
}

export const EXPRESS_AREAS: ExpressArea[] = [
  {
    id: 'x-prodazba',
    icon: 'money',
    title: { mk: 'Продажба', en: 'Selling' },
    intro: {
      mk: 'Сметка со неколку допири: производ, наплата, фискална.',
      en: 'A sale in a few taps: product, payment, fiscal receipt.',
    },
    tasks: [
      {
        id: 'x-brza-prodazba',
        icon: 'cart',
        title: { mk: 'Брза продажба', en: 'A quick sale' },
        intro: {
          mk: 'Производите се копчиња во боја: допирате, наплаќате, фискалната се печати.',
          en: 'Products are coloured buttons: tap, take the payment, the fiscal receipt prints.',
        },
        steps: [
          { mk: 'Во горното мени допрете „Брза продажба“.', en: 'In the top menu, tap “Quick sale”.' },
          { mk: 'Допрете категорија, на пример „Топли напитоци“.', en: 'Tap a category, for example the hot drinks.' },
          { mk: 'Допрете производ. Секој допир додава уште еден.', en: 'Tap a product. Every tap adds one more.' },
          { mk: 'Допрете „Наплати“.', en: 'Tap “Charge”.' },
          { mk: 'Изберете брза банкнота. Кусурот се пресметува сам.', en: 'Pick a quick banknote. The change is worked out for you.' },
          { mk: 'Допрете „Печати фискална“. Сметката е готова.', en: 'Tap “Print the receipt”. The sale is done.' },
        ],
        help: ['express/brza-prodazba', 'express/naplata', 'express/popust-i-cena'],
      },
    ],
  },
  {
    id: 'x-masi',
    icon: 'store',
    title: { mk: 'Маси и кујна', en: 'Tables and kitchen' },
    intro: {
      mk: 'Келнерот нарачува на маса, кујната и шанкот ја гледаат веднаш, а масата се наплаќа на крај.',
      en: 'The waiter orders at a table, the kitchen and bar see it at once, and the table pays at the end.',
    },
    tasks: [
      {
        id: 'x-narachka-masa',
        icon: 'pin',
        title: { mk: 'Нарачка на маса', en: 'An order at a table' },
        intro: {
          mk: 'Салата е нацртана како што е. Допрете маса и нарачајте.',
          en: 'The room is drawn as it really is. Tap a table and order.',
        },
        steps: [
          { mk: 'Во „Маси“ допрете слободна маса.', en: 'In “Tables”, tap a free table.' },
          { mk: 'Допрете производи од менито. Се додаваат како ново.', en: 'Tap products from the menu. They are added as new.' },
          { mk: 'Допрете „Испрати“. Нарачката оди во кујната и шанкот.', en: 'Tap “Send”. The order goes to the kitchen and the bar.' },
          { mk: 'Масата сега е зафатена, со износот и минутите.', en: 'The table is now taken, with its total and minutes.' },
        ],
        help: ['express/masi-i-narachki', 'express/premesti-spoi-predaj'],
      },
      {
        id: 'x-kujna',
        icon: 'check',
        title: { mk: 'Екран за кујна и шанк', en: 'The kitchen and bar screen' },
        intro: {
          mk: 'Секоја нарачка е картичка; кога ќе доцни, станува жолта, па црвена.',
          en: 'Every order is a card; when it runs late it turns yellow, then red.',
        },
        steps: [
          { mk: 'Допрете „Кујна“. Секоја нарачка е картичка со масата.', en: 'Tap “Kitchen”. Every order is a card with its table.' },
          { mk: '„Кујна“ и „Шанк“ ги делат храната и пијалаците.', en: '“Kitchen” and “Bar” split the food from the drinks.' },
          { mk: 'Кога е подготвено, допрете „ГОТОВО“.', en: 'When it is ready, tap “DONE”.' },
          { mk: 'Во „Готови“ се завршените нарачки.', en: 'The finished orders are under “Done”.' },
        ],
        help: ['express/kujna-i-shank'],
      },
      {
        id: 'x-naplata-masa',
        icon: 'money',
        title: { mk: 'Наплата на маса', en: 'Paying for a table' },
        intro: {
          mk: 'Масата се наплаќа одеднаш, во готовина или со картичка.',
          en: 'The table pays at once, in cash or by card.',
        },
        steps: [
          { mk: 'Во „Маси“ допрете зафатена маса.', en: 'In “Tables”, tap a taken table.' },
          { mk: 'Допрете „Наплати“. Се плаќа сè или само дел, со попуст ако треба.', en: 'Tap “Charge”. Pay for everything or only some items, with a discount if needed.' },
          { mk: 'Допрете „Наплати“ со износот.', en: 'Tap “Charge” with the amount.' },
          { mk: 'Изберете „Картичка“.', en: 'Choose “Card”.' },
          { mk: 'Допрете „Печати фискална“. Масата пак е слободна.', en: 'Tap “Print the receipt”. The table is free again.' },
        ],
        help: ['express/naplata-na-masa', 'express/naplata'],
      },
    ],
  },
  {
    id: 'x-smena',
    icon: 'trend',
    title: { mk: 'Смена', en: 'The shift' },
    intro: {
      mk: 'Почетна готовина, влог и подигање, пресек и затворање, секое со својот износ.',
      en: 'Opening cash, cash in and out, the X report and closing, each with its amount.',
    },
    tasks: [
      {
        id: 'x-smena-presek',
        icon: 'history',
        title: { mk: 'Смена, влог и пресек', en: 'Shift, cash in and X report' },
        intro: {
          mk: 'Во секое време се гледа колку пари треба да има во касата.',
          en: 'At any moment you see how much money the till should hold.',
        },
        steps: [
          { mk: 'Допрете „Смена“. Горе е готовината и продажбата.', en: 'Tap “Shift”. The cash and the sales are at the top.' },
          { mk: 'Допрете „Влог во каса“ и внесете износ.', en: 'Tap “Put cash in” and enter an amount.' },
          { mk: 'Допрете „Во ред“. „Треба да има“ веднаш се менува.', en: 'Tap “OK”. “Should be in the drawer” changes at once.' },
          { mk: '„Затвори смена“ бара да ја изброите готовината.', en: '“Close the shift” asks you to count the cash.' },
        ],
        help: ['express/smena', 'express/den-i-izveshtai'],
      },
    ],
  },
  {
    id: 'x-upravuvanje',
    icon: 'product',
    title: { mk: 'Управување', en: 'Management' },
    intro: {
      mk: 'Производите, цените и луѓето, на истиот таблет или на телефонот на сопственикот.',
      en: 'Products, prices and people, on the same tablet or on the owner\'s phone.',
    },
    tasks: [
      {
        id: 'x-nov-proizvod',
        icon: 'cart',
        title: { mk: 'Нов производ', en: 'A new product' },
        intro: {
          mk: 'Име, цена и категорија, и производот веднаш е копче на касата.',
          en: 'A name, a price and a category, and the product is a button on the till at once.',
        },
        steps: [
          { mk: 'Во „Управување“ допрете „Производи и цени“.', en: 'In “Manage”, tap “Products and prices”.' },
          { mk: 'Допрете „+ Нов производ“.', en: 'Tap “+ New product”.' },
          { mk: 'Внесете име и цена со ДДВ.', en: 'Enter the name and the price with VAT.' },
          { mk: 'Изберете категорија. Од неа ја зема бојата.', en: 'Choose a category. The button takes its colour.' },
          { mk: '„Се води залиха?“: Не, чајот се прави на место. Шишињата и лименките се Да.', en: '“Is stock kept?”: No, tea is made on the spot. Bottles and cans are Yes.' },
          { mk: 'Допрете „Зачувај“.', en: 'Tap “Save”.' },
        ],
        help: ['express/proizvodi-i-ceni', 'express/meni-i-kategorii'],
      },
      {
        id: 'x-vraboten',
        icon: 'users',
        title: { mk: 'Вработен со ПИН', en: 'An employee with a PIN' },
        intro: {
          mk: 'Секој има свое име и ПИН, па секоја сметка се знае кој ја направил.',
          en: 'Everyone has their own name and PIN, so every sale shows who made it.',
        },
        steps: [
          { mk: 'Во „Управување“ допрете „Луѓе“.', en: 'In “Manage”, tap “People”.' },
          { mk: 'Допрете „+ Додај човек“.', en: 'Tap “+ Add a person”.' },
          { mk: 'Внесете име и презиме.', en: 'Enter the full name.' },
          { mk: 'Изберете што работи, на пример „Шеф на смена“.', en: 'Choose what they do, for example “Shift lead”.' },
          { mk: 'Внесете ПИН од 4 до 6 бројки и зачувајте.', en: 'Enter a PIN of 4 to 6 digits and save.' },
        ],
        help: ['express/lugje-i-pin', 'express/navigacija'],
      },
    ],
  },
  {
    id: 'x-podesuvanja-del',
    icon: 'gear',
    title: { mk: 'Подесувања', en: 'Settings' },
    intro: {
      mk: 'Сè на едно место, под ⚙ горе десно: фирмата, изгледот, масите, уредите и профилот.',
      en: 'Everything in one place, under ⚙ at the top right: the company, the look, the tables, devices and profile.',
    },
    tasks: [
      {
        id: 'x-podesuvanja',
        icon: 'shield',
        title: { mk: 'Каде е што во подесувањата', en: 'Finding your way in Settings' },
        intro: {
          mk: 'Секој ги гледа своите делови; менаџерот и сопственикот гледаат повеќе.',
          en: 'Everyone sees their own parts; the manager and the owner see more.',
        },
        steps: [
          { mk: 'Допрете ⚙ „Подесувања“ горе десно.', en: 'Tap ⚙ “Settings” at the top right.' },
          { mk: 'Деловите се во групи: фирма, продажба, уреди, вие.', en: 'The parts are in groups: company, selling, devices, you.' },
          { mk: 'Допрете „Податоци за фирмата“.', en: 'Tap “Company details”.' },
          { mk: 'Допрете „Овој уред“ и изберете тема.', en: 'Tap “This device” and choose a theme.' },
        ],
        help: ['express/podesuvanja', 'express/ured-i-pechatach'],
      },
      {
        id: 'x-izgled',
        icon: 'printer',
        title: { mk: 'Бои и изглед на копчињата', en: 'Button colours and look' },
        intro: {
          mk: 'Бледи, силни или полни бои, облик и големина; прегледот се менува веднаш.',
          en: 'Soft, strong or solid colours, shape and size; the preview follows at once.',
        },
        steps: [
          { mk: 'Во „Подесувања“ допрете „Изглед на касата“.', en: 'In “Settings”, tap “The till\'s look”.' },
          { mk: 'Кај „Јачина на боите“ пробајте „Силни“, па „Полни“: прегледот горе се менува веднаш.', en: 'Under “Colour strength”, try “Strong”, then “Solid”: the preview above changes at once.' },
          { mk: 'Изберете облик на копчињата, на пример „Многу заоблени“.', en: 'Choose the button shape, for example “Very rounded”.' },
          { mk: 'Допрете „Зачувај“ и касата го добива новиот изглед.', en: 'Tap “Save” and the till takes the new look.' },
        ],
        help: ['express/izgled-na-kopchinjata'],
      },
      {
        id: 'x-raspored',
        icon: 'pin',
        title: { mk: 'Распоред на масите', en: 'The table layout' },
        intro: {
          mk: 'Маси со слики, во боја, ставени точно каде што стојат во салата или на терасата.',
          en: 'Pictured tables in colour, placed exactly where they stand in the room or on the terrace.',
        },
        steps: [
          { mk: 'Во „Подесувања“ допрете „Маси“.', en: 'In “Settings”, tap “Tables”.' },
          { mk: 'Изберете боја за новите маси.', en: 'Choose a colour for the new tables.' },
          { mk: 'Повлечете слика од маса на точното место.', en: 'Drag a table picture to the exact spot.' },
          { mk: 'Сменете облик или столици со сликите десно.', en: 'Change the shape or the chairs with the pictures on the right.' },
          { mk: 'Повлечете го кругчето во аголот за поголема маса.', en: 'Drag the dot in the corner for a bigger table.' },
          { mk: '„Зачувај“ го зачувува распоредот за келнерите.', en: '“Save” keeps the layout for the waiters.' },
        ],
        help: ['express/raspored-na-masi'],
      },
    ],
  },
]

export const EXPRESS_TASKS: Task[] = EXPRESS_AREAS.flatMap((a) => a.tasks)
