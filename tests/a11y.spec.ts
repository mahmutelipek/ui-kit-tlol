import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { openPage, pageIds, setup, type Theme, themes } from './helpers'

// Accessibility scan of every page with axe (WCAG 2 A and AA, color contrast included).
// Only the component previews are scanned: that is the part this kit ships. The docs shell is not.
for (const theme of themes) {
  test(`axe: component previews, ${theme}`, async ({ page }) => {
    test.setTimeout(300_000) // one run walks every page, and there are many
    await setup(page, { theme })
    const ids = await pageIds(page)
    const found: string[] = []
    for (const id of ids) {
      await openPage(page, id)
      if ((await page.locator('[data-preview]').count()) === 0) continue
      const res = await new AxeBuilder({ page }).include('[data-preview]').withTags(['wcag2a', 'wcag2aa']).analyze()
      for (const v of res.violations) found.push(`${id}: ${v.id} (${v.impact}) x${v.nodes.length}`)
    }
    expect(found, 'axe violations').toEqual([])
  })
}
