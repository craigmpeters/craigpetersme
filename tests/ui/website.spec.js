import { expect, test } from '@playwright/test'

// The site currently renders its main content in a div with this ID.
const content = (page) => page.locator('#main')

test('the homepage loads and fits the viewport', async ({ page, baseURL }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))

  const response = await page.goto('/', { waitUntil: 'domcontentloaded' })

  expect(response?.status()).toBe(200)
  expect(new URL(page.url()).origin).toBe(baseURL)
  await expect(page).toHaveTitle(/Craig Peters/i)
  await expect(content(page).getByRole('heading', { name: 'Recent Writing' })).toBeVisible()
  await expect(content(page).getByRole('heading', { name: 'Recent Photos' })).toBeVisible()
  await expect.poll(() => page.evaluate(() => {
    const { clientWidth, scrollWidth } = document.documentElement
    return scrollWidth - clientWidth
  }), { message: 'The page should fit without horizontal scrolling' }).toBeLessThanOrEqual(1)
  expect(errors, 'Uncaught JavaScript errors on the homepage').toEqual([])
})

for (const section of [
  { name: 'Writing', path: /^\/posts\/?$/ },
  { name: 'Photos', path: /^\/images\/?$/ },
  { name: 'About', path: /^\/about\/?$/ },
]) {
  test(`the main menu opens ${section.name} and can return home`, async ({ page, isMobile }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    const menu = page.getByRole('button', { name: 'Open menu', exact: true })

    if (isMobile) {
      await menu.click()
      await expect(page.getByRole('button', { name: 'Close menu', exact: true })).toBeVisible()
    }

    await page.getByRole('link', { name: section.name, exact: true }).click()
    await expect(page).toHaveURL((url) => section.path.test(url.pathname))
    await expect(content(page).getByRole('heading', { name: section.name, exact: true })).toBeVisible()

    if (isMobile) {
      await expect(menu).toBeVisible()
      await expect(page.getByRole('link', { name: section.name, exact: true })).toBeHidden()
    }

    await page.getByRole('link', { name: 'craigpeters dot me', exact: true }).click()
    await expect(page).toHaveURL((url) => url.pathname === '/')
    await expect(content(page).getByRole('heading', { name: 'Recent Writing' })).toBeVisible()
  })
}

test('a reader can open an article from Writing', async ({ page }) => {
  await page.goto('/posts/', { waitUntil: 'domcontentloaded' })
  const firstArticle = content(page).getByRole('heading', { level: 3 }).getByRole('link').first()
  await expect(firstArticle).toBeVisible()
  const title = (await firstArticle.innerText()).trim()

  await firstArticle.click()

  await expect(page).toHaveURL((url) => /^\/posts\/.+/.test(url.pathname))
  await expect(content(page).getByRole('heading', { level: 1, name: title, exact: true })).toBeVisible()
  await expect(content(page).getByRole('article')).toHaveText(/\S/)
})

test('a visitor can open a gallery photo and the image loads', async ({ page }) => {
  await page.goto('/images/', { waitUntil: 'domcontentloaded' })
  await expect(content(page).getByRole('heading', { name: 'Photos', exact: true })).toBeVisible()
  await content(page).getByRole('link').filter({ has: page.getByRole('img') }).first().click()

  await expect(page).toHaveURL((url) => /^\/images\/.+/.test(url.pathname))
  const photo = content(page).getByRole('figure').getByRole('img')
  await expect(photo).toBeVisible()
  await expect(photo).toHaveAttribute('alt', /\S/)
  await expect.poll(() => photo.evaluate((image) => image.complete && image.naturalWidth > 0), {
    message: 'The browser should decode the gallery image',
  }).toBe(true)
})

test('the Clarity landing page links to its App Store listing and privacy policy', async ({ page }) => {
  const response = await page.goto('/clarity/', { waitUntil: 'domcontentloaded' })

  expect(response?.status()).toBe(200)
  await expect(page).toHaveTitle(/Clarity/i)
  const storeLink = content(page).getByRole('link', { name: 'Download Clarity on the App Store' })
  await expect(storeLink).toBeVisible()
  await expect(storeLink).toHaveAttribute('href', /^https:\/\/apps\.apple\.com\/.*\/6751516278(?:\?|$)/)

  await content(page).getByRole('link', { name: 'Privacy policy', exact: true }).click()
  await expect(page).toHaveURL((url) => /^\/clarity\/privacy\/?$/.test(url.pathname))
  // Cloudflare can serve the standalone privacy HTML as well as the Nuxt page.
  await expect(page.getByRole('heading', { name: /^Summary of Key Points$/i })).toBeVisible()
  await expect(page.getByText(/Download and use our mobile application \(Clarity Task Manager\)/i)).toBeVisible()
})
