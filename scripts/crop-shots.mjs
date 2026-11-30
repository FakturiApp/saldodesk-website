// Crops the home page hero picture (public/shots/), and the crops Функции needs, out of the wiki's pictures
// (public/help-img/, taken inside the app on the made-up „Кони Копи ДООЕЛ" by shoot-app.mjs).
// Run again after `npm run shoot`:  node scripts/crop-shots.mjs
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const from = (f) => path.join(root, 'public/help-img', f)
const to = (f) => path.join(root, 'public/shots', f)

// top / height in source pixels. The other pages use the wiki's pictures as they are; these
// crops leave out what the site does not sell yet (the Brother tab, the fiscal-devices tab).
const SHOTS = [
  { out: 'pochetna.webp', src: 'general-pochetna.webp', top: 0, height: 1440 },
  // The home page's hero (review 2026-11-30): an invoice being written, with the stock, the cost
  // and the last price paid under its line — the program's point in one picture. The home
  // screen shot it replaced showed mostly the half-done „Почетни чекори 3 од 5".
  { out: 'faktura.webp', src: 'faktura-izdaj.webp', top: 380, height: 1440 },
  { out: 'ddv.webp', src: 'vat-ddv04.webp', top: 480, height: 1300 },
  { out: 'vchitaj.webp', src: 'settings-vchitaj.webp', top: 580, height: 430 },
]

// Each crop in Macedonian, and in English when the English picture has been taken
// (public/help-img/en/ → public/shots/en/).
import { existsSync } from 'node:fs'
for (const lang of ['', 'en']) {
  await mkdir(to(lang), { recursive: true })
  for (const s of SHOTS) {
    const src = from(path.join(lang, s.src))
    if (!existsSync(src)) continue
    const img = sharp(src)
    const { width } = await img.metadata()
    const out = to(path.join(lang, s.out))
    await img
      .extract({ left: 0, top: s.top, width, height: s.height })
      .resize({ width: 1600 })
      .webp({ quality: 82 })
      .toFile(out)
    const m = await sharp(out).metadata()
    console.log(path.join(lang, s.out), `${m.width}x${m.height}`)
  }
}

// The picture a shared link shows (Facebook, Viber, LinkedIn): 1200x630, the size they all draw
// whole, as JPEG (some apps do not read WebP). The same invoice as the hero (review 2026-11-30:
// every page shared the home screen shot, with its setup checklist).
await mkdir(path.join(root, 'public/og'), { recursive: true })
for (const lang of ['mk', 'en']) {
  const src = from(path.join(lang === 'mk' ? '' : lang, 'faktura-izdaj.webp'))
  if (!existsSync(src)) continue
  const out = path.join(root, 'public/og', `${lang}.jpg`)
  await sharp(src)
    .extract({ left: 0, top: 380, width: 2560, height: 1344 })
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'top' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(out)
  console.log(`og/${lang}.jpg 1200x630`)
}
