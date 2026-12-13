# Preview and release boundaries

For contribution review, start from `main`; no remote preview branch or Cloudflare login is required. Install with Node 24 and `npm ci --ignore-scripts --no-audit --no-fund`, then run `npm run dev -- --host 127.0.0.1` and use the local URL Vite prints.

Check the Persian and English home, privacy, and terms pairs. Review the mobile navigation with keyboard and touch, check reduced motion where relevant, and run `npm run build` followed by `npm run check:site`. See [README.md](README.md#repository-map) for the routes and [AI_HANDOFF.md](AI_HANDOFF.md) for changes that need additional review.

## Hosted previews and live release

Preview and release branch names may remain in Git history, but are not the standard contribution path. Do not assume a push publishes a hosted preview or updates the public Worker. The current `main` workflows build and check source; neither deploys it.

Any hosted preview or release needs a separately coordinated change. Preserve existing no-index directives for non-production previews; do not alter crawling directives, the Worker, routes, domains, or deployment settings as part of routine contribution work.
