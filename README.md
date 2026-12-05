# www.craigpeters.me blag
The Blog for craigpeters.me

This is a nuxt content blag
## Nuxt Studio (production sign-in)

Studio uses a GitHub OAuth App. Callback URL: `https://www.craigpeters.me/__nuxt_studio/auth/github`

Cloudflare Worker `craigpetersme` needs these set in **both** Settings → Build → Variables and secrets (build-time, so the module is included) **and** Settings → Variables and Secrets (runtime):

| Name | Value |
|---|---|
| `STUDIO_GITHUB_CLIENT_ID` | OAuth App client ID |
| `STUDIO_GITHUB_CLIENT_SECRET` | OAuth App client secret (secret) |
| `STUDIO_GITHUB_MODERATORS` | Comma-separated GitHub emails allowed to sign in |
| `NUXT_STUDIO_AUTH_SESSION_SECRET` | Random 64-char string, runtime only (secret) — overrides the build-derived session key |

Without the client ID/secret at build time, Studio is left out of the production build.

## Social sharing previews

Pages include server-rendered Open Graph and Twitter/X large-image card metadata,
canonical URLs, and article author/publication dates. Image selection is automatic:

1. Optional `shareImage` front matter (with optional `shareImageAlt`).
2. A photo page's `pictures` image, or the first image in an article's Markdown.
3. The branded 1200 × 630 `/social/default.png` card for text-only pages.

Use public image URLs or root-relative paths such as `/uploads/photo.jpeg`.
No `/public` prefix is needed. The editable default artwork is in
`public/social/default.svg`; regenerate its PNG after editing it with Sharp.
Check the selection logic with `node --test tests/social.test.mjs`.
Social networks may cache older previews after a deployment.

## Website UI tests

The [Playwright tests](tests/ui/website.spec.js) open the deployed site in
desktop Chromium and an emulated iPhone using WebKit. They cover the homepage,
navigation and the mobile menu, opening an article, loading a full-size photo,
and finding Clarity's App Store listing and privacy policy.

### Run and review

In GitHub, open **Actions → Website UI tests**. Select **Run workflow** to
check the live site. To check a Cloudflare preview, paste its HTTPS origin in
the optional `site_url` field. Use the deployment-specific preview URL when
checking a particular commit. The workflow also runs daily at 07:23 UTC and
after pushes to `master`. On a push it waits for the Cloudflare Workers Builds
check for that commit. A pull request that edits the tests runs them against
the current live site. Preview testing happens on demand.

Open a run to see which tests passed. Download **website-ui-report** from
**Artifacts**, unzip it, and use `npm run report -- /path/to/unzipped-report`
from `tests/ui`. Failed tests include a screenshot and a browser trace.

### Run and edit locally

From the repository root, use the Node version in `.nvmrc`, then run:

```sh
cd tests/ui
npm ci
npx playwright install chromium webkit
npm test
npm run report
```

On Linux, use `npx playwright install --with-deps chromium webkit` if system
libraries are missing. To target a preview locally, run
`SITE_URL=https://your-preview.example npm test`. For one test, use
`npm test -- -g 'gallery photo'`. For a browser you can interact with, use
`npm test -- --ui`.

Edit `tests/ui/website.spec.js` to change what passes. Write each test as a
visitor journey and use accessible names such as link labels and headings for
selectors. The article and gallery checks select the first available entry,
so they continue to work when you publish new content. For a Playwright upgrade,
run `npm install -D -E @playwright/test@VERSION` in `tests/ui` and commit the
updated manifest and lockfile together.

### Trigger the suite from Cloudflare after deployment

In Workers & Pages, select the `craigpetersme` Worker and open **Settings → Build**.
Add `WEBSITE_UI_DISPATCH_TOKEN` as a secret under **Build variables and secrets**.
Use a fine-grained GitHub token restricted to this repository with **Actions: write**.
Once this script is on `master`, set the production **Deploy command** to:

```sh
npx wrangler deploy && node scripts/trigger-website-ui.mjs
```

The command dispatches **Website UI tests** after a successful production deploy.
The request uses the existing workflow's default live-site URL. Dispatch errors
appear in Cloudflare's build log, and the successful deployment keeps its status.
After verifying a production deployment produced a `workflow_dispatch` run in
GitHub Actions, remove the workflow's `push` trigger to avoid duplicate runs.
