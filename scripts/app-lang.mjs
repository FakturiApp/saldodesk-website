// The app shows the language and the theme saved in the signed-in person's preferences (`lang`,
// `theme` — what „Мој профил" sets), not the browser's. For an English picture or recording the
// scripts set the language through the app's own preferences API, and put it back after; every
// picture and recording is in the DARK theme (owner 07.12: dark is the default of all our apps),
// set the same way.

/** Sets one of the signed-in person's preferences; returns what it was (undefined = none). */
export async function setAppPref(page, key, value) {
  return page.evaluate(async ([key, value]) => {
    const get = await fetch('/api/preferences', { credentials: 'include' })
    if (!get.ok) throw new Error(`preferences: ${get.status}`)
    const prefs = (await get.json()).data ?? {}
    const before = prefs[key]
    const data = { ...prefs }
    if (value === undefined || value === null) delete data[key]
    else data[key] = value
    const put = await fetch('/api/preferences', {
      method: 'PUT', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data }),
    })
    if (!put.ok) throw new Error(`preferences: ${put.status} ${await put.text()}`)
    return before
  }, [key, value])
}

/** Sets the signed-in person's language; returns what it was (undefined = the company's). */
export const setAppLang = (page, lang) => setAppPref(page, 'lang', lang)
/** Sets the signed-in person's theme ('dark' for every recording); returns what it was. */
export const setAppTheme = (page, theme) => setAppPref(page, 'theme', theme)
