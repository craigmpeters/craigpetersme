import { defineConfig, devices } from '@playwright/test'

const site = new URL(process.env.SITE_URL || 'https://www.craigpeters.me')
if (!['http:', 'https:'].includes(site.protocol) || site.username || site.password || site.href !== `${site.origin}/`) {
  throw new Error('SITE_URL must be a site origin such as https://www.craigpeters.me')
}

export default defineConfig({
  testDir: '.',
  timeout: 40_000,
  expect: { timeout: 10_000 },
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  failOnFlakyTests: !!process.env.CI,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: site.origin,
    navigationTimeout: 25_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-webkit', use: { ...devices['iPhone 15'] } },
  ],
})
