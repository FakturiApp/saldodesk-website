// SaldoDesk Express, step by step (owner 07.12: „instructional videos like we have for main
// SaldoDesk but for SaldoDesk Express … each step by step … its own section"). The same shape
// as „Како работи": every step is ONE visible action with its own short video, recorded in the
// till by scripts/record-express.mjs from scripts/flows-express/shop.mjs and cafe.mjs (one flow step per
// task step) into public/rec/<lang>/<id>/<n>.webm. The ids start with „x-", so they never meet
// the office's tasks. Two lists since 17.12: EXPRESS_AREAS, played in a shop, and PLUS_AREAS,
// played in a café: only what Express Plus has over Express (tills.ts puts each in its part).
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
        id: 'x-skeniranje',
        icon: 'receipt',
        title: { mk: 'Продажба со скенер', en: 'Selling with a scanner' },
        intro: {
          mk: 'Скенирајте, без да допирате ништо пред тоа. Истиот производ пак, и количината расте.',
          en: 'Just scan, with nothing to tap first. Scan the same product again and the quantity grows.',
        },
        steps: [
          { mk: 'Отворете „Продажба“ и скенирајте го првиот производ.', en: 'Open “Sale” and scan the first product.' },
          { mk: 'Скенирајте ги другите. Истиот производ двапати е количина 2.', en: 'Scan the rest. The same product twice makes a quantity of 2.' },
          { mk: 'Допрете „Наплати“.', en: 'Tap “Charge”.' },
          { mk: 'Изберете банкнота. Кусурот се пресметува сам.', en: 'Pick a banknote. The change is worked out for you.' },
          { mk: 'Допрете „Печати фискална“. Касата е готова за следниот купувач.', en: 'Tap “Print the receipt”. The till is ready for the next customer.' },
        ],
        help: ['express/brza-prodazba', 'express/naplata'],
      },
      {
        id: 'x-brza-prodazba',
        icon: 'cart',
        title: { mk: 'Продажба на допир', en: 'Selling by touch' },
        intro: {
          mk: 'Производите се копчиња во боја: допирате, наплаќате, фискалната се печати.',
          en: 'Products are coloured buttons: tap, take the payment, the fiscal receipt prints.',
        },
        steps: [
          { mk: 'Допрете категорија, на пример „Пекара“.', en: 'Tap a category, for example the bakery.' },
          { mk: 'Допрете производ. Секој допир додава уште еден.', en: 'Tap a product. Every tap adds one more.' },
          { mk: 'Или напишете дел од името и изберете.', en: 'Or type part of the name and choose.' },
          { mk: 'Допрете „Наплати“ и изберете „Картичка“.', en: 'Tap “Charge” and choose “Card”.' },
          { mk: 'Допрете „Печати фискална“. Сметката е готова.', en: 'Tap “Print the receipt”. The sale is done.' },
        ],
        help: ['express/brza-prodazba', 'express/naplata', 'express/popust-i-cena'],
      },
    ],
  },
  {
    id: 'x-den',
    icon: 'trend',
    title: { mk: 'Крај на денот', en: 'The end of the day' },
    intro: {
      mk: 'Прометот на еден екран и извештајот Z, со смени или без нив.',
      en: 'The sales on one screen and the Z report, with shifts or without them.',
    },
    tasks: [
      {
        id: 'x-den-izveshtaj',
        icon: 'chart',
        title: { mk: 'Дневен извештај (Z)', en: 'The daily report (Z)' },
        intro: {
          mk: 'Навечер гледате колку е наплатено и го печатите дневниот извештај.',
          en: 'In the evening you see what came in and print the daily report.',
        },
        steps: [
          { mk: 'Допрете „Дневен извештај“. Тука се сметките и прометот за денес.', en: 'Tap “Daily report”. Here are today’s receipts and sales.' },
          { mk: '„Пресек (X)“ го печати прометот до сега. Ништо не се затвора.', en: '“X report” prints the sales so far. Nothing is closed.' },
          { mk: 'На крајот на денот допрете „Дневен извештај (Z)“.', en: 'At the end of the day, tap “Daily report (Z)”.' },
          { mk: 'Потврдете со „Печати Z“. Денот е затворен.', en: 'Confirm with “Print the Z”. The day is closed.' },
        ],
        help: ['express/dneven-izveshtaj', 'express/den-i-izveshtai'],
      },
      {
        id: 'x-vkluci-smeni',
        icon: 'history',
        title: { mk: 'Вклучи смени', en: 'Turn on shifts' },
        intro: {
          mk: 'Повеќе луѓе на иста каса? Со смени се знае колку готовина треба да има.',
          en: 'Several people on one till? With shifts you know how much cash there should be.',
        },
        steps: [
          { mk: 'Во „Дневен извештај“ допрете „Вклучи смени“.', en: 'In “Daily report”, tap “Turn on shifts”.' },
          { mk: 'Внесете колку готовина има во фиоката.', en: 'Enter how much cash is in the drawer.' },
          { mk: 'Допрете „Отвори смена“. Готово, може да се продава.', en: 'Tap “Open shift”. Done, you can sell.' },
        ],
        help: ['express/smena', 'express/dneven-izveshtaj'],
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
          { mk: '„Се води залиха?“: Да за сè што се брои на полица. Внесете колку има сега.', en: '“Is stock kept?”: Yes for what you count on a shelf. Enter how many there are.' },
          { mk: 'Допрете „Зачувај“.', en: 'Tap “Save”.' },
        ],
        help: ['express/proizvodi-i-ceni', 'express/meni-i-kategorii'],
      },
      {
        id: 'x-vraboten',
        icon: 'users',
        title: { mk: 'Вработен со ПИН', en: 'An employee with a PIN' },
        intro: {
          mk: 'Секој има свое име и ПИН, па за секоја сметка се знае кој ја направил.',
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
      mk: 'Сè на едно место, под ⚙ горе десно: фирмата, изгледот, уредите и профилот.',
      en: 'Everything in one place, under ⚙ at the top right: the company, the look, devices and profile.',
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
    ],
  },
]

