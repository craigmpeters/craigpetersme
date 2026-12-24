# Threat model: craigpeters.me
<!-- threat-model-format: 1 -->

**Status:** Owner-approved threat model. This describes intended trust boundaries and controls visible in the repository, not a security assessment or a claim that every control is effective. Items marked `(assumed)` remain subject to operational verification.

## System

A public, primarily read-only personal website built with Nuxt, Nuxt Content and Markdown/MDC, serving articles, images, static pages and Clarity product information.
Cloudflare Workers Builds builds the site from GitHub; Wrangler serves the Nitro Worker and generated public assets (see `wrangler.toml` and `nuxt.config.ts`).
Nuxt Studio is the editorial interface; the README documents GitHub OAuth sign-in, an allowed-moderator list and runtime session-secret configuration.
GitHub `master` is configured as the publishing target; committed source and content are public. Local tests, fixtures, templates and tooling are not intended to be published as site content.
The owner operates a single publication with no reader accounts or separate customer tenants (assumed). Actual production/preview OAuth settings, branch protections, edge security policies and deployment-token permissions are managed outside this repository and must be verified by the owner (assumed).

## Principals

- P1 Anonymous visitor or automated client: anyone reaching the public site or its public HTTP interfaces. Controls: URLs, paths, query parameters, headers, cookies and request frequency. Trusted for: reading material intentionally published to the site, nothing administrative.
- P2 External content or embed provider: third-party sites and content returned by external services, including Bluesky. Controls: hosted resources, embed responses and external script behaviour. Trusted for: supplying the intended external content, not exercising editorial authority or accessing site secrets.
- P3 Repository contributor or dependency publisher: someone supplying a patch, package or proposed content change without production administrative authority. Controls: their contributions, package contents or proposed configuration. Trusted for: nothing beyond reviewed and explicitly accepted changes (assumed).
- P4 Author or moderator: an identity authorised by the owner to use the editorial workflow. Controls: content, Markdown/MDC, front matter, references to public media and publishing requests. Trusted for: authorised editorial operations, not automatically for infrastructure administration (assumed).
- P5 Website owner/operator: maintains the repository, approves publications, configures Cloudflare and manages the OAuth app and credentials. Controls: deployment configuration, access policy, secrets and authorised changes. Trusted for: authorised administration.
- P6 Hosting and identity providers: Cloudflare and GitHub, including their execution and identity services. Controls: the infrastructure and identity assertions delivered to the application. Trusted for: their documented service functions within configured account and application permissions; no blanket trust for arbitrary third-party content.

## Assets

- A1 Publication integrity: articles, images, metadata, landing pages and public policy documents accurately represent the owner's intended content.
- A2 Editorial authority: Studio sessions, verified administrator/moderator identities and the ability to commit or publish changes.
- A3 Credentials and infrastructure authority: OAuth secrets, session signing material, deployment credentials, repository tokens and the permissions those grant.
- A4 Visitor security and privacy: browser execution context, safe navigation, session isolation and protection against unauthorised disclosure.
- A5 Availability and operational cost: public site access, Worker execution and upstream service quotas.
- A6 Software and deployment integrity: reviewed source, dependency versions, build output, workflow configuration and the production release.
- A7 Editorial state: material and assets that the owner intentionally intends to publish; draft listing visibility. The public Git repository is not a confidentiality boundary.

## Wanted

- W1 Unauthorised Studio sign-in, session reuse or identity confusion that enables editing or publishing as an authorised moderator. Where: S1, S6. Why: protects editorial authority and public content integrity.
- W2 Disclosure or misuse of build/runtime secrets, repository credentials or session material, including via browser bundles, HTTP responses, public assets or automation logs. Where: S1, S2, S6. Why: protects deployment and editorial authority.
- W3 Content-derived or third-party data gaining unintended script execution, arbitrary navigation or access to another principal's browser/session context. Where: S2, S3, S4, S5. Why: protects visitors and editors from active content.
- W4 A visitor causing server-side requests outside the intended upstream trust boundary, accessing non-public resources, or causing material upstream/Worker resource abuse. Where: S4, S5. Why: protects services and operational cost.
- W5 A contribution, dependency, build setting or test workflow crossing into production deployment or secret access without the intended authorisation. Where: S1, S6. Why: protects the release chain.
- W6 Incorrect content selection, cache or publication behaviour that defeats the owner's intended editorial state or alters public metadata/media. Where: S2, S5, S6. Why: protects the integrity of the public site; do not assume committed drafts are private.
- W7 Unauthenticated or low-privilege requests causing material persistent unavailability or excessive cost, rather than merely slowing the attacker's own browser. Where: S2, S3, S4, S5, S6. Why: protects availability.

## Not wanted

<!-- No owner-approved exclusions or accepted risks have been provided. Add them only after an explicit triage decision. -->

## Validation

