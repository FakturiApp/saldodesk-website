# saldodesk.mk — the SaldoDesk marketing website

A static site (Astro 7 + Tailwind 4) in Macedonian and English (Albanian comes later). It shares nothing
at runtime with the app (`app.saldodesk.mk`); it only links into it.

This repository holds only the website: its code, texts, pictures and videos, and the tools that
make them. Internal notes do not belong here.

## Run it

```
npm install
npm run dev        # http://localhost:4321  (the font check: /dev/fonts/, dev only)
npm run build      # static output in dist/
```

## A repository of its own

The site builds from this repository alone: `npm ci && npm run build` (Node 24, `.nvmrc`), and
`.github/workflows/build.yml` does the same on every push. Only optional maintenance
scripts read the app's repository, checked out beside this one (`../Business_M-main`):

- `npm run sync:help` copies the app's help articles into `src/content/help/`;
- `npm run shoot` takes the wiki's pictures from a running app on the fictional company
  (`-- --lang en` for the English ones, into `public/help-img/en/`);
- `npm run record` records the tasks in `scripts/flows/` (`-- --lang en` for English,
  `-- --dry` to test them, `-- --only id1,id2` for some);
- `node scripts/record-express.mjs` does the same for the till (`scripts/flows-express/`);
- `node scripts/check-tasks.mjs` checks that every step has its words and its recording flow.

The app runs from this repo's `.claude/launch.json`: `app-shots-backend` (the throwaway picture
database `data/website-shots.db`) and, on Windows, `app-copy-frontend` (port 5160, made by
`node scripts/app-copy.mjs`); the scripts use port 5160 unless `SHOTS_URL` says otherwise. Run `node scripts/clean-demo-data.mjs`
once on a fresh picture database before shooting.

Their output is committed, so nobody who only builds the site needs the app.

## Where things are

| Path | What |
|---|---|
| `src/i18n/ui.ts` | Shared words (mk / en), the page list, the top-bar tabs, the app's URLs |
| `src/content/site.ts` | The words of Почетна, Цени, Контакт and the page intros; the plans, the modules and their prices |
| `src/content/areas.ts` | „Како работи": the app's 12 areas, each a real screen with numbered spots, and the ids of its tasks |
| `src/content/tasks/*.ts` | The tasks (about 45), one file per area: title, intro, steps (each one visible action), guides |
| `scripts/flows/*.mjs` | The recording of each task, step by step — `npm run record` turns it into one short video per step |
| `src/content/tills.ts` + `src/components/TillPart.astro` | Express and Express Plus on „Како работи": what each is, its film, its questions and answers |
| `src/content/expressTasks.ts`, `scripts/flows-express/` | The till's 14 step guides: `shop.mjs` for Express, `cafe.mjs` for what Express Plus adds |
| `src/content/moduleFilms.ts` + `public/video/` | One film per module. A film shows only when its file is in `public/video/`, so a film the owner has not approved stays out |
| `src/content/help/` + `scripts/sync-help.mjs` | The wiki in Macedonian — COPIED from the app repo (`-- --express` for the till's guide), never edited here; what is left out and why is in `scripts/help-skip.mjs` |
| `src/content/help-en/` | The wiki in English — translated here; translate an article again when its mk copy changes |
| `scripts/shoot-app.mjs` → `public/help-img/` | The app pictures, taken inside the app on the made-up company |
| `scripts/crop-shots.mjs` → `public/shots/` | The home page's hero picture, cropped from a wiki picture |
| `scripts/clean-demo-data.mjs` | Makes the made-up company fit for pictures: Brother → Kyocera/Epson/Dymo, Brother + fiscal modules off (data only) |
| `scripts/record-app.mjs` → `public/rec/<lang>/<task>/<n>.webm` | One video per step (cursor + click ripple), `src/data/rec.json`; `--dry` tests the steps without recording |
| `scripts/app-copy.mjs` → `.app-copy/` | A throwaway copy of the app's screens that works on Windows (the app has `serialImport.ts` and `SerialImport.tsx`, which Windows cannot tell apart; the copy renames one) |
| `src/layouts/Base.astro` | `<head>` (title, hreflang, canonical), header, footer |
| `src/pages/[lang]/` | Почетна, Како работи, Цени, Помош, Контакт, legal shells — per language |

## Rules

- **Nothing invented.** A value the owner has not supplied (company details, contacts, legal texts)
  is a `<Todo>`: drawn in yellow with a dashed border, and marked `data-todo` so the pre-launch
  check refuses it: `npm run build && npm run check:launch` (it also refuses a `robots.txt` that
  still blocks indexing, and a build with no sitemap). It is not in CI — until launch it fails.
- **Short, plain words** (owner 2026-11-26): no slogans, no translated idioms.
- **No third-party requests.** Fonts are self-hosted, and there are no external scripts.
- **`robots.txt` blocks indexing** until launch. The sitemap (`src/pages/sitemap.xml.ts`) is built
  already; at launch robots.txt gets `Allow: /` and `Sitemap: https://saldodesk.mk/sitemap.xml`.
- **Which plan has what, and every price, is said in ONE place**: `PACKS` and `MODULES` in `src/content/site.ts`. Цени, the
  badges on „Како работи" and on every wiki article all read it (`moduleBadge`); move a module by
  editing its `in` list (review 2026-11-30: three lists had drifted apart).
- **The offer is a promise the app must keep.** `OFFER_CONFIRMED` in `src/content/site.ts` stays
  `false` until the owner has checked each claim in `OFFER_CLAIMS` against the app; until then every
  page carries a marker and `npm run check:launch` refuses the build, listing the claims.

## Status

- **W0–W2b (2026-11-16):** shell, themes, the first pages, the wiki.
- **2026-11-26 (owner):** a simple site in plain Macedonian and English. Tabs: Почетна (a short
  overview), **Како работи** (the app's 12 areas: a real screen with numbered spots, then 45 tasks
  whose every step has its own short video), Цени, Помош (the app's guides, also in English), Контакт.
  Real pictures from the app on the made-up company. Albanian is off until a native speaker
  writes it.
- **2026-12-17 (owner):** plans Основен / Стандард / Про (600 / 1.200 / 1.800), modules on top; the
  till is two modules, Express (300) and Express Plus (600), each with its own part and film.
- **Open:** contact and company details, legal texts (`<Todo>`s); SEO/analytics/
  accessibility pass and a staging deploy.
