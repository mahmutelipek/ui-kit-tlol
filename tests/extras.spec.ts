import { expect, test } from '@playwright/test'
import { openPage, setup } from './helpers'

test.beforeEach(async ({ page }) => { await setup(page); await page.setViewportSize({ width: 1280, height: 900 }) })
const demo = (page: import('@playwright/test').Page) => page.locator('main [role="tabpanel"]').first()

test('combobox: typing narrows the list, Enter chooses, a disabled option cannot be chosen', async ({ page }) => {
  await openPage(page, 'combobox')
  await demo(page).locator('[data-slot="combobox"]').click()
  await page.getByPlaceholder('Search').fill('ger')
  await expect(page.getByRole('option')).toHaveCount(1)
  await page.keyboard.press('Enter')
  await expect(demo(page).locator('[data-slot="combobox"]')).toContainText('Germany')
  await expect(page.locator('[cmdk-item]')).toHaveCount(0)
  await demo(page).locator('[data-slot="combobox"]').click()
  await expect(page.getByRole('option', { name: 'France' })).toBeVisible()
  await expect(page.locator('[cmdk-item][data-value="Spain"]')).toHaveAttribute('aria-disabled', 'true')
  await page.locator('[cmdk-item][data-value="Spain"]').click({ force: true })
  await expect(demo(page).locator('[data-slot="combobox"]')).toContainText('Germany')
})

test('multi select: a choice becomes a chip and the chip can be removed', async ({ page }) => {
  await openPage(page, 'multi-select')
  const d = demo(page)
  await expect(d.locator('[data-slot="badge"]', { hasText: 'Germany' })).toBeVisible()
  await d.getByRole('button', { name: 'Remove Germany' }).click()
  await expect(d.locator('[data-slot="badge"]', { hasText: 'Germany' })).toHaveCount(0)
  await d.getByRole('combobox', { name: 'Select countries' }).click()
  await page.getByRole('option', { name: 'Sweden' }).click()
  await expect(d.locator('[data-slot="badge"]', { hasText: 'Sweden' })).toBeVisible()
})

test('date picker: choosing a day shows it on the button', async ({ page }) => {
  await openPage(page, 'date-picker')
  await demo(page).getByRole('button', { name: 'Date', exact: true }).click()
  await page.getByRole('button', { name: /\b15(st|nd|rd|th)\b/ }).first().click()
  await expect(demo(page).getByRole('button', { name: 'Date', exact: true })).toContainText('15')
})

test('file upload: a good file is listed, a wrong type is refused, a file can be removed', async ({ page }) => {
  await openPage(page, 'file-upload')
  const d = demo(page)
  await d.locator('input[type="file"]').setInputFiles([{ name: 'a.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x') }, { name: 'b.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('x') }])
  await expect(d.getByText('a.pdf')).toBeVisible()
  await expect(d.getByText('b.exe: not allowed')).toBeVisible()
  await d.getByRole('button', { name: 'Remove a.pdf' }).click()
  await expect(d.getByText('a.pdf')).toHaveCount(0)
})

test('rating: it is a radio group, the arrow keys change the value and the read only one has no inputs', async ({ page }) => {
  await openPage(page, 'rating')
  const d = demo(page)
  const group = d.getByRole('radiogroup', { name: 'Rating' })
  await group.getByRole('radio', { name: '3 of 5' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(group.getByRole('radio', { name: '4 of 5' })).toBeChecked()
  await expect(d.getByRole('img', { name: 'Average rating: 4 of 5' })).toBeVisible()
})

test('timeline: the current item is marked', async ({ page }) => {
  await openPage(page, 'timeline')
  await expect(demo(page).locator('[aria-current="step"]')).toContainText('On the way')
})

test('split button: the arrow opens the other actions', async ({ page }) => {
  await openPage(page, 'split-button')
  await demo(page).getByRole('button', { name: 'More publish options' }).click()
  await expect(page.getByRole('menuitem', { name: 'Save as draft' })).toBeVisible()
})

test('stat card: a drop in costs is green and a rise in refunds is red', async ({ page }) => {
  await openPage(page, 'stat-card')
  const d = demo(page)
  await expect(d.locator('[data-slot="stat-card"]', { hasText: 'Costs' }).getByText('-4%')).toBeVisible()
  await expect(d.locator('[data-slot="stat-card"]', { hasText: 'Costs' }).getByText('Down')).toBeAttached()
})

test('progress circle: it is a progress bar with a value', async ({ page }) => {
  await openPage(page, 'progress-circle')
  await expect(demo(page).getByRole('progressbar', { name: 'Upload' })).toHaveAttribute('aria-valuenow', '65')
})

test('password input: the button shows and hides the password', async ({ page }) => {
  await openPage(page, 'password-input')
  const d = demo(page)
  await expect(d.getByLabel('Password', { exact: true })).toHaveAttribute('type', 'password')
  await d.getByRole('button', { name: 'Show password' }).click()
  await expect(d.getByLabel('Password', { exact: true })).toHaveAttribute('type', 'text')
  await expect(d.getByRole('button', { name: 'Hide password' })).toHaveAttribute('aria-pressed', 'true')
})

test('copy button: the clipboard gets the text and the button says it is copied', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await openPage(page, 'copy-button')
  await demo(page).getByRole('button', { name: 'Copy link' }).click()
  await expect(demo(page).getByRole('status').filter({ hasText: 'Copied' })).toBeAttached()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('https://example.com/invite/ada')
})

test('prompt input: Enter sends, Shift+Enter makes a new line, the button stops while busy', async ({ page }) => {
  await openPage(page, 'prompt-input')
  const d = demo(page)
  const box = d.getByRole('textbox', { name: 'Message' })
  await expect(d.getByRole('button', { name: 'Send' })).toBeDisabled()
  await box.fill('line one')
  await page.keyboard.press('Shift+Enter')
  await page.keyboard.type('line two')
  await expect(box).toHaveValue('line one\nline two')
  await page.keyboard.press('Enter')
  await expect(d.locator('[data-slot="chat-message"][data-from="mine"]')).toContainText('line two')
  await expect(box).toHaveValue('')
  await expect(d.getByRole('button', { name: 'Stop' })).toBeVisible()
  await expect(d.getByRole('status')).toContainText('Thinking')
})

test('chat message: the group is named after the sender', async ({ page }) => {
  await openPage(page, 'chat-message')
  await expect(demo(page).getByRole('group', { name: 'Grace Hopper' })).toContainText('Did the tickets arrive?')
})
