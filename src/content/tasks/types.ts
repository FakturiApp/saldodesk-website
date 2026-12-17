// A task of „Како работи": one thing a person does in the app, in steps. EVERY STEP IS ONE
// VISIBLE ACTION (owner 2026-11-26: each step has its own short video) — written with the app's
// own button names, short, in plain Macedonian and English. The steps match the task's flow in
// scripts/flows/<area>.mjs one for one; the videos are public/rec/<lang>/<task id>/<n>.webm.

import type { Lang } from '../../i18n/ui'
import type { ModKey } from '../site'

export type T = Record<Lang, string>

/** The icons in components/Icon.astro. */
export type TaskIcon = 'doc' | 'users' | 'money' | 'warehouse' | 'shield' | 'globe' | 'cart' | 'leaf' | 'wrench'
  | 'printer' | 'store' | 'lock' | 'pin' | 'history' | 'check' | 'arrow' | 'chart' | 'columns' | 'receipt'

export interface Task {
  /** Latin slug, unique across all areas (it is the page anchor and the video folder). */
  id: string
  icon: TaskIcon
  /** 2–4 words. */
  title: T
  /** One sentence: what it is for. ≤ 20 words. */
  intro: T
  /** 3–6 steps, each ONE visible action, ≤ 14 words. */
  steps: T[]
  /** The module it needs, when that module is not in every package (and the area does not
   *  already say so). The badge's words come from site.ts `moduleBadge`, like Цени's. */
  module?: ModKey
  /** 1–3 wiki slugs (src/content/help/<slug>.md) to read more. */
  help: string[]
}

