import { expect, test } from '@playwright/test'
import { collectProblems, openPage, setup } from './helpers'

// The blocks are pages in the docs: these tests use them the way a person would.
test.beforeEach(async ({ page }) => { await setup(page); await page.setViewportSize({ width: 1280, height: 900 }) })

test('coupon form: a wrong code shows the error, a right one is applied and can be removed', async ({ page }) => {
  await openPage(page, 'coupon-form')
  const input = page.getByLabel('Coupon code').first()
  await input.fill('nope')
  await page.getByRole('button', { name: 'Apply' }).first().click()
  await expect(page.getByText('This code is not valid.').first()).toBeVisible()
  await expect(input).toHaveAttribute('aria-invalid', 'true')
  await input.fill('legend10')
  await page.getByRole('button', { name: 'Apply' }).first().click()
  await expect(input).toHaveAttribute('readonly', '')
  await page.getByRole('button', { name: 'Remove' }).first().click()
  await expect(input).toHaveValue('')
})

test('variant picker: arrow keys move the choice and a disabled option is skipped', async ({ page }) => {
  await openPage(page, 'variant-picker')
  const group = page.getByRole('radiogroup', { name: 'Ticket type' })
  await group.getByRole('radio', { name: /Family card/ }).focus()
  // Radix looks at the key while it is held, so hold it a moment like a person does
  await page.keyboard.down('ArrowDown')
  await page.waitForTimeout(100)
  await page.keyboard.up('ArrowDown')
  // the annual pass is disabled, so the focus wraps to the first option
  await expect(group.getByRole('radio', { name: /Day ticket/ })).toBeChecked()
})

test('order summary: the total is the lines minus the discounts', async ({ page }) => {
  await openPage(page, 'order-summary')
  await expect(page.locator('[data-slot="order-total"]').first()).toContainText('88')
  await page.getByRole('button', { name: /Total savings/ }).first().click()
  await expect(page.getByText('Coupon discount').first()).toBeVisible()
})

test('guest form: every field is named after its guest, so FormData reads them', async ({ page }) => {
  await openPage(page, 'guest-form')
  const names = await page.locator('form[data-slot="guest-form"] input[name]').evaluateAll((els) => els.map((e) => (e as HTMLInputElement).name))
  expect(names).toEqual(expect.arrayContaining(['a1.firstName', 'a1.lastName', 'a1.birthDate', 'c1.firstName', 'c1.lastName', 'c1.birthDate']))
  await expect(page.getByText('Enter a first name.')).toBeVisible()
  await expect(page.locator('input[name="c1.firstName"]')).toHaveAttribute('aria-invalid', 'true')
})

test('payment form: another method replaces the card fields with its notice', async ({ page }) => {
  await openPage(page, 'payment-form')
  await expect(page.getByLabel('Card number')).toBeVisible()
  await page.getByRole('tab', { name: 'Other methods' }).click()
  await expect(page.getByText('You will be redirected to complete your payment.')).toBeVisible()
  await expect(page.getByLabel('Card number')).toBeHidden()
})

test('checkout flow: four steps from choosing to the confirmation', async ({ page }) => {
  await openPage(page, 'checkout-flow')
  const flow = page.locator('main').getByRole('list').first()
  await expect(flow.locator('[aria-current="step"]')).toContainText('Tickets')
  for (const next of ['Guests', 'Payment']) {
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(page.locator('[aria-current="step"]').first()).toContainText(next)
  }
  await page.getByRole('button', { name: 'Pay', exact: true }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Payment received' })).toBeVisible()
  await expect(page.getByText('TL-208841').first()).toBeVisible()
})

test('product card: loading and disabled buttons', async ({ page }) => {
  await openPage(page, 'product-card')
  await expect(page.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  await expect(page.locator('[data-slot="product-card"] button[aria-busy="true"]').first()).toBeVisible()
})

test('price: the discount is computed from the two prices', async ({ page }) => {
  await openPage(page, 'price')
  await expect(page.locator('[data-slot="price"]').nth(1)).toContainText('10%')
})

test('no block page logs a console error', async ({ page }) => {
  const problems = collectProblems(page)
  for (const id of ['price', 'product-card', 'variant-picker', 'cart-item', 'coupon-form', 'order-summary', 'checkout-bar', 'contact-form', 'guest-form', 'payment-form', 'order-confirmation', 'login-form', 'signup-form', 'order-card', 'section-header', 'checkout-flow']) await openPage(page, id)
  expect(problems).toEqual([])
})
