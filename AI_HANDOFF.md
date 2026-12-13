# Website handoff for contributors and agents

Start with the [README](README.md) for scope, stack versions, and the complete page map. Read [AGENTS.md](AGENTS.md) before editing. This repo owns the public static site, not mobile, healthcare APIs, or Command Center.

| Task | Touch first | Verify |
| --- | --- | --- |
| Homepage copy or layout | [index.html](index.html), [en.html](en.html), shared [styles.css](styles.css) and [styles-fixes.css](styles-fixes.css) | Both languages at narrow and wide widths; equivalent visitor claims |
| Menu or motion | [script.js](script.js) and matching HTML data attributes | Keyboard, Escape/focus, small-screen menu and reduced motion |
| Privacy or terms copy | The paired legal pages in the [page map](README.md#repository-map) | Consistent wording, correct locale links, no unsupported product or privacy assurance |
| Add or change a page or asset | [vite.config.mjs](vite.config.mjs), [scripts/check-site.mjs](scripts/check-site.mjs), and relevant sitemap/robots metadata | Build output, local links, and indexing directives |
| Requests involving mobile apps, APIs, admin, or live infrastructure | Cross-repository links in the [README](README.md) | Keep the request out of the website unless an actual visitor-facing change is needed |

Use Node 24, `npm ci --ignore-scripts --no-audit --no-fund`, `npm run build`, and `npm run check:site`. For visual review use the [local preview guidance](PREVIEW.md). Record what you did not test; a passing build does not verify the live Worker, external services, or mobile product behavior. Root-level design and QA documents marked **Historical** are background, not current instructions or evidence of current browser coverage.

## Public boundary

Use synthetic examples and project links rather than individual profiles or contact details. Do not add a connection to Auth, healthcare records, Admin APIs, Supabase Storage, or internal dashboards; do not add data collection or analytics without an approved design and reviewed disclosures. Do not publish private assets, credentials, or unsupported launch and clinical claims. Use [SECURITY.md](SECURITY.md) for a suspected exposure, not a public issue.

Contributors do not need to deploy, alter routes, change preview indexing, or access the hosting account. Treat an approved source PR and a live release as separate outcomes.
