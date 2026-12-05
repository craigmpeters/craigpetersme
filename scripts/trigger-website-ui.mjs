const { WORKERS_CI_BRANCH, WORKERS_CI_COMMIT_SHA, WEBSITE_UI_DISPATCH_TOKEN } = process.env

if (WORKERS_CI_BRANCH !== 'master') {
  console.log('Website UI dispatch is only enabled for production builds from master.')
} else if (!WEBSITE_UI_DISPATCH_TOKEN) {
  console.warn('Website UI tests were not dispatched. Set the WEBSITE_UI_DISPATCH_TOKEN build secret.')
} else {
  const endpoint = 'https://api.github.com/repos/craigmpeters/craigpetersme/actions/workflows/website-ui.yml/dispatches'
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${WEBSITE_UI_DISPATCH_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'craigpetersme-workers-build',
      },
      body: JSON.stringify({ ref: 'master' }),
      signal: AbortSignal.timeout(15_000),
    })
    if (!response.ok) {
      console.warn(`Website UI dispatch failed with HTTP ${response.status}. Run Website UI tests manually in GitHub Actions.`)
    } else {
      console.log(`GitHub accepted the Website UI dispatch for Cloudflare deployment ${WORKERS_CI_COMMIT_SHA}.`)
    }
  } catch {
    console.warn('Could not reach GitHub to dispatch Website UI tests. Run them manually in GitHub Actions.')
  }
}
