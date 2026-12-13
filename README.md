# LifeMate public website

The website is LifeMate’s front door in Persian and English. WellMate helps people organize everyday health routines; CareMate gives loved ones a way to help with permission. You can work on how the site tells that story without running the apps or connecting a health database.

[🎨 Design preview](#design-preview) · [🛠 Run locally](#run-locally) · [🧭 Repository map](#repository-map)

- [LifeMate Core](https://github.com/Hamrez95/LifeMate): Flutter apps, shared packages, backend and database migrations.
- [LifeMate Command Center](https://github.com/Hamrez95/lifemate-admin): the separate administrative interface.
- [Public collaboration issue](https://github.com/Hamrez95/LifeMate/issues/1260): coordinate cross-repository work. For a website bug or improvement, use this repository’s [issue chooser](https://github.com/Hamrez95/lifemate-web/issues/new/choose).

## Design preview

![Website preview showing the green WellMate and blue CareMate product cards on opposite sides of the LifeMate logo](.github/docs-media/website-en.webp)

*The product section, captured from the English desktop layout.* [Persian mobile preview](.github/docs-media/website-fa.webp) · [Persian RTL source](index.html) · [English LTR source](en.html)

The site pairs each product with its own illustrated companion. Run it locally to see the motion, try keyboard navigation, or turn on reduced motion and see how the layout adapts.

## What the repository ships

- Persian and English landing, privacy, and terms pages, plus a shared Persian 404 page.
- A responsive layout, a mobile navigation menu with keyboard handling, and optional motion that respects the visitor’s reduced-motion preference.
- A static Vite build with discoverability metadata and a build-output checker. The website links to GitHub for project updates; it does not collect early-access signups.

This is not the Flutter app, the Command Center, or an API. It does not implement accounts, OTP, care workflows, or health-record collection. Content and product images illustrate the project; they do not prove app availability, clinical validation, or production readiness.

## Run locally

Use Node.js **24.x** (the GitHub Actions runtime) and npm. No Supabase account, SMS provider, secret, or deployment access is needed.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run dev -- --host 127.0.0.1
```

Open the URL Vite prints. To check the same build command and output checker CI uses:

```sh
npm run build
npm run check:site
```

The build writes to `dist/`. The checker verifies the seven HTML outputs, required static files, local links and anchors, and selected patterns for direct personal contact links. It does not run a browser, validate external links, or certify accessibility or privacy. For visitor-facing changes, also review Persian RTL and English LTR at narrow and wide widths, keyboard navigation, and reduced motion.

## Versions

| Tool or dependency | Version in this repository |
| --- | --- |
| Browser runtime | HTML, CSS and vanilla JavaScript; no client framework or application backend |
| Node.js | **24.x** selected by CI; the workflow does not pin a patch release |
| npm | Provided by the selected Node.js distribution; no independent npm version pin |
| Vite (build tool) | **8.4.1**, declared in [package.json](package.json) and resolved to the same version in [package-lock.json](package-lock.json) |
| Notable Vite transitive dependencies | Rolldown **1.3.4**, Lightning CSS **1.33.0**, and PostCSS **8.5.35** in the npm lockfile |

The lockfile is the full dependency record. Cloudflare’s [Worker configuration](wrangler.jsonc) does not make Wrangler a local build dependency.

## Repository map

| Area | Source |
| --- | --- |
| Home pages | [Persian RTL](index.html), [English LTR](en.html) |
| Privacy | [Persian](privacy.html), [English](privacy-en.html) |
| Terms | [Persian](terms.html), [English](terms-en.html) |
| Not found | [Shared Persian 404](404.html) |
| Presentation and interactions | [styles.css](styles.css), [styles-fixes.css](styles-fixes.css), [script.js](script.js), [assets/](assets/) |
| Build, verification and static metadata | [vite.config.mjs](vite.config.mjs), [scripts/check-site.mjs](scripts/check-site.mjs), [robots.txt](robots.txt), [sitemap.xml](sitemap.xml), [_headers](_headers) |
| CI | [Public site build](.github/workflows/site-build.yml), [public source boundary](.github/workflows/public-source-boundary.yml) |

## Contribute

Fork this repo, branch from `main`, keep Persian and English counterparts in sync, and open a PR with the commands and manual checks you ran. [AI_HANDOFF.md](AI_HANDOFF.md) is the task map for contributors and agents; [AGENTS.md](AGENTS.md) has repository rules. Use [SECURITY.md](SECURITY.md) for private vulnerability or disclosure reports.

Keep credentials, personal contact and health data, production screenshots, and internal operational details out of source, issues, and screenshots. Public visibility is not a project-wide reuse license; code, brand, and asset rights may differ.

**Deployment is not part of contributing.** The domain `mylifemate.ir` is the project’s public site, but this README does not certify that its live deployment matches `main`. The two workflows above are checks, not deployment jobs. Use [PREVIEW.md](PREVIEW.md) for local review and preview boundaries.