/** What Express Plus has over Express (its part says the rest is the same). */
export const PLUS_AREAS: ExpressArea[] = [
  {
    id: 'x-masi',
    icon: 'store',
    title: { mk: 'Маси и кујна', en: 'Tables and kitchen' },
    intro: {
      mk: 'Келнерот нарачува на маса, кујната и шанкот ја гледаат веднаш, а масата се наплаќа на крајот.',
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
      {
        id: 'x-podelena-smetka',
        icon: 'columns',
        title: { mk: 'Секој си плаќа', en: 'Everyone pays their own' },
        intro: {
          mk: 'Допирате само што плаќа едниот гостин. Другото останува на масата.',
          en: 'Tap only what one guest pays for. The rest stays on the table.',
        },
        steps: [
          { mk: 'Отворете ја масата и допрете „Наплати“.', en: 'Open the table and tap “Charge”.' },
          { mk: 'Изберете „Избери ставки“.', en: 'Choose “Pick items”.' },
          { mk: 'Допрете ги ставките на гостинот. Износот се пресметува сам.', en: 'Tap the guest’s items. The amount is worked out for you.' },
          { mk: 'Наплатете. Платеното останува посивено на масата.', en: 'Take the payment. What is paid stays greyed on the table.' },
        ],
        help: ['express/naplata-na-masa', 'express/premesti-spoi-predaj'],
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
        title: { mk: 'Смена и влог во каса', en: 'The shift and cash in' },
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
    id: 'x-sala',
    icon: 'gear',
    title: { mk: 'Вашата сала', en: 'Your room' },
    intro: {
      mk: 'Масите се цртаат еднаш, точно како што стојат.',
      en: 'You draw the tables once, exactly as they stand.',
    },
    tasks: [
      {
        id: 'x-raspored',
        icon: 'pin',
        title: { mk: 'Распоред на масите', en: 'The table layout' },
        intro: {
          mk: 'Маси со слики, ставени точно каде што стојат во салата или на терасата.',
          en: 'Pictured tables, placed exactly where they stand in the room or on the terrace.',
        },
        steps: [
          { mk: 'Во „Подесувања“ допрете „Приказ и распоред на масите“.', en: 'In “Settings”, tap “Table display and layout”.' },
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

export const EXPRESS_TASKS: Task[] = [...EXPRESS_AREAS, ...PLUS_AREAS].flatMap((a) => a.tasks)
