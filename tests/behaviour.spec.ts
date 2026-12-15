import { expect, test } from '@playwright/test'
import { openPage, setup } from './helpers'

test.beforeEach(async ({ page }) => {
  await setup(page)
  await page.setViewportSize({ width: 1440, height: 900 })
})

test('theme switch re-skins the primary color and the site stays light', async ({ page }) => {
  await openPage(page, 'button')
  const bg = () => page.evaluate(() => getComputedStyle(document.querySelector('[data-preview] button') as Element).backgroundColor)
  const legends = await bg()
  await page.getByRole('combobox', { name: 'Theme' }).click()
  await page.getByRole('option', { name: 'Nickelodeon' }).click()
  await expect.poll(bg).not.toBe(legends)
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'light')
  await expect(page.getByRole('button', { name: 'Toggle mode' })).toHaveCount(0)
  // components stay light
  await expect.poll(bg).not.toBe('rgba(0, 0, 0, 0)')
})

test('search opens with Ctrl+K and navigates', async ({ page }) => {
  await openPage(page, 'button')
  await page.keyboard.press('Control+k')
  await page.getByRole('combobox').last().fill('badge')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/.*badge/)
})

test('switch thumb travels the full track', async ({ page }) => {
  await openPage(page, 'switch')
  const sw = page.locator('[data-preview] [role=switch]').first()
  await sw.click()
  // when on, the thumb ends at the right edge of the track (same small gap the left edge has when off)
  await expect.poll(() => sw.evaluate((e) => {
    const a = e.getBoundingClientRect(); const c = (e.firstElementChild as Element).getBoundingClientRect()
    return Math.round(a.right - c.right)
  })).toBeLessThanOrEqual(2)
})

test('dialog opens, traps escape and closes', async ({ page }) => {
  await openPage(page, 'dialog')
  await page.locator('[data-preview]').first().getByRole('button').first().click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('sheet opens from the trigger', async ({ page }) => {
  await openPage(page, 'sheet')
  await page.locator('[data-preview]').first().getByRole('button', { name: 'right' }).click()
  await expect(page.getByRole('dialog')).toContainText('Edit profile')
})

test('select, tabs, accordion, toggle group', async ({ page }) => {
  await openPage(page, 'select')
  await page.locator('[data-preview] [role=combobox]').first().click()
  await page.getByRole('option').first().click()
  await openPage(page, 'tabs')
  await page.locator('[data-preview] [role=tab]').nth(1).click()
  await expect(page.locator('[data-preview] [role=tab]').nth(1)).toHaveAttribute('data-state', 'active')
  await openPage(page, 'accordion')
  await page.locator('[data-preview] button[aria-expanded]').first().click()
  await openPage(page, 'toggle-group')
  const item = page.locator('[data-preview] [data-slot=toggle-group-item]').nth(1)
  await item.click()
  await expect(item).toHaveAttribute('data-state', 'on')
})

test('alert states have the right live-region role', async ({ page }) => {
  await openPage(page, 'alert')
  await expect(page.locator('[data-slot=alert][data-variant=error]').first()).toHaveAttribute('role', 'alert')
  await expect(page.locator('[data-slot=alert][data-variant=success]').first()).toHaveAttribute('role', 'status')
})

test('removable badge disappears', async ({ page }) => {
  await openPage(page, 'badges')
  const badge = page.getByRole('button', { name: 'Remove' }).first()
  const before = await page.getByRole('button', { name: 'Remove' }).count()
  await badge.click()
  await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(before - 1)
})

test('form validation, popovers and menus open', async ({ page }) => {
  for (const id of ['dropdown-menu', 'popover', 'combobox', 'date-picker', 'menubar', 'hover-card']) {
    await openPage(page, id)
    const trigger = page.locator('[data-preview]').first().locator('button, [role=menuitem]').first()
    if (id === 'hover-card') await trigger.hover(); else await trigger.click()
    await expect(page.locator('[role=menu], [role=dialog], [role=listbox], [data-slot=hover-card-content], [data-slot=popover-content]').first(), id).toBeVisible()
    await page.keyboard.press('Escape')
  }
})
