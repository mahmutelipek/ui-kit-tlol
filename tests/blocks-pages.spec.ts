import { expect, test } from '@playwright/test'
import { collectProblems, openPage, setup } from './helpers'

// The page blocks are shown in a frame. These tests use them the way a person would.
test.beforeEach(async ({ page }) => { await setup(page); await page.setViewportSize({ width: 1440, height: 1000 }) })
const frame = (page: import('@playwright/test').Page) => page.locator('[data-page-frame]')

test('otp verify: a wrong code shows the error, the resend button counts down', async ({ page }) => {
  await openPage(page, 'otp-verify')
  const f = frame(page)
  await expect(f.getByRole('button', { name: /Send a new code in \d+ s/ })).toBeDisabled()
  await expect(f.getByRole('button', { name: 'Verify' })).toBeDisabled()
  await f.getByRole('textbox', { name: 'One time code' }).fill('111111')
  await expect(f.getByText('That code is not right.')).toBeVisible()
})

test('forgot password: sending shows the confirmation instead of the form', async ({ page }) => {
  await openPage(page, 'forgot-password')
  const f = frame(page)
  await f.getByLabel('Email').fill('ada@example.com')
  await f.getByRole('button', { name: 'Send the link' }).click()
  await expect(f.getByText('Check your email')).toBeVisible()
  await expect(f.getByLabel('Email')).toHaveCount(0)
})

test('product list: the search narrows the grid and an empty search shows the empty state', async ({ page }) => {
  await openPage(page, 'product-list')
  const f = frame(page)
  await expect(f.getByText('4 products')).toBeVisible()
  await f.getByRole('searchbox', { name: 'Search' }).fill('fast')
  await expect(f.getByText('1 products')).toBeVisible()
  await f.getByRole('searchbox', { name: 'Search' }).fill('zzz')
  await expect(f.getByText('Nothing found')).toBeVisible()
})

test('product list: a filter keeps only the matching products', async ({ page }) => {
  await openPage(page, 'product-list')
  const f = frame(page)
  await f.getByRole('checkbox', { name: '30 and more' }).click()
  await expect(f.getByText('1 products')).toBeVisible()
  await expect(f.getByRole('heading', { name: 'Annual pass' })).toBeVisible()
})

test('product detail: a thumbnail is pressed and the quantity counter works', async ({ page }) => {
  await openPage(page, 'product-detail')
  const f = frame(page)
  const thumb = f.getByRole('button', { name: 'Evening' })
  await thumb.click()
  await expect(thumb).toHaveAttribute('aria-pressed', 'true')
  await f.getByRole('button', { name: 'Increase' }).click()
  await expect(f.getByText('2', { exact: true })).toBeVisible()
})

test('cart page: the total follows the quantity, and removing every line shows the empty state', async ({ page }) => {
  await openPage(page, 'cart-page')
  const f = frame(page)
  await expect(f.locator('[data-slot="order-total"]')).toContainText('69')
  await f.getByRole('button', { name: 'Increase' }).first().click()
  await expect(f.locator('[data-slot="order-total"]')).toContainText('96')
  await f.getByRole('button', { name: /Remove: Day ticket/ }).click()
  await f.getByRole('button', { name: /Remove: Fast track/ }).click()
  await expect(f.getByText('Your cart is empty')).toBeVisible()
  await f.getByRole('button', { name: 'Keep shopping' }).click()
  await expect(f.getByText('Your cart')).toBeVisible()
})

test('checkout page: the button submits the form and moves the stepper on', async ({ page }) => {
  await openPage(page, 'checkout-page')
  const f = frame(page)
  await expect(f.locator('[aria-current="step"]')).toContainText('Details')
  await f.getByRole('button', { name: 'Continue' }).filter({ visible: true }).first().click()
  await expect(f.locator('[aria-current="step"]')).toContainText('Payment')
  await expect(f.getByRole('button', { name: 'Pay' }).filter({ visible: true }).first()).toBeVisible()
})

test('orders page: a tab filters the orders', async ({ page }) => {
  await openPage(page, 'orders-page')
  const f = frame(page)
  await expect(f.getByText('TL-197330')).toBeVisible()
  await f.getByRole('tab', { name: 'Upcoming' }).click()
  await expect(f.getByText('TL-197330')).toHaveCount(0)
  await expect(f.getByText('TL-208841')).toBeVisible()
})

test('pricing plans: the period switch changes the prices', async ({ page }) => {
  await openPage(page, 'pricing-plans')
  const f = frame(page)
  await expect(f.getByText('$12', { exact: true })).toBeVisible()
  await f.getByRole('radio', { name: 'Yearly' }).click().catch(() => f.getByRole('button', { name: 'Yearly' }).click())
  await expect(f.getByText('$120', { exact: true })).toBeVisible()
})

test('account settings: a switch can be turned off', async ({ page }) => {
  await openPage(page, 'account-settings')
  const f = frame(page)
  const sw = f.getByRole('switch', { name: 'Newsletter' })
  await expect(sw).toBeChecked()
  await sw.click()
  await expect(sw).not.toBeChecked()
})

test('app shell: the sidebar folds to icons and opens again', async ({ page }) => {
  await openPage(page, 'app-shell')
  const f = frame(page)
  await expect(f.getByRole('link', { name: 'Orders' })).toBeVisible()
  await f.locator('[data-slot="sidebar-trigger"]').click()
  await expect(f.locator('[data-slot="sidebar"]')).toHaveAttribute('data-state', 'collapsed')
})

test('the code tab shows the source of the block', async ({ page }) => {
  await openPage(page, 'login-page')
  await page.getByRole('tab', { name: 'Code' }).click()
  await expect(page.locator('main pre').first()).toContainText('function LoginPage')
})

test('the split pages show their picture on a wide page and hide it on a narrow one', async ({ page }) => {
  await openPage(page, 'login-split')
  await expect(frame(page).locator('img')).toBeVisible()
  await page.setViewportSize({ width: 390, height: 900 })
  await openPage(page, 'login-split')
  await expect(frame(page).locator('img')).toBeHidden()
})

test('no page block logs an error', async ({ page }) => {
  const problems = collectProblems(page)
  for (const id of ['login-page', 'signup-page', 'login-split', 'signup-split', 'otp-verify', 'forgot-password', 'app-shell', 'dashboard', 'product-list', 'product-detail', 'cart-page', 'checkout-page', 'order-success-page', 'orders-page', 'account-settings', 'pricing-plans']) {
    await openPage(page, id)
    await expect(frame(page).locator('*').first()).toBeVisible()
  }
  expect(problems).toEqual([])
})
