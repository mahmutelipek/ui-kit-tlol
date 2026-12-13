import { expect, test } from '@playwright/test'
import { openPage, setup } from './helpers'

test.beforeEach(async ({ page }) => {
  await setup(page)
  await page.setViewportSize({ width: 1440, height: 900 })
})

test('counter: buttons change the value and stop at the limits', async ({ page }) => {
  await openPage(page, 'counter')
  const group = page.getByRole('group').first()
  const value = group.locator('[aria-live]')
  const before = Number(await value.textContent())
  await group.getByRole('button', { name: 'Increase' }).click()
  expect(Number(await value.textContent())).toBe(before + 1)
  // Limits section: minus is off at the minimum, plus is off at the maximum.
  const groups = page.getByRole('group')
  const all = await groups.count()
  let minOff = false
  let maxOff = false
  for (let i = 0; i < all; i++) {
    const g = groups.nth(i)
    if (await g.getByRole('button', { name: 'Decrease' }).isDisabled()) minOff = true
    if (await g.getByRole('button', { name: 'Increase' }).isDisabled()) maxOff = true
  }
  expect(minOff && maxOff).toBe(true)
})

test('stepper: one step is current and earlier steps are done', async ({ page }) => {
  await openPage(page, 'stepper')
  const list = page.getByRole('list', { name: 'Checkout progress' })
  await expect(list.locator('[aria-current="step"]')).toHaveCount(1)
  await expect(list.locator('[data-status="complete"]')).toHaveCount(1)
  await expect(list.locator('[data-status="upcoming"]')).toHaveCount(2)
})

test('bottom nav: pressing a tab makes it the current one', async ({ page }) => {
  await openPage(page, 'bottom-nav')
  const nav = page.getByRole('navigation', { name: 'Main' }).first()
  await expect(nav.getByRole('button', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
  await nav.getByRole('button', { name: 'Map' }).click()
  await expect(nav.getByRole('button', { name: 'Map' })).toHaveAttribute('aria-current', 'page')
  await expect(nav.getByRole('button', { name: 'Home' })).not.toHaveAttribute('aria-current', 'page')
})

test('navigation bar: a narrow bar folds the links into a menu', async ({ page }) => {
  await openPage(page, 'navigation-bar')
  const narrow = page.locator('[data-slot="navigation-bar"]').nth(1)
  const toggle = narrow.getByRole('button', { name: 'Menu' })
  await expect(toggle).toBeVisible()
  await expect(narrow.getByRole('link', { name: 'Hotels' })).toBeHidden()
  await toggle.click()
  await expect(narrow.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
  await expect(narrow.getByRole('link', { name: 'Hotels' })).toBeVisible()
  // The wide bar shows the links and no menu button.
  const wide = page.locator('[data-slot="navigation-bar"]').first()
  await expect(wide.getByRole('link', { name: 'Hotels' })).toBeVisible()
  await expect(wide.getByRole('button', { name: 'Menu' })).toBeHidden()
})

test('footer: columns are labelled navigations', async ({ page }) => {
  await openPage(page, 'footer')
  const footer = page.locator('[data-slot="footer"]').first()
  await expect(footer.getByRole('navigation', { name: 'Visit' })).toBeVisible()
  await expect(footer.getByRole('navigation', { name: 'Help' }).getByRole('link')).toHaveCount(3)
})

test('selection bar: total follows the counter', async ({ page }) => {
  await openPage(page, 'selection-bar')
  const bar = page.locator('[data-slot="selection-bar"]').first()
  await expect(bar).toContainText('3 tickets')
  await expect(bar).toContainText('135 TRY')
  await page.getByRole('button', { name: 'Increase' }).first().click()
  await expect(bar).toContainText('4 tickets')
  await expect(bar).toContainText('180 TRY')
})
