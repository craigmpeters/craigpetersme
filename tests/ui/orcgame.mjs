// Run on a local build or a preview. No Game Center account or real room needed.
import { chromium, expect } from '@playwright/test'

const baseURL = process.env.SITE_URL || 'http://localhost:3030'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 320, height: 720 } })
  const page = await context.newPage()
  const association = await context.request.get('/.well-known/apple-app-site-association', { maxRedirects: 0 })
  expect(association.status()).toBe(200)
  expect(association.headers()['content-type']).toMatch(/^application\/json\b/)
  expect((await association.json()).applinks.details).toContainEqual({
    appIDs: ['4VL692ZU4A.me.craigpeters.OrcGame'],
    components: [{ '/': '/orcgame/join/??????' }]
  })

  const invite = '/orcgame/join/004217'
  const response = await page.goto(invite)
  expect(response.status()).toBe(200)
  expect(response.headers()['cache-control']).toContain('no-store')
  expect(response.headers()['referrer-policy']).toBe('no-referrer')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  await expect(page.getByText('004217', { exact: true })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await expect(page.getByRole('button', { name: 'Previous', includeHidden: true })).toHaveCount(0)
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.getByRole('button', { name: 'Copy code' }).click()
  await expect(page.getByRole('status')).toContainText('Copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('004217')

  for (const path of ['12345', '1234567', '00x217', '123456/extra', '１２３４５６', '004217?expires=oops']) {
    const malformed = await page.goto('/orcgame/join/' + path)
    expect(malformed.status()).toBe(404)
    await expect(page.getByRole('heading', { name: 'Invalid invitation' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Copy code' })).toHaveCount(0)
  }
  await page.goto(invite + '?expires=1700000000')
  await expect(page.getByRole('heading', { name: 'Invitation expired' })).toBeVisible()
  await expect(page.getByText('004217', { exact: true })).toHaveCount(0)
  await page.goto(invite + '?expires=' + (Math.floor(Date.now() / 1000) + 5))
  await expect(page.getByRole('button', { name: 'Copy code' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Invitation expired' })).toBeVisible({ timeout: 9000 })
  console.log('OrcGame association and invite checks passed')
} finally {
  await browser.close()
}
