import { expect, test } from '@playwright/test'
import { openPage, setup, themes } from './helpers'

// A phone: coarse pointer. Every enabled control must be hit in a 44 x 44 px area around its center.
test.skip(({ browserName }) => browserName === 'firefox', 'Firefox has no isMobile emulation')
test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

const pages = ['button', 'checkbox', 'radio-group', 'switch', 'tabs', 'toggle', 'toggle-group', 'input', 'textarea', 'select', 'native-select', 'pagination', 'counter', 'bottom-nav', 'badge']

for (const theme of themes) {
  test(`${theme}: the pointer is coarse and --touch-target is 44px`, async ({ page }) => {
    await setup(page, { theme })
    await openPage(page, 'button')
    expect(await page.evaluate(() => matchMedia('(pointer: coarse)').matches)).toBe(true)
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--touch-target').trim())).toBe('44px')
  })

  test(`${theme}: every enabled control has a 44px hit area`, async ({ page }) => {
    await setup(page, { theme })
    const bad: string[] = []
    for (const id of pages) {
      await openPage(page, id)
      const found = await page.evaluate(() => {
        const sel = 'button, [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="combobox"], input:not([type="hidden"]), textarea, select, a[data-slot="pagination-link"]'
        const out: string[] = []
        const els = [...document.querySelectorAll<HTMLElement>(`[data-preview] :is(${sel})`)]
        for (const el of els) {
          if ((el as HTMLButtonElement).disabled || el.getAttribute('aria-disabled') === 'true' || el.getAttribute('data-disabled') !== null) continue
          if (el.closest('[hidden], [aria-hidden="true"]')) continue
          el.scrollIntoView({ block: 'center', inline: 'center' })
          const r = el.getBoundingClientRect()
          if (r.width === 0 || r.height === 0) continue
          const cx = r.left + r.width / 2
          const cy = r.top + r.height / 2
          const label = el.id ? document.querySelector(`label[for="${el.id}"]`) : null
          let fail = ''
          for (const [dx, dy] of [[-21, -21], [21, -21], [-21, 21], [21, 21]] as const) {
            const x = cx + dx, y = cy + dy
            if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue
            const hit = document.elementFromPoint(x, y)
            // a text field is as wide as it needs to be: only its height counts
            const wide = el.matches('input, textarea, select, [role="combobox"]') && r.width >= 44
            if (!hit) { fail = `nothing at ${dx},${dy}`; break }
            if (el.contains(hit) || hit.contains(el) || (label && label.contains(hit))) continue
            if (wide && Math.abs(dx) <= r.width / 2) { fail = `hit ${hit.tagName} at ${dx},${dy}`; break }
            fail = `hit ${hit.tagName}.${String(hit.className).slice(0, 30)} at ${dx},${dy}`
            break
          }
          if (fail) out.push(`${el.tagName.toLowerCase()}[${el.getAttribute('data-slot') ?? el.getAttribute('role') ?? ''}] "${(el.textContent ?? '').trim().slice(0, 20)}" ${Math.round(r.width)}x${Math.round(r.height)}: ${fail}`)
        }
        return out
      })
      for (const f of found) bad.push(`${id}: ${f}`)
    }
    expect(bad).toEqual([])
  })
}
