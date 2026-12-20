# Content templates

Copy a template into `content/` (or create the file in Nuxt Studio and paste the front matter).

| Template | Copy to | URL |
|---|---|---|
| `post.md` | `content/posts/<slug>.md` | `/posts/<slug>` |
| `image.md` | `content/images/<slug>.md` | `/images/<slug>` |
| `page.md` | `content/<path>.md` | `/<path>` |

Rules (enforced by `content.config.ts`):

- `date` must be ISO 8601 UTC, e.g. `2026-04-22T00:00:00.000Z`. Other formats (like `2026-04-22 00:00:00`) make Nuxt Studio report a conflict with GitHub.
- `draft: true` hides a post/photo from the home page and lists; set it to `false` to publish.
- Use lowercase-hyphenated slugs for file names.
- Put images in `public/uploads/` and reference them as `/uploads/<file>`; resize large photos before uploading (originals over ~2 MB slow the build).
- Don't add Hugo front matter (`+++`, `aliases`, `seo: … file`) or trailing spaces at the end of lines.

For photo entries, turn on **AI Generated** in Nuxt Studio's front matter editor or set `aiGenerated: true` in the Markdown front matter. This displays a robot icon and an **AI Generated Content** caption on the photo page and its thumbnails.

## Article image layout

Images are responsive and have no lightbox. Alt text is not shown as a caption.

```md
![Email Icon](/uploads/IMG-3805.jpeg){float="left" size="small"}

![A mountain landscape](/uploads/photo.jpeg){caption="Looking towards Loch Tulla"}

![An illustration of a mountain landscape](/uploads/illustration.jpeg){:ai-generated="true"}
```

Use `float="left"` or `float="right"` to wrap article text around an image.
Floats activate when the article reaches its `sm` width (576px); otherwise
they stack and centre. This uses the article width, allowing for the sidebar,
rather than the screen width. Configure it with `theme.extend.articleScreens.sm`
in `tailwind.config.js`; the site-wide Tailwind `sm` stays at 640px.
`size="small"` caps width at 200px,
`medium` at 320px, and `full` fills the article (the default). Floats default
to medium when size is omitted. Explicit width/height dimensions are supported;
images always shrink to fit and retain their proportions. Captions are opt-in
using `caption`, independently of accessible alt text. No front matter is needed.

Add `:ai-generated="true"` to an image's Markdown attributes to show the disclosure below it. You can combine it with an ordinary caption.

Below 768px, a blurred copy of each image extends behind it to both screen
edges. The original stays sharp at its chosen size, with captions below the
background. Images that are currently floating omit the background so it
doesn't extend behind the adjacent text. This is automatic.

## Maturity assessment

In Nuxt Studio, type `/`, choose **Maturity Assessment** and open its properties.
The default example asks what happens when a patch is ready halfway through a
sprint. Each block describes one practice. Readers can compare the descriptions
with their last real incident. The block collects no answers and assigns no score.

Choose **Framework** to select the terminology. Existing blocks keep the
original five levels when the field is omitted.

| Framework | Scope | Editable fields |
| --- | --- | --- |
| `custom` | Original delivery model, 1–5 | `reactive` through `adaptive` |
| `cmmi-maturity` | Organisational maturity, 0–5 | `level0` through `level5` |
| `cmmi-capability` | Individual practice area, 0–3 | `level0` through `level3` |
| `ncsc-caf` | NCSC contributing outcome, unnumbered | `notAchieved`, `partiallyAchieved`, `achieved` |

The [security roadmap](security-maturity-roadmap.md) is a ready-to-paste
article section with both CMMI views and a CAF example. Each CMMI view has its own example.
They illustrate [CMMI terminology](https://cmmiinstitute.com/learning/appraisals/levels)
and do not assign a rating. The roadmap uses the NCSC Cyber Assessment
Framework separately to ask about evidence of risk reduction.

```md
::maturity-assessment{framework="cmmi-maturity"}
::

::maturity-assessment{framework="cmmi-capability"}
::
```

To write your own CMMI example, set **Starting example** to `custom`.
Fill in the title, question, applicable numbered descriptions and evidence.
Missing levels stay hidden. The original five description fields are ignored
in CMMI views, and capability ignores levels 4 and 5. Clear any title,
question, evidence or numbered overrides when switching to another topic.

For the original `custom` framework, choose **Starting example** to switch between deployment, intelligence,
visibility, risk, remediation, assurance, resilience and governance. The
[examples](../utils/maturityExamples.ts) are illustrative. Any fields you
fill in override the example, even after switching examples. Clear an override
to restore that field. Choose **custom** to use only your own text. Empty
levels are omitted and the remaining levels keep their numbers.

In Markdown, a complete example takes two lines.

```md
::maturity-assessment{example="risk"}
::
```

For a custom block, use the following structure. Describe observable behaviour
at each level and finish with a question the reader can answer from records.

```md
::maturity-assessment
---
example: custom
title: Supplier notifications
question: Who acts when a supplier publishes an urgent advisory?
reactive: Someone forwards an email to a colleague.
managed: A named team checks a shared inbox each morning.
accelerated: Incoming notices create tickets for a triage team.
eventDriven: The notice reaches affected service owners immediately and escalates if nobody responds.
adaptive: Teams use missed alerts to test and refine routing rules under review.
evidence: Trace the last out-of-hours alert to the person who acknowledged it.
---
::
```

### NCSC Cyber Assessment Framework

Select **ncsc-caf** in Studio to show an illustrative assessment of
[B4.d Vulnerability Management](https://www.ncsc.gov.uk/files/NCSC-Cyber-Assessment-Framework-4.0.pdf#page=45).
The descriptions are examples of evidence for each judgement. The block does
not score a service or convert CMMI levels into CAF outcomes.

```md
::maturity-assessment{framework="ncsc-caf"}
::
```

For another contributing outcome, set **Starting example** to **custom**,
enter the title and question, and fill in the relevant CAF fields. Omit
`partiallyAchieved` where the NCSC provides only two judgements. In custom
mode blank fields stay hidden. Otherwise blank fields use the B4.d text.
Use **Evidence prompt** to suggest records readers can check.

### Local smoke test

Run `npm ci` at the root and in `tests/ui`, then install Chromium with
`npx playwright install chromium` in `tests/ui`. For local testing only,
copy `tests/fixtures/maturity-check.md` to `content/posts/maturity-check.md`.
Run `npm run dev -- --port 3030` and, from the root in a second terminal,
run `node tests/ui/maturity.mjs`. Remove the copy before publishing.
