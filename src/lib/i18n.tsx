import { Fragment, type ReactNode } from 'react'
import { rows } from '@/lib/i18n-dict'
import { useSettings, type Lang } from '@/lib/settings'

export type { Lang }
export const LANGS: { id: Lang; label: string; short: string }[] = [
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'tr', label: 'Türkçe', short: 'TR' },
  { id: 'ru', label: 'Русский', short: 'RU' },
  { id: 'de', label: 'Deutsch', short: 'DE' },
]

const index: Record<Exclude<Lang, 'en'>, Record<string, string>> = { tr: {}, ru: {}, de: {} }
for (const [en, tr, ru, de] of rows) { index.tr[en] = tr; index.ru[en] = ru; index.de[en] = de }

/** Translate an English string. {name} placeholders are filled from vars. Unknown strings stay English. */
export function translate(lang: Lang, s: string, vars?: Record<string, string>) {
  let out = lang === 'en' ? s : index[lang][s] ?? s
  // Remember strings that reached the translator without a row, so a test can list them.
  if (lang !== 'en' && index[lang][s] === undefined && s.trim() && /[A-Za-z]{3}/.test(s)) {
    const w = window as unknown as { __missingI18n?: Set<string> }
    ;(w.__missingI18n ??= new Set()).add(s)
  }
  if (vars) for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(v)
  return out
}

export function useT() {
  const { lang } = useSettings()
  return (s: string, vars?: Record<string, string>) => translate(lang, s, vars)
}

/** Renders a translated string where <c>text</c> becomes inline code. */
export function Rich({ s, vars }: { s: string; vars?: Record<string, string> }) {
  const t = useT()
  const parts = t(s, vars).split(/(<c>.*?<\/c>)/g)
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p.startsWith('<c>') ? <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-[0.8rem]">{p.slice(3, -4)}</code> : (p as ReactNode)}</Fragment>
      ))}
    </>
  )
}
