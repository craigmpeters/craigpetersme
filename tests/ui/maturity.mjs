// Run locally with the fixture in tests/fixtures. See templates/README.md.
import { chromium, expect } from '@playwright/test'

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, colorScheme: 'light' })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('http://localhost:3030/posts/maturity-check/')
  const blocks = page.locator('article .assessment')
  await expect(blocks).toHaveCount(14)
  await expect(blocks.first()).toContainText('halfway through a sprint')
  for (let i = 0; i < 9; i++) {
    const block = blocks.nth(i)
    if (i === 1) {
      await expect(block.locator('li')).toHaveCount(2)
      await expect(block.locator('li').last()).toHaveAttribute('value', '4')
      await expect(block).toContainText('A notification starts a review.')
      await expect(block.locator('footer')).toHaveCount(0)
    } else {
      await expect(block.locator('li')).toHaveCount(5)
      await expect(block.locator('footer')).toContainText('Evidence to check')
    }
  }
  const ids = await blocks.evaluateAll(items => items.map(el => el.getAttribute('aria-labelledby')))
  expect(new Set(ids).size).toBe(14)
  const labels = ['Incomplete', 'Initial', 'Managed', 'Defined', 'Quantitatively Managed', 'Optimizing']
  for (const [index, count] of [[9, 6], [10, 4]]) {
    const block = blocks.nth(index)
    await expect(block.locator('li strong')).toHaveText(labels.slice(0, count))
    await expect(block.locator('.number')).toHaveText(labels.slice(0, count).map((_, i) => String(i)))
    await expect(block.locator('footer')).toContainText('Illustrative example')
  }
  await expect(blocks.nth(11).locator('.number')).toHaveText(['0', '3'])
  await expect(blocks.nth(11)).toContainText('Shared approach')
  await expect(blocks.nth(11)).not.toContainText('Outside the scale')
  await expect(blocks.nth(11)).not.toContainText('Legacy text')
  const caf = blocks.nth(12)
  await expect(caf.locator('dt')).toHaveText(['Not Achieved', 'Partially Achieved', 'Achieved'])
  await expect(caf.locator('ol, .number')).toHaveCount(0)
  await expect(caf.locator('h2')).toContainText('B4.d')
  await expect(caf.locator('footer a')).toHaveAttribute('href', /ncsc\.gov\.uk.*pdf#page=45/)
  await expect(caf.locator('footer')).toContainText('Evidence to check')
  const custom = blocks.nth(13)
  await expect(custom.locator('dt')).toHaveText(['Not Achieved', 'Achieved'])
  await expect(custom.locator('dd')).toHaveText(['Missing controls', 'Verified controls'])
  await expect(custom).not.toContainText('B4.d')
  await expect(custom).not.toContainText('Unrelated CMMI text')
  await expect(custom.locator('footer a')).toHaveAttribute('href', /collection\/cyber-assessment-framework$/)
  const surface = () => caf.locator('header').evaluate(el => getComputedStyle(el).backgroundColor)
  const light = await surface()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect.poll(surface).not.toBe(light)
  await page.setViewportSize({ width: 1280, height: 900 })
  await expect(caf).toBeVisible()
  expect(errors).toEqual([])
} finally {
  await browser.close()
}
