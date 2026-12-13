import type { Page } from '@playwright/test'

import { defaultTheme, themes as themeList, type Theme } from '../src/themes.generated'

export type { Theme }
/** Every theme of the kit. Tests loop over this, so a new theme is tested without touching them. */
export const themes: Theme[] = themeList.map((t) => t.id)
export type Lang = 'en' | 'tr' | 'ru' | 'de'

/** Sets theme, mode and language before the app loads. */
export async function setup(page: Page, o: { theme?: Theme; lang?: Lang; mode?: 'light' | 'dark' } = {}) {
  await page.addInitScript(({ theme, lang, mode }) => {
    try {
      localStorage.setItem('legends-theme', theme)
      localStorage.setItem('legends-lang', lang)
      localStorage.setItem('legends-mode', mode)
    } catch { /* ignore */ }
  }, { theme: o.theme ?? defaultTheme, lang: o.lang ?? 'en', mode: o.mode ?? 'light' })
}

/** Every page id from the sidebar, read from the live site so new pages are picked up on their own. */
export async function pageIds(page: Page): Promise<string[]> {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.waitForSelector('aside a[href^="#/"]')
  const hrefs = await page.$$eval('aside a[href^="#/"]', (as) => as.map((a) => a.getAttribute('href') as string))
  return [...new Set(hrefs.map((h) => h.slice(2)).filter(Boolean))]
}

export async function openPage(page: Page, id: string) {
  await page.goto(`/#/${id}`)
  await page.waitForSelector('main h1')
  await page.waitForTimeout(150)
}

/** console messages that are real problems (network failures for external fonts are not). */
export function collectProblems(page: Page) {
  const problems: string[] = []
  page.on('console', (m) => {
    if ((m.type() === 'error' || m.type() === 'warning') && !/Failed to load resource|ERR_|fonts\.g/.test(m.text())) problems.push(m.text())
  })
  page.on('pageerror', (e) => problems.push(String(e)))
  return problems
}
