// The pictures of the SaldoDesk Express page (owner 07.12): real screens of the till,
// taken in the till's own local test company (a café with made-up tables and products),
// never real books. Only localhost. The login is read from the app repo's local login file
// and never printed.
//
// Usage (the till running: `kasa-backend` + `kasa-frontend` in .claude/launch.json):
//   node scripts/shoot-express.mjs [--lang mk|en]
//   EXPRESS_URL (default http://localhost:5190) · SHOTS_APP (default ../Business_M-kasa)
//   SHOTS_CHROME (default the Chrome on this PC)
import { mkdirSync, readFileSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const APP = path.resolve(root, process.env.SHOTS_APP ?? '../Business_M-kasa')
const BASE = process.env.EXPRESS_URL ?? 'http://localhost:5190'
const CHROME = process.env.SHOTS_CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const LANG = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : 'mk'
const OUT = path.join(root, 'public', 'shots', ...(LANG === 'mk' ? [] : [LANG]))
const fail = (m) => { console.error(`shoot-express — ${m}`); process.exit(1) }
if (!['mk', 'en'].includes(LANG)) fail('--lang mk | en')
if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(BASE)) fail('only a localhost till')

// The café test company's block in the login file (the „Complete card" sign-up of 04.12).
const loginFile = path.join(APP, 'data', 'kasa-demo.credentials.txt')
if (!existsSync(loginFile)) fail('no data/kasa-demo.credentials.txt in the app repo')
const blocks = readFileSync(loginFile, 'utf8').split(/\n(?=#)/)
const block = blocks.find((b) => /Complete card/.test(b))
if (!block) fail('no „Complete card" block in the login file')
const login = Object.fromEntries(block.split('\n').filter((l) => /^(username|password):/.test(l)).map((l) => [l.split(':')[0], l.slice(l.indexOf(':') + 1).trim()]))
if (!login.username || !login.password) fail('the block has no username/password')

const require = createRequire(path.join(APP, 'frontend', 'package.json'))
const { chromium } = require('playwright-core')

const W = 1440, H = 900
const browser = await chromium.launch({ executablePath: CHROME, headless: true })
const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, locale: LANG === 'mk' ? 'mk-MK' : 'en-GB', colorScheme: 'dark' })
await context.addInitScript((lang) => {
  try { localStorage.setItem('bm:lang', lang); localStorage.setItem('bm:theme:last', 'dark'); localStorage.setItem('bm:theme', 'dark') } catch { /* first paint only */ }
}, LANG)
const page = await context.newPage()
mkdirSync(OUT, { recursive: true })

try {
  await page.goto(`${BASE}/login`)
  await page.locator('#user').fill(login.username)
  await page.locator('#pass').fill(login.password)
  await page.keyboard.press('Enter')
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 15000 })

  // Language and theme through the account's own preferences (put back at the end). The theme is
  // dark: the default of all our apps, and of every picture of them (owner 07.12).
  const before = await page.evaluate(async ({ lang }) => {
    const prefs = (await (await fetch('/api/preferences', { credentials: 'include' })).json()).data ?? {}
    const was = { lang: prefs.lang, theme: prefs.theme }
    await fetch('/api/preferences', { method: 'PUT', credentials: 'include', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: { ...prefs, lang, theme: 'dark' } }) })
    return was
  }, { lang: LANG })

  // This browser is the café's till: its printer, sound off, not training.
  const stage = await page.evaluate(async () => {
    const j = async (m, u, b) => {
      const r = await fetch(u, { method: m, credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined })
      return r.status === 204 ? null : r.json()
    }
    const me = await j('GET', '/api/me')
    const dev = (await j('GET', '/api/fiscal/devices')).find((d) => d.is_active)
    localStorage.setItem(`saldodesk.kasa.device.${me.tenant_id}`, JSON.stringify({ fiscalDeviceId: dev?.id ?? null, role: 'till', locked: false, training: false, sound: false }))
    // a few busy tables, sent to the kitchen and the bar, so the plan and the kitchen have life
    const cat = await j('GET', '/api/kasa/catalog')
    const id = (n) => cat.products.find((p) => p.name === n)?.id
    const floor = await j('GET', '/api/kasa/floor')
    const state = await j('GET', '/api/kasa/floor/state')
    const busy = new Map((state?.tables ?? []).filter((t) => t.bill_id).map((t) => [t.table_id, t.bill_id]))
    const tables = floor.rooms[0].tables
    const orders = [
      [tables[1], [['Капучино', '2'], ['Колач', '2']]],
      [tables[4], [['Бургер', '2'], ['Кока-кола', '2']]],
      [tables[6], [['Вранец (чаша)', '3'], ['Бургер', '1']]],
    ]
    let billId = null
    for (const [t, lines] of orders) {
      if (!t) continue
      if (busy.has(t.id)) { billId ??= busy.get(t.id); continue }
      const b = await j('POST', '/api/kasa/bills', { table_id: t.id })
      const withLines = await j('POST', `/api/kasa/bills/${b.id}/lines`, { version: b.version,
        lines: lines.filter(([n]) => id(n)).map(([n, q]) => ({ product_id: id(n), qty: q })) })
      await j('POST', `/api/kasa/bills/${b.id}/send`)
      billId ??= withLines.id
    }
    return { billId }
  })

  const shot = async (name, url, prep) => {
    await page.goto(`${BASE}${url}`)
    await page.waitForLoadState('networkidle').catch(() => {})
    await page.waitForTimeout(800)
    if (prep) await prep()
    await page.waitForTimeout(400)
    const png = await page.screenshot({ type: 'png' })
    await sharp(png).webp({ quality: 84 }).toFile(path.join(OUT, `${name}.webp`))
    console.log(`  ${LANG}/${name}.webp`)
  }

  await shot('express-prodazba', '/kasa/prodazba', async () => {
    for (const n of ['Капучино', 'Капучино', 'Колач', 'Минерална вода']) {
      const dlg = page.locator('div[class*="z-[70]"]')
      if (await dlg.count()) { await page.screenshot({ path: path.join(OUT, '_debug.png') }); throw new Error('a dialog covers the till: ' + (await dlg.first().innerText()).slice(0, 120)) }
      await page.getByRole('button', { name: new RegExp(`^${n}`) }).first().click()
      await page.waitForTimeout(700)
    }
  })
  await shot('express-masi', '/kasa/masi')
  if (stage.billId) await shot('express-smetka', `/kasa/masa/${stage.billId}`)
  await shot('express-kujna', '/kasa/kujna')
  await shot('express-raspored', '/kasa/upravuvanje/masi', async () => {
    // a table picked, so its own settings show beside the plan
    await page.locator('button').filter({ hasText: /^13$/ }).first().click()
  })
  // Подесувања (07.12: its own pages under ⚙): the till's look, with its live preview.
  await shot('express-podesuvanja', '/kasa/podesuvanja/izgled')
  await shot('express-upatstvo', '/kasa/pomos')

  // the till's cart and the account's language and theme as they were
  await page.goto(`${BASE}/kasa/prodazba`)
  await page.evaluate(async (was) => {
    for (const k of Object.keys(localStorage)) if (k.includes('kasa') && k.includes('cart')) localStorage.removeItem(k)
    const prefs = (await (await fetch('/api/preferences', { credentials: 'include' })).json()).data ?? {}
    const data = { ...prefs }
    for (const k of ['lang', 'theme']) { if (was[k] === undefined) delete data[k]; else data[k] = was[k] }
    await fetch('/api/preferences', { method: 'PUT', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data }) })
  }, before)
} finally {
  await browser.close()
}
