// The module films on „Како работи" (owner 10.12: a demo film for every module, like Express's).
// Each film sits in the part of the app it belongs to (areas.ts `id`), after that part's tasks.
// A film is shown only when its file is in public/video at build time (`<file>-mk.mp4`, with
// `<file>-mk.jpg` as the poster and `<file>-mk.vtt` / `<file>-en.vtt` as subtitles), so the page
// never offers a film the owner has not approved yet. The films are in Macedonian; the English
// page plays them with English subtitles. The module's name and badge come from site.ts, like
// Цени's; no price is ever written here.

import type { Lang } from '../i18n/ui'
import type { ModKey } from './site'

export interface ModuleFilm {
  /** The module (site.ts MODULES): its name and badge. */
  key: ModKey
  /** The files' name in public/video. */
  file: string
  /** The part of „Како работи" the film sits in (areas.ts). */
  area: string
  /** What the film shows, in a sentence or two. */
  caption: Record<Lang, string>
}

export const MODULE_FILMS: ModuleFilm[] = [
  {
    key: 'service', file: 'service', area: 'servis',
    caption: {
      mk: 'Нов прием на машина, работата и деловите во поправка, затворање на налогот со готова фактура, сервис на терен и приговори со рок. Вистинскиот сервис, на измислена фирма за копири.',
      en: 'A machine taken in, the work and parts during the repair, the order closed with a ready invoice, field service and complaints with a deadline. The real service module, in a made-up copier firm.',
    },
  },
  {
    key: 'warehouse', file: 'warehouse', area: 'proizvodi',
    caption: {
      mk: 'Залиха по магацин, минимална залиха за секој магацин, продавницата бара стока од централниот магацин, машините по сериски број и тонерите за секоја машина.',
      en: 'Stock by warehouse, a minimum stock for each warehouse, the shop asking the central warehouse for goods, machines by serial number and the toners for each machine.',
    },
  },
  {
    key: 'purchasing', file: 'purchasing', area: 'proizvodi',
    caption: {
      mk: 'Минимална залиха и основен добавувач кај производот, екранот Ниска залиха и листата за нарачка по добавувач, отпечатена и означена како нарачана.',
      en: 'A minimum stock and a main supplier on the product, the Low stock screen and the order list by supplier, printed and marked as ordered.',
    },
  },
  {
    key: 'finance', file: 'finance', area: 'plakjanja',
    caption: {
      mk: 'Кредитен лимит кај купувачот, фактура над лимитот што останува нацрт, лимит кон добавувач и потсетувања по е-пошта за купувачите што доцнат.',
      en: 'A credit limit on the customer, an invoice over the limit that stays a draft, a limit towards a supplier and e-mail reminders for customers who pay late.',
    },
  },
  {
    key: 'analysis', file: 'analysis', area: 'izveshtai',
    caption: {
      mk: 'Промет и добивка по месец со споредба со лани, два периоди еден до друг, нови и изгубени купувачи и бавните производи со парите што стојат во нив.',
      en: 'Sales and profit by month compared with last year, two periods side by side, new and lost customers, and the slow sellers with the money tied up in them.',
    },
  },
  {
    key: 'recurring', file: 'recurring', area: 'dokumenti',
    caption: {
      mk: 'Нов профил за месечна фактура со автоматско издавање, „Изврши сега“ за фактура пред рокот и новата фактура меѓу документите.',
      en: 'A new profile for a monthly invoice with automatic issuing, “Run now” for an invoice before its date, and the new invoice among the documents.',
    },
  },
  {
    key: 'rentals', file: 'rentals', area: 'iznajmuvanje',
    caption: {
      mk: 'Прегледот на машините и кириите, читање на броило за еден месец и фактурирањето на месецот со еден клик, по една фактура за секој клиент.',
      en: 'The overview of machines and rent, a meter reading for one month and the month billed in one click, one invoice for each client.',
    },
  },
]

export const FILM_TEXT: Record<Lang, { heading: (name: string) => string; langNote: string; track: string }> = {
  mk: { heading: (name) => `Филм: ${name}`, langNote: '', track: 'Македонски' },
  en: { heading: (name) => `Film: ${name}`, langNote: 'The film is in Macedonian, with English subtitles.', track: 'English' },
}
