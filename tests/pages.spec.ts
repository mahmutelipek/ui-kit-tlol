import { expect, test } from '@playwright/test'
import { collectProblems, openPage, pageIds, setup, type Theme, themes } from './helpers'

// Every page, both themes, three widths: no console errors, no horizontal overflow.
for (const theme of themes) {
  for (const width of [1440, 820, 390]) {
    test(`all pages open cleanly: ${theme} ${width}px`, async ({ page }) => {
      await setup(page, { theme })
      const problems = collectProblems(page)
      const ids = await pageIds(page)
      expect(ids.length).toBeGreaterThan(50)
      await page.setViewportSize({ width, height: 900 })
      const overflowing: string[] = []
      for (const id of ids) {
        await openPage(page, id)
        const over = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)
        if (over) overflowing.push(id)
      }
      expect(overflowing, 'pages with horizontal overflow').toEqual([])
      expect(problems, 'console errors and warnings').toEqual([])
    })
  }
}
