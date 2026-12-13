import { expect, test } from '@playwright/test'
import { openPage, pageIds, setup, type Theme, themes } from './helpers'

// A focused control must show the theme focus ring, never the browser's default outline.
for (const theme of themes) {
  test(`no default browser outline on focus: ${theme}`, async ({ page }) => {
    await setup(page, { theme })
    const ids = await pageIds(page)
    const bad: string[] = []
    for (const id of ids) {
      await openPage(page, id)
      const els = await page.$$('[data-preview] :is(button,input,textarea,[role=tab],[role=checkbox],[role=switch],[role=combobox],[role=radio],[role=slider],a[href]):not([disabled])')
      for (const e of els.slice(0, 6)) {
        if (!(await e.isVisible())) continue
        await e.focus()
        await page.keyboard.press('Shift+Tab')
        await page.keyboard.press('Tab')
        const r = await page.evaluate((el) => {
          if (document.activeElement !== el) return null
          const s = getComputedStyle(el as Element)
          return [s.outlineStyle, s.outlineWidth]
        }, e)
        if (r && r[0] !== 'none' && r[1] !== '0px') bad.push(`${id}: ${r.join(' ')}`)
      }
    }
    expect(bad).toEqual([])
  })
}
