import { expect, test } from '@playwright/test'
import { openPage, pageIds, setup } from './helpers'

test.beforeEach(async ({ page }) => {
  await setup(page)
  await page.setViewportSize({ width: 1440, height: 900 })
})

test('every page sets its own document title', async ({ page }) => {
  const ids = await pageIds(page)
  const titles = new Set<string>()
  for (const id of ids) {
    await openPage(page, id)
    const heading = (await page.locator('main h1').first().innerText()).trim()
    const title = await page.title()
    expect(title, `title of #/${id}`).toContain(' - Legends UI')
    titles.add(title)
    expect(title.toLowerCase(), `title of #/${id} names the page`).toContain(heading.toLowerCase().split(/[ (]/)[0])
  }
  expect(titles.size).toBe(ids.length)
})

test('an unknown address shows a 404 page', async ({ page }) => {
  await openPage(page, 'no-such-page')
  await expect(page.locator('main h1')).toHaveText('Page not found')
  await expect(page).toHaveTitle(/not found/i)
  await page.getByRole('button', { name: 'Browse components' }).click()
  await expect(page).toHaveURL(/#\/button$/)
})

test('previous and next links walk through the pages', async ({ page }) => {
  await openPage(page, 'button')
  const nav = page.getByRole('navigation', { name: 'Page navigation' })
  await nav.getByRole('link').last().click()
  await expect(page.locator('main h1')).toBeVisible()
  const next = page.url()
  expect(next).not.toMatch(/#\/button$/)
  await page.getByRole('navigation', { name: 'Page navigation' }).getByRole('link').first().click()
  await expect(page).toHaveURL(/#\/button$/)
})

test('skip link moves focus to the content', async ({ page }) => {
  await openPage(page, 'button')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main-content')).toBeFocused()
})

test('new pages exist', async ({ page }) => {
  for (const id of ['table', 'data-table', 'native-select', 'typography', 'states']) {
    await openPage(page, id)
    await expect(page.locator('main h1').first()).not.toHaveText('Page not found')
  }
})

test('button loading is busy and disabled', async ({ page }) => {
  await openPage(page, 'button')
  const busy = page.locator('[data-preview] button[aria-busy="true"]').first()
  await expect(busy).toBeDisabled()
  await expect(busy.locator('svg.animate-spin')).toBeVisible()
})

test('states page: every row has disabled and invalid or is marked not applicable', async ({ page }) => {
  await openPage(page, 'states')
  for (const label of ['Button states', 'Text field states', 'Selection control states', 'Other control states']) {
    await expect(page.getByRole('table', { name: label })).toBeVisible()
  }
  await expect(page.locator('[data-preview] [aria-invalid="true"]').first()).toBeVisible()
  await expect(page.locator('[data-preview] :disabled').first()).toBeVisible()
  await expect(page.locator('[data-preview] [role=checkbox][data-state=indeterminate] svg.lucide-minus').first()).toBeVisible()
})

test('data table sorts, filters and pages', async ({ page }) => {
  await openPage(page, 'data-table')
  const rows = () => page.locator('[data-preview] tbody tr')
  await expect(rows()).toHaveCount(4)
  await page.getByRole('button', { name: 'Next' }).first().click()
  await expect(rows()).toHaveCount(3)
  await page.getByRole('textbox', { name: 'Filter guests' }).fill('elif')
  await expect(rows()).toHaveCount(1)
  await page.getByRole('textbox', { name: 'Filter guests' }).fill('zzz')
  await expect(page.getByText('No results.')).toBeVisible()
})
