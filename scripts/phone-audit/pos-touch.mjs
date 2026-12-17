// One-off: how the app feels on a counter touch screen (café / shop till).
// Opens the app at common POS touch-screen sizes as a TOUCH device (no mouse),
// and measures every visible control's size against a finger (44 px minimum).
import path from 'node:path'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { APP_DIR, APP, SHOTS, settle } from './audit-lib.mjs'
const { chromium } = createRequire(path.join(APP_DIR, 'frontend', 'package.json'))('playwright-core')

// LOGIN_FILE picks the account (default: the audit copy's); read-only — nothing is clicked or saved.
async function login(page) {
  const txt = readFileSync(path.join(APP_DIR, 'data', process.env.LOGIN_FILE ?? 'mobile-audit-login.txt'), 'utf8')
  const get = (k) => (txt.match(new RegExp(`^${k}:[ 	]*(.+)$`, 'm')) ?? [])[1]?.trim()
  await page.goto(APP + '/')
  await page.waitForSelector('input[type=password], header[data-app-chrome], [data-kasa]', { timeout: 30000 })
  if (await page.locator('input[type=password]').count()) {
    await page.locator('input:not([type=password])').first().fill(get('username'))
    await page.locator('input[type=password]').fill(get('password'))
    await page.locator('button[type=submit]').click()
    await page.waitForSelector('header[data-app-chrome], [data-kasa]', { timeout: 30000 })
    await settle(page, 1200)
  }
}

const POS = {
  'pos-15in-4x3': { width: 1024, height: 768 },   // classic 15" resistive/capacitive till
  'pos-15.6in-hd': { width: 1366, height: 768 },  // cheap 15.6" all-in-one
  'pos-15.6in-fhd-android': { width: 1280, height: 720 }, // Sunmi/Android 15.6" 1920x1080 @1.5
  'tablet-10in': { width: 800, height: 1280 },    // Android tablet on a stand (portrait)
}
const ROUTES = (process.env.ROUTES ?? '/dokumenti/nova-fiskalna,/dokumenti,/').split(',')

const browser = await chromium.launch({ headless: true, executablePath: process.env.SHOTS_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
for (const [name, viewport] of Object.entries(POS)) {
  const ctx = await browser.newContext({ viewport, hasTouch: true, isMobile: false, colorScheme: 'light', locale: 'mk-MK' })
  const page = await ctx.newPage()
  await login(page)
  for (const r of ROUTES) {
    await page.goto(APP + r); await settle(page, 1500)
    const res = await page.evaluate(() => {
      const els = [...document.querySelectorAll('button, a[href], input:not([type=hidden]), select, [role=button], [role=tab], [role=checkbox]')]
      const vis = els.filter((e) => { const b = e.getBoundingClientRect(), cs = getComputedStyle(e); return b.width > 0 && b.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && b.top < innerHeight && b.bottom > 0 })
      const hs = vis.map((e) => Math.round(Math.min(e.getBoundingClientRect().height, e.getBoundingClientRect().width)))
      const small = vis.filter((e) => { const b = e.getBoundingClientRect(); return Math.min(b.width, b.height) < 44 })
      const tiny = vis.filter((e) => { const b = e.getBoundingClientRect(); return Math.min(b.width, b.height) < 32 })
      const sorted = [...hs].sort((a, b) => a - b)
      const fs = getComputedStyle(document.body).fontSize
      const sample = tiny.slice(0, 8).map((e) => `${(e.innerText || e.getAttribute('aria-label') || e.getAttribute('title') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 30)} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`)
      return { total: vis.length, under44: small.length, under32: tiny.length, median: sorted[Math.floor(sorted.length / 2)], fs, sample, scrollW: document.documentElement.scrollWidth }
    })
    console.log(`${name} ${viewport.width}x${viewport.height} ${r}: ${res.total} controls, ${res.under44} under 44px (${res.under32} under 32px), median ${res.median}px, body ${res.fs}, pageW ${res.scrollW}`)
    console.log('   tiny e.g.: ' + res.sample.join(' | '))
    await page.screenshot({ path: path.join(SHOTS, `pos-${name}-${r.replace(/\W+/g, '_') || 'home'}.png`) })
  }
  await ctx.close()
}
await browser.close()
