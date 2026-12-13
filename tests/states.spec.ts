import { expect, test, type Locator, type Page } from '@playwright/test'
import { openPage, setup, type Theme, themes } from './helpers'

// The States page draws hover, pressed and focus with classes. These tests make sure the picture is true:
// a real mouse or keyboard produces the same look as the cell that claims to show it.

const style = (loc: Locator) =>
  loc.evaluate((e) => {
    const s = getComputedStyle(e)
    return { bg: s.backgroundColor, color: s.color, deco: s.textDecorationLine, shadow: s.boxShadow, border: s.borderColor }
  })

async function col(page: Page, table: string, header: string) {
  const heads = await page.getByRole('table', { name: table }).locator('thead th').allInnerTexts()
  const i = heads.findIndex((h) => h.trim() === header)
  expect(i, `column ${header} in ${table}`).toBeGreaterThan(0)
  return i
}
const cell = (page: Page, table: string, row: string, c: number) =>
  page.getByRole('table', { name: table }).locator('tbody tr', { has: page.locator('td', { hasText: new RegExp(`^${row}$`, 'i') }) }).locator('td').nth(c)

for (const theme of themes) {
  test.describe(theme, () => {
    test.beforeEach(async ({ page }) => {
      await setup(page, { theme })
      await page.setViewportSize({ width: 1440, height: 900 })
      await openPage(page, 'states')
    })

    test('buttons: real hover and pressed match the Hover and Pressed cells', async ({ page }) => {
      const T = 'Button states'
      const [d, h, p] = [await col(page, T, 'Default'), await col(page, T, 'Hover'), await col(page, T, 'Pressed')]
      for (const v of ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link']) {
        const real = cell(page, T, v, d).locator('button')
        await real.hover()
        await expect.poll(() => style(real).then((s) => JSON.stringify([s.bg, s.color, s.deco]))).toBe(
          JSON.stringify(await style(cell(page, T, v, h).locator('button')).then((s) => [s.bg, s.color, s.deco])),
        )
        await page.mouse.down()
        const pressed = await style(cell(page, T, v, p).locator('button'))
        await expect.poll(() => style(real).then((s) => JSON.stringify([s.bg, s.color, s.deco]))).toBe(JSON.stringify([pressed.bg, pressed.color, pressed.deco]))
        await page.mouse.up()
        await page.mouse.move(0, 0)
      }
    })

    test('toggle: real hover matches the Hover cell', async ({ page }) => {
      const T = 'Other control states'
      const real = cell(page, T, 'Toggle', await col(page, T, 'Default')).locator('button')
      await real.hover()
      const shown = await style(cell(page, T, 'Toggle', await col(page, T, 'Hover')).locator('button'))
      await expect.poll(() => style(real).then((s) => s.bg)).toBe(shown.bg)
    })

    test('keyboard focus ring matches the Focus cell for every field and control', async ({ page }) => {
      const groups: { table: string; from: string; to: string; rows: Record<string, string> }[] = [
        { table: 'Text field states', from: 'Default', to: 'Focus', rows: { Input: 'input', Textarea: 'textarea', Select: 'button', 'Native Select': 'select' } },
        { table: 'Selection control states', from: 'Off', to: 'Focus', rows: { Checkbox: 'button', Radio: 'button', Switch: 'button' } },
        { table: 'Button states', from: 'Default', to: 'Focus', rows: { default: 'button', outline: 'button', ghost: 'button', secondary: 'button', link: 'button' } },
      ]
      for (const g of groups) {
        const [from, to] = [await col(page, g.table, g.from), await col(page, g.table, g.to)]
        for (const [row, tag] of Object.entries(g.rows)) {
          const real = cell(page, g.table, row, from).locator(tag).first()
          const shown = cell(page, g.table, row, to).locator(tag).first()
          await real.focus()
          const b = await style(shown)
          expect(b.shadow, `${g.table} / ${row}: the Focus cell draws a ring`).not.toBe('none')
          // the ring fades in, so wait for the transition to finish
          await expect.poll(() => style(real).then((x) => x.shadow), { message: `${g.table} / ${row}: focus ring equals the Focus cell` }).toBe(b.shadow)
          await real.blur()
        }
      }
    })

    test('invalid controls show a red border', async ({ page }) => {
      const red = (c: string) => {
        const m = c.match(/\d+/g)?.map(Number) ?? []
        return m[0] > 150 && m[1] < 90 && m[2] < 90
      }
      for (const [table, row, tag] of [
        ['Text field states', 'Input', 'input'], ['Text field states', 'Textarea', 'textarea'], ['Text field states', 'Select', 'button'], ['Text field states', 'Native Select', 'select'],
        ['Selection control states', 'Checkbox', 'button'], ['Selection control states', 'Radio', 'button'], ['Selection control states', 'Switch', 'button'],
      ] as const) {
        const c = await col(page, table, 'Invalid')
        const s = await style(cell(page, table, row, c).locator(tag).first())
        expect(red(s.border), `${row} invalid border ${s.border}`).toBe(true)
      }
    })

    test('disabled controls cannot be focused or clicked', async ({ page }) => {
      for (const [table, row, tag] of [
        ['Text field states', 'Input', 'input'], ['Text field states', 'Textarea', 'textarea'], ['Text field states', 'Native Select', 'select'],
        ['Selection control states', 'Checkbox', 'button'], ['Selection control states', 'Switch', 'button'], ['Button states', 'default', 'button'],
      ] as const) {
        const head = table === 'Selection control states' ? 'Disabled off' : 'Disabled'
        const el = cell(page, table, row, await col(page, table, head)).locator(tag).first()
        await expect(el, `${table} / ${row}`).toBeDisabled()
      }
    })
  })
}
