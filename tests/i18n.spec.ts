import { expect, test } from '@playwright/test'
import { collectProblems, openPage, pageIds, setup, type Lang } from './helpers'

const download: Record<Lang, string> = { en: 'Download now', tr: 'Hemen indir', ru: 'Скачать сейчас', de: 'Jetzt herunterladen' }

for (const lang of ['en', 'tr', 'ru', 'de'] as Lang[]) {
  test(`language ${lang}: store page text, no overflow on any page at 390px`, async ({ page }) => {
    await setup(page, { lang })
    const problems = collectProblems(page)
    const ids = await pageIds(page)
    await page.setViewportSize({ width: 390, height: 900 })
    await openPage(page, 'store-badges')
    await expect(page.locator('main')).toContainText(download[lang])
    expect(await page.evaluate(() => document.documentElement.lang)).toBe(lang)
    const overflowing: string[] = []
    for (const id of ids) {
      await openPage(page, id)
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) overflowing.push(id)
    }
    expect(overflowing).toEqual([])
    expect(problems).toEqual([])
  })
}

test('language selector switches the site', async ({ page }) => {
  await setup(page)
  await page.setViewportSize({ width: 1440, height: 900 })
  await openPage(page, 'store-badges')
  await page.getByRole('combobox', { name: 'Language' }).click()
  await page.getByRole('option', { name: 'Türkçe' }).click()
  await expect(page.locator('main')).toContainText('Hemen indir')
})

// Every string that goes through the translator must have a row in the dictionary.
// Demo content and code samples are English on purpose and never reach the translator.
for (const lang of ['tr', 'ru', 'de'] as const) {
  test(`language ${lang}: no page shows a string without a translation`, async ({ page }) => {
    await setup(page, { lang })
    const ids = await pageIds(page)
    for (const id of ids) await openPage(page, id)
    const missing = await page.evaluate(() => [...((window as unknown as { __missingI18n?: Set<string> }).__missingI18n ?? [])])
    expect(missing).toEqual([])
  })
}
