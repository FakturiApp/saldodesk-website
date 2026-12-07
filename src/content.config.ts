// The wiki (Помош): the app's help articles, copied in by scripts/sync-help.mjs, and their
// English translations (src/content/help-en/, kept here; translate again when the
// Macedonian article changes).
// 07.12: SaldoDesk Express, the till, has its own guide: help/express/ (copied by
// `node scripts/sync-help.mjs --express` from the app's docs/help/express/mk) and its English
// translations in help-en/express/. The office's collections read only their own folder's
// files (`*.md`), so the two never mix.
import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const schema = z.object({
  title: z.string(),
  topic: z.string(),
  module: z.string().nullable().optional(),
  top: z.boolean().optional(),
  related: z.array(z.string()).default([]),
  screens: z.array(z.string()).optional(),
  refusals: z.array(z.string()).optional(),
  // SaldoDesk Express: the article's place in its topic, extra search words, café only.
  order: z.number().optional(),
  keywords: z.array(z.string()).optional(),
  cafe: z.boolean().optional(),
})

const help = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/help' }), schema })
const helpEn = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/help-en' }), schema })

const helpExpress = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/help/express' }), schema })
const helpExpressEn = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/help-en/express' }), schema })

export const collections = { help, helpEn, helpExpress, helpExpressEn }