- V1 Identify the initiating principal, controlled input, entry point, exact code/dependency path, missing or bypassed control, reachable sink and concrete security impact. Distinguish facts observed in source from assumptions about deployment. Do not infer a vulnerability solely from a dependency name, an unusual coding pattern or a missing hardening measure.
- V2 For identity or publishing findings, demonstrate the boundary crossed and the authority gained beyond the initiating principal's legitimate permissions. Treat third-party module configuration, OAuth behaviour and live deployment settings as separate evidence.
- V3 For content/browser findings, explain who can actually supply the input and where it is rendered, identify execution/navigation context and distinguish author-controlled publication from unauthorised visitor influence. For proxy findings, establish the network destination and effect, including any dependency or platform behaviour on which the claim depends.
- V4 For dependency findings, establish the locked affected version and whether its vulnerable functionality is reachable here. For availability findings, explain why the affected resource or impact extends beyond the attacker's own request/browser.
- V5 Existing non-security regression coverage includes `node --test tests/social.test.mjs` for URL/image helpers and the Playwright suite in `tests/ui/website.spec.js` for public visitor journeys. The README also documents local diagram and maturity fixture tests. They do not establish that the security boundaries hold.
- V6 Source-only review must not execute target code, contact the live site, change content or perform real OAuth/publishing operations. If reproduction is separately authorised, use a disposable local fixture/preview and dummy accounts/secrets. Keep actual unresolved findings, evidence and credentials outside this public document.

## Surfaces

### S1 Studio authorisation and publishing

- paths: `nuxt.config.ts`, `README.md`, `package.json`, `package-lock.json`
- reached by: P1, P3, P4, P5, P6
- input: sign-in requests, OAuth identity claims, session state, editorial operations and build/runtime configuration. Runtime moderator eligibility and session validation are delegated to the Studio module; the described deployment settings require owner verification.
- invariants:
  - I1 A production build includes Studio only when both GitHub OAuth client configuration values are present (development is a separate mode). Enforced: `nuxt.config.ts` `studioEnabled` and the conditional entry in `modules`.
  - I2 The Studio publishing repository and branch are explicitly configured rather than chosen by a visitor request. Enforced: `nuxt.config.ts` `studio.repository`.
  - I3 Nuxt developer tools are enabled only in development. Enforced: `nuxt.config.ts` `devtools.enabled`.
- sinks: authenticated Studio operations, session creation and content changes to the configured GitHub branch. The required moderator and secret settings are documented in the README; their live values and the module's enforcement are not established by this model.

### S2 Public pages, content queries and publication state

- paths: `pages/**`, `app.vue`, `content.config.ts`, `content/**`, `templates/**`
- reached by: P1, P3, P4, P5
- input: public route path, queries against the content database, committed Markdown/MDC and front matter.
- invariants:
  - I4 Standalone documents, blog posts and images are mapped to separate content collections; docs exclude the posts and images subtrees. Enforced: `content.config.ts` `collections.docs`, `collections.blog`, `collections.images`.
  - I5 Homepage, post/photo indexes and recent-photo navigation omit entries marked as drafts. Enforced: `pages/index.vue` `indexPosts`/`indexImages`, `pages/posts/index.vue` `allPosts`, `pages/images/index.vue` `allImages`, `app.vue` `images`. This is a listing invariant, not proof of confidentiality or denial of direct access.
  - I6 Public content lookup uses the route path within its named collection. Enforced: `pages/[...slug].vue`, `pages/posts/[...slug].vue`, `pages/images/[...slug].vue` `queryCollection(...).path(route.path)`.
  - I7 Post and image front matter includes a typed date and boolean draft flag; image front matter includes a pictures string. Enforced: `content.config.ts` `collections.blog.schema`, `collections.images.schema`. Schema type validation is not equivalent to sanitisation or access control.
- sinks: content database queries, article DOM, public listing output, prerendered pages and client payloads.

### S3 Markdown components and diagram rendering

- paths: `components/content/Diagram.vue`, `components/DiagramViewer.vue`, `components/content/ProsePre.vue`, `components/content/MaturityAssessment.vue`, `utils/renderDiagram.ts`, `utils/diagramTemplates.ts`, `utils/cafExample.ts`, `utils/cmmiExamples.ts`, `utils/maturityExamples.ts`
- reached by: P1, P3, P4, P5
- input: authored MDC props, fenced code, Mermaid syntax and presentation strings.
- invariants:
  - I8 Each diagram render initialises Mermaid with strict security and HTML labels disabled; this setting is not selected from article props. Enforced: `utils/renderDiagram.ts` `renderDiagram`.
  - I9 Mermaid output is returned as an encoded image URL and consumed as an image; it is not inserted as inline diagram SVG markup in the article. Enforced: `utils/renderDiagram.ts` `renderDiagram`, `components/DiagramViewer.vue` image bindings.
  - I10 The diagram's fallback source and maturity-assessment labels/descriptions are rendered as Vue text interpolation. Enforced: `components/DiagramViewer.vue` fallback `pre`, `components/content/MaturityAssessment.vue` template.
