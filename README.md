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
after a successful Cloudflare production deployment from `master`. A pull
request that edits the tests runs them against the current live site. Preview
testing happens on demand.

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
Automatic runs from Cloudflare appear as `workflow_dispatch` in GitHub Actions.

## Diagrams in Nuxt Studio

Type `/`, choose **Diagram**, then open its properties. Choose a template to
preview an example. The default is architecture. Network, authentication,
API, comparison, decision, process and sequence are also available.

Paste Mermaid into **Mermaid source** to replace the example. The first
line determines the diagram type. Choosing a template never overwrites your
text. Clear the source to return to the example. To adapt a starter, copy
its text from [diagramTemplates.ts](utils/diagramTemplates.ts).

```text
flowchart TD
  Browser --> Proxy:::infrastructure
  Proxy --> Blog:::application
  Blog --> DB[(Posts)]:::database
```

Flowcharts starting with `flowchart` or `graph` can use the shared roles
`external`, `infrastructure`, `application`, `security`, `database` and
`messaging`. Set a descriptive text alternative and optionally a title or
caption. Auto follows the page theme. Light and dark lock the palette.
Turn off fullscreen to hide the expand button.

In Markdown, use a fenced `mermaid` block for a quick diagram. For more
control, use the Diagram component with a nested code block as below.
An explicit source property takes precedence over nested code.

````md
::diagram
---
title: Request flow
alt: The browser requests posts from the blog API.
theme: auto
fullscreen: true
---
```text
sequenceDiagram
  Browser->>API: GET /posts
  API-->>Browser: Posts
```
::
````

Rendering runs in the browser. Readers without JavaScript see the source.
Invalid syntax keeps the source visible with a message.

### Local diagram smoke test

Install the dependencies in the project root and in tests/ui with npm ci.
Install Chromium with `npx playwright install chromium` in tests/ui.
From the project root, copy tests/fixtures/diagram-test.md into content/
and run `npm run dev -- --port 3030`. In another terminal, run
`node tests/ui/diagrams.mjs` from the root. Remove the temporary content
file afterwards so the test article stays out of the published site.

## OrcGame invitations

Share links on `https://www.craigpeters.me/orcgame/join/004217`. Use the
`www` host directly because the apex redirects and Apple requires the
[association file](https://www.craigpeters.me/.well-known/apple-app-site-association)
to load over HTTPS without a redirect.

The final path segment is exactly six ASCII digits, including leading zeroes.
The optional `expires` query parameter is the original room search deadline
in Unix seconds (10 digits). A browser can show the code and joining steps,
but cannot check whether the host is still waiting. Never treat an invite
as proof of identity. Anyone who has the link has the code.

The iOS target needs `applinks:www.craigpeters.me` in Associated Domains.
Verify its signed application identifier matches the one in the association
file. Apple’s six question marks restrict the path length. The app must still
validate the host, path, digits and deadline before offering to join.

After installing the root and UI test dependencies, run `npm run build` and
`npx wrangler dev --local --port 3030`. In another terminal, run
`node tests/ui/orcgame.mjs` with Chromium installed as described above.
Use `SITE_URL` to test a preview or the live site after deployment. Check
the app handoff separately by tapping a shared link in Messages on an iPhone.
