# LifeMate Public Website

Public-facing static marketing website for **LifeMate**, intended for `https://mylifemate.ir`.

## Stack and local build

- Static HTML, CSS and vanilla JavaScript
- Vite 8
- No application backend, account system or runtime API
- Install dependencies with `npm ci` and build with `npm run build`; generated files are written to `dist/`

## Hosting and deployment

The live `mylifemate.ir` domain was observed on the Cloudflare Worker named `lifemate-web`, which serves static assets. The Worker was last observed deployed through Wrangler on 7 December 2026. A GitHub-connected automatic deployment was not found in the connected Cloudflare account, so do not assume that pushing to `main` deploys the site.

Before deploying, confirm the current Worker, route, branch, environment and preview settings with the maintainer. Do not add production tokens or a GitHub deployment secret as part of routine documentation changes. Preview builds must retain `noindex,nofollow` in HTML, `_headers` and `robots.txt`.

## Public-content boundary

This repository and website are public. Do not commit internal financial projections, funding terms, private roadmap details, credentials, tokens, private API URLs, personal medical data, internal screenshots or unreleased feature inventories.

Keep public messaging focused on LifeMate as the ecosystem and on **WellMate** and **CareMate** as the current product pillars. Do not claim that apps are publicly released, clinically validated or production ready without current evidence.

AI agents and contributors should start with [AI_HANDOFF.md](AI_HANDOFF.md) before changing the public website. No project-wide reuse license has been identified for this repository; public visibility does not grant permission to reuse its code, brand or assets.
