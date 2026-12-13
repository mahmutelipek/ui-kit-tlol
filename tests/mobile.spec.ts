import { expect, test } from '@playwright/test'
import { collectProblems, openPage, setup } from './helpers'

test.beforeEach(async ({ page }) => { await setup(page); await page.setViewportSize({ width: 1280, height: 900 }) })
const demo = (page: import('@playwright/test').Page) => page.locator('main [role="tabpanel"]').first()

test('device tab: mobile shows the example alone in an iframe of 390px, desktop shows it in the page again', async ({ page }) => {
  const problems = collectProblems(page)
  await openPage(page, 'product-list')
  await page.getByRole('radio', { name: 'Mobile' }).first().click()
  const frame = page.locator('[data-device-frame="mobile"] iframe')
  await expect(frame).toHaveCSS('width', '390px')
  const inner = page.frameLocator('[data-device-frame="mobile"] iframe')
  await expect(inner.getByRole('heading', { name: 'Tickets' })).toBeVisible()
  // the media and container queries answer to the 390px frame: the filters sit above the grid, nothing overflows
  expect(await frame.evaluate((el) => { const d = (el as HTMLIFrameElement).contentDocument!.documentElement; return d.scrollWidth <= d.clientWidth + 1 })).toBe(true)
  await page.getByRole('radio', { name: 'Tablet' }).first().click()
  // the frame is 768px wide, or as wide as the column when the column is narrower
  const tw = await page.locator('[data-device-frame="tablet"] iframe').evaluate((el) => el.getBoundingClientRect().width)
  expect(tw).toBeGreaterThan(390)
  expect(tw).toBeLessThanOrEqual(768)
  await page.getByRole('radio', { name: 'Desktop' }).first().click()
  await expect(page.locator('[data-device-frame]')).toHaveCount(0)
  await expect(page.locator('[data-page-frame]')).toBeVisible()
  expect(problems).toEqual([])
})

test('device tab: moving to another component shows that component in the frame', async ({ page }) => {
  await openPage(page, 'stat-card')
  await page.getByRole('radio', { name: 'Mobile' }).first().click()
  await expect(page.frameLocator('[data-device-frame="mobile"] iframe').getByText('Revenue')).toBeVisible()
  await page.goto('/#/rating')
  await page.waitForSelector('main h1')
  await expect(page.frameLocator('[data-device-frame="mobile"] iframe').getByRole('radiogroup', { name: 'Rating' })).toBeVisible()
})

test('bottom sheet: opens inside the phone, closes with Escape', async ({ page }) => {
  await openPage(page, 'bottom-sheet')
  await demo(page).getByRole('button', { name: 'Open the sheet' }).click()
  await expect(page.getByRole('dialog', { name: 'Choose a time' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Confirm' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('action sheet: an action is reported and the sheet closes, cancel closes it too', async ({ page }) => {
  await openPage(page, 'action-sheet')
  await demo(page).getByRole('button', { name: 'More actions' }).click()
  await page.getByRole('button', { name: 'Share' }).click()
  await expect(demo(page).getByRole('status')).toContainText('Chose: share')
  await demo(page).getByRole('button', { name: 'More actions' }).click()
  await page.getByRole('button', { name: 'Cancel', exact: true }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('search bar: typing filters, clear empties the field, cancel appears while there is text', async ({ page }) => {
  await openPage(page, 'search-bar')
  const d = demo(page)
  const box = d.getByRole('searchbox', { name: 'Search contacts' })
  await box.fill('ada')
  await expect(d.getByText('Grace Hopper')).toHaveCount(0)
  await expect(d.getByRole('button', { name: 'Cancel' })).toBeVisible()
  await d.getByRole('button', { name: 'Clear' }).click()
  await expect(box).toHaveValue('')
  await expect(d.getByText('Grace Hopper')).toBeVisible()
})

test('segmented control: the arrow keys move the choice and a disabled segment is skipped', async ({ page }) => {
  await openPage(page, 'segmented-control')
  const d = demo(page)
  const g = d.getByRole('radiogroup', { name: 'Period' })
  await g.getByRole('radio', { name: 'Month' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(g.getByRole('radio', { name: 'Day' })).toBeChecked()
  await expect(d.getByRole('status')).toContainText('day')
})

test('swipe row: the arrow key opens the actions, an action is reported', async ({ page }) => {
  await openPage(page, 'swipe-row')
  const d = demo(page)
  const row = d.getByRole('group', { name: /Ada Lovelace/ })
  await row.focus()
  await page.keyboard.press('ArrowLeft')
  await d.getByRole('button', { name: 'Delete' }).first().click()
  await expect(d.getByRole('status')).toContainText('delete: Ada Lovelace')
})

test('swipe row: a mouse drag opens the actions', async ({ page }) => {
  await openPage(page, 'swipe-row')
  const d = demo(page)
  const row = d.getByRole('group', { name: /Ada Lovelace/ })
  const b = (await row.boundingBox())!
  await page.mouse.move(b.x + b.width - 20, b.y + b.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width - 120, b.y + b.height / 2, { steps: 6 })
  await page.mouse.move(b.x + b.width - 200, b.y + b.height / 2, { steps: 6 })
  await page.mouse.up()
  await expect(d.locator('[data-slot="swipe-row"]').first()).toHaveAttribute('data-open', 'true')
})

test('pull to refresh: pulling down at the top calls refresh and adds the new item', async ({ page }) => {
  await openPage(page, 'pull-to-refresh')
  const d = demo(page)
  const box = (await d.locator('[data-slot="pull-to-refresh"]').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + 20)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2, box.y + 200, { steps: 10 })
  await page.mouse.up()
  await expect(d.getByText('New message 5')).toBeVisible()
})

test('large title header: the small title shows once the large one scrolls away', async ({ page }) => {
  await openPage(page, 'large-title-header')
  const d = demo(page)
  const header = d.locator('[data-slot="large-title-header"]')
  await expect(header).not.toHaveAttribute('data-collapsed', 'true')
  await d.locator('.overflow-y-auto').first().evaluate((el) => { el.scrollTop = 200 })
  await expect(header).toHaveAttribute('data-collapsed', 'true')
})
