import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => indexedDB.deleteDatabase('lembra'))
  await page.goto('/#/')
})

test('station wheel tunes into a station', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Music', level: 1 })).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('heading', { name: 'Film and TV', level: 1 })).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await page.getByRole('button', { name: /Tune in/ }).click()
  await expect(page).toHaveURL(/#\/music\/Home$/)
  await expect(page.getByRole('tab', { name: 'Music' })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByText('Fruit tiers')).toBeVisible()
})

test('tabs: new tab opens the wheel, each tab keeps its own view', async ({ page }) => {
  await page.getByRole('button', { name: /Tune in/ }).click()
  await page.getByRole('group', { name: 'Music views' }).getByRole('button', { name: 'Stats' }).click()
  await expect(page.getByRole('tab', { name: 'Music · Stats' })).toBeVisible()

  await page.getByRole('button', { name: 'New tab' }).click()
  await expect(page.getByRole('tab', { name: 'New station' })).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('tab', { name: 'Books' })).toHaveAttribute('aria-selected', 'true')

  await page.getByRole('tab', { name: 'Music · Stats' }).click()
  await expect(page).toHaveURL(/#\/music\/Stats$/)
  await page.getByRole('button', { name: 'Close Books' }).click()
  await expect(page.getByRole('tab')).toHaveCount(1)
})

test('rating sliders compute the score through the domain module', async ({ page }) => {
  await page.goto('/#/music/Home')
  const sliders = page.getByRole('slider')
  await expect(sliders).toHaveCount(5)
  // all 10s → 100, Dragon fruit
  for (let i = 0; i < 5; i++) await sliders.nth(i).fill('10')
  await expect(page.getByText('100', { exact: true }).first()).toBeVisible()
  await expect(page.getByText('Dragon fruit').first()).toBeVisible()
})

test('header turns into a floating island on scroll', async ({ page }) => {
  await page.goto('/#/music/Home')
  const header = page.locator('header')
  const before = await header.boundingBox()
  await page.mouse.wheel(0, 600)
  await expect.poll(async () => (await header.boundingBox())!.width).toBeLessThan(before!.width)
})

test('works at 375 px without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  for (const hash of ['#/', '#/music/Home', '#/film/Home', '#/book/Library']) {
    await page.goto('/' + hash)
    await page.waitForTimeout(300)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(overflow, hash).toBeLessThanOrEqual(0)
  }
})

test('reduced motion disables animations', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('/#/music/Home')
  const anim = await page.locator('[class*="station"], .rv').first().evaluate((el) => getComputedStyle(el).animationName)
  expect(anim).toBe('none')
  await ctx.close()
})
