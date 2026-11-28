// The road from the website into the app (owner 2026-11-28), walked on a phone:
// „Пробајте" → the new-company form (with e-mail) → the program; „Најава" while signed in →
// straight in; from the English site, both doors in English. Needs the audit app with
// SIGNUP_MODE=open (mobile-audit-backend/-frontend) and a website built against it
// (website-to-audit-app, :4322) — see .claude/launch.json. Every line it prints should say true.
// Each run opens one more throwaway company in data/mobile-audit.db.
import { open, settle, shot } from './audit-lib.mjs'
const SITE = 'http://localhost:4322', APP = 'http://localhost:5170'
const log = (...a) => console.log(...a)
const { browser, ctx, page, problems } = await open('iphone')
// 1. the website's „Пробајте"
await page.goto(SITE + '/mk/'); await settle(page)
const tryHref = await page.locator('a[data-section="hero"]').getAttribute('href')
log('Пробајте href:', tryHref)
await page.locator('a[data-section="hero"]').click()
await page.waitForSelector('form', { timeout: 30000 }); await settle(page)
log('after Пробајте:', page.url(), '| title:', await page.locator('h1, h2').first().innerText())
log('signup form has email:', await page.locator('#em').count() === 1)
await shot(page, 'e2e-1-signup-form')
// 2. open a company
const stamp = Date.now().toString().slice(-6)
await page.fill('#co', 'Тест Фирма ' + stamp)
await page.fill('#fn', 'Ана Тест')
await page.fill('#em', `ana${stamp}@test.mk`)
await page.fill('#un', 'ana' + stamp)
await page.fill('#pw', 'тајна-лозинка-1')
await page.fill('#rp', 'тајна-лозинка-1')
await page.getByRole('button', { name: 'Отвори ја фирмата' }).click()
await page.waitForSelector('input[type=checkbox]', { timeout: 30000 })
await shot(page, 'e2e-2-recovery')
await page.locator('input[type=checkbox]').first().check()
await page.getByRole('button', { name: 'Влези во апликацијата' }).click()
await settle(page, 1200)
await shot(page, 'e2e-3-company-step')
const finish = page.getByRole('button', { name: /Продолжи|Заврши|Прескокни|Влези/ }).last()
if (await finish.count()) { await finish.click(); await settle(page, 1500) }
log('in the app:', await page.locator('.bm-bottom-nav').count() === 1, '| url:', page.url())
await shot(page, 'e2e-4-in-app')
// 3. back on the site, „Најава" while signed in → straight into the app
await page.goto(SITE + '/mk/'); await settle(page)
await page.locator('[data-menu-open]').click(); await page.waitForTimeout(400)
await page.locator('#site-menu a', { hasText: 'Најава' }).click()
await page.waitForSelector('header[data-app-chrome], input[type=password]', { timeout: 30000 }); await settle(page)
log('Најава while signed in → app:', await page.locator('.bm-bottom-nav').count() === 1, '| url:', page.url())
// 4. a fresh browser, English site: Пробајте in English, Најава → login form
const b2 = await open('iphone'); const p2 = b2.page
await p2.goto(SITE + '/en/'); await settle(p2)
await p2.locator('a[data-section="hero"]').click()
await p2.waitForSelector('form', { timeout: 30000 }); await settle(p2)
log('EN Пробајте → form title:', await p2.locator('h1, h2').first().innerText(), '| url:', p2.url())
await p2.goto(SITE + '/en/'); await settle(p2)
await p2.locator('[data-menu-open]').click(); await p2.waitForTimeout(400)
await p2.locator('#site-menu a', { hasText: 'Log in' }).click()
await p2.waitForSelector('input[type=password]', { timeout: 30000 }); await settle(p2)
log('EN Најава signed out → login form:', await p2.locator('input[type=password]').count() === 1, '| button:', await p2.locator('button[type=submit]').innerText())
await shot(p2, 'e2e-5-en-login')
log('problems:', problems, b2.problems)
await b2.browser.close(); await browser.close()
