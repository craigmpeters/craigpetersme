// Run against the local fixture only. See README for setup.
import { chromium, expect } from '@playwright/test'

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, colorScheme: 'light' })
  await page.goto('http://localhost:3030/diagram-test/')
  const figures = page.locator('figure.diagram')
  const drawings = page.locator('figure.diagram > button img, figure.diagram > img')
  await expect(drawings).toHaveCount(11, { timeout: 30000 })
  await expect(figures.last()).toContainText('bad syntax')
  await expect(figures.last().getByRole('status')).toBeVisible()
  await expect(page.locator('pre.language-js')).toContainText('const foo = 42')
  await expect(figures.nth(1).locator('button')).toHaveCount(0)
  for (const [i, label] of ['Firewall', 'Client', 'Foo', 'First'].entries()) {
    expect(decodeURIComponent(await drawings.nth(i).getAttribute('src'))).toContain(label)
  }
  const light = await drawings.first().getAttribute('src')
  const fixed = await drawings.nth(1).getAttribute('src')
  await figures.first().getByRole('button').click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page.locator('figure.diagram.night')).toHaveCount(12)
  await expect(drawings).toHaveCount(11)
  expect(await drawings.first().getAttribute('src')).not.toBe(light)
  expect(await drawings.nth(1).getAttribute('src')).toBe(fixed)
  await expect.poll(() => drawings.evaluateAll(images => images.every(img => img.naturalWidth > 0))).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
} finally {
  await browser.close()
}