- sinks: client-side parsing/rendering, browser document, diagrams and assessment display.

### S4 External embeds and server-side proxying

- paths: `server/api/bluesky-proxy.get.ts`, `components/content/Bluesky.vue`, `nuxt.config.ts`
- reached by: P1, P2, P3, P4
- input: public query parameters, authored embed URL, external response data and upstream script resources.
- invariants:
  - I11 The application explicitly selects the initial Bluesky oEmbed destination; request query values are passed as query data rather than used as the fetch URL. Enforced: `server/api/bluesky-proxy.get.ts` default handler.
  - I12 The additional Bluesky proxy rule has a fixed configured upstream. Enforced: `nuxt.config.ts` `nitro.routeRules`.
  - I13 The script source selected by the embed component is a fixed external Bluesky endpoint, not the article's URL prop. Enforced: `components/content/Bluesky.vue` `onMounted`. This does not establish the integrity of the response or of any downstream redirects.
- sinks: Worker outbound requests, upstream quotas and HTML/script rendering in the reader's browser.

### S5 Media, metadata, links and static assets

- paths: `app.vue`, `composables/useSocialMeta.ts`, `utils/social.mjs`, `components/content/ProseImg.vue`, `public/**`, `nuxt.config.ts`
- reached by: P1, P2, P3, P4, P5
- input: route paths, front matter, Markdown image references, media attributes and public uploads.
- invariants:
  - I14 Social URL helper returns only HTTP or HTTPS URLs; invalid or other-scheme image candidates fall back through the defined selection order. Enforced: `utils/social.mjs` `absoluteUrl` and `socialImage`. The helper permits intentional external HTTP(S) images.
  - I15 Social metadata is produced via the Nuxt SEO/head APIs; canonical and preview image URLs use the shared helper. Enforced: `composables/useSocialMeta.ts` `useSocialMeta`.
  - I16 The runtime image configuration selects a static provider outside development. Enforced: `nuxt.config.ts` `image.provider`. Do not assume this configuration alone is a network-security policy.
  - I21 External social links in both navigation layouts open separate tabs with explicit opener isolation. Enforced: `app.vue` mobile and desktop external anchors (`target="_blank" rel="noopener"`).
- sinks: public assets, browser image loads, page metadata and social crawler-visible URLs.

### S6 Build, dependency and deployment automation

- paths: `wrangler.toml`, `nuxt.config.ts`, `package.json`, `package-lock.json`, `.nvmrc`, `.gitignore`, `.github/workflows/website-ui.yml`, `scripts/trigger-website-ui.mjs`, `tests/**`, `README.md`
- reached by: P3, P4, P5, P6
- input: committed code/content, dependency manifests and lockfiles, workflow inputs, branch identity and configured deployment secrets.
- invariants:
  - I17 Wrangler's Worker entry and asset binding are explicitly set to generated output rather than a visitor-selected path. Enforced: `wrangler.toml` `main` and `assets.directory`.
  - I18 The website UI test workflow requests only read access to repository contents and disables checkout credential persistence. Enforced: `.github/workflows/website-ui.yml` `permissions.contents` and checkout `persist-credentials`.
  - I19 The post-deployment test dispatch runs only when the build branch is master and a dispatch token is present; the dispatch destination and ref are fixed. Enforced: `scripts/trigger-website-ui.mjs` branch/token conditions, endpoint, request body.
  - I20 The dispatch script logs status or deployment identity, not the token or authorisation header. Enforced: `scripts/trigger-website-ui.mjs` response/error handling.
- sinks: dependency/install/build execution, Worker publication, GitHub API calls, workflow artifacts and build logs. Actual Cloudflare/GitHub account permissions, PR-preview secret isolation and branch protection rules are owner verification items.

## Global invariants

- G1 The development-mode exception to Studio’s production build gate and the developer-tools switch are build-time configuration, not selected by ordinary visitor requests. Enforced: `nuxt.config.ts` build-time `studioEnabled`, `devtools.enabled`.
- G2 Source-controlled build and deployment targets are explicit. Enforced: `nuxt.config.ts` `studio.repository`, `wrangler.toml` `main`/`assets`, `scripts/trigger-website-ui.mjs` fixed endpoint/ref.
- G3 Ordinary local environment files and generated application output are excluded from Git by repository ignore rules. Enforced: `.gitignore` entries `.env`, `.nuxt`, `.output`. Ignore rules alone do not prevent secret disclosure; never commit real credentials or confidential content.

Maintenance: verify deployment assumptions against actual production and preview configuration, and update the threat model when trust boundaries, publication behaviour, priorities or formally accepted exclusions change.
