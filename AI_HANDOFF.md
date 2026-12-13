# LifeMate public website handoff

This repository is the static public-facing website for LifeMate. It is separate from the Flutter clients, Supabase healthcare API and Command Center. Keep it suitable for anonymous visitors and avoid adding paths that expose operational systems.

## Start here

1. Read [AGENTS.md](AGENTS.md) for repository and release rules.
2. Read [README.md](README.md) for hosting configuration and public-content boundaries.
3. Review the relevant page, styles, script and legal pages before changes. The Persian landing page is `index.html`, the English page is `en.html`, localized legal pages are `privacy*.html` and `terms*.html`, and `script.js` handles client-side interactions.
4. Check `git status`, current branch, recent commits and open PRs before editing.

## Runtime boundary

The site is static HTML, CSS, JavaScript and media assets. A fork needs no Supabase, SMS, account, API keys or secrets. The site does not collect early-access signups; its links take visitors to the project on GitHub for updates. Ordinary collaboration goes through the [public project issue](https://github.com/Hamrez95/LifeMate/issues/1260); use [SECURITY.md](SECURITY.md) for private reporting. Do not connect this public visitor path to production Auth, healthcare records, Admin APIs, Supabase Storage or internal dashboards. Do not add a form backend or analytics collector without reviewing privacy disclosures and obtaining an approved design.

## Safe review

Use synthetic examples. Public imagery and copy must not reveal a real person's health details, phone, account, private roadmap, internal screenshots or credentials. Do not claim the apps are publicly released, clinically validated or production ready unless current evidence supports the exact statement. Use project-owned links instead of personal profiles, contact addresses or biographies. The site source is publicly visible, but no project-wide reuse license has been identified. Brand and asset permissions are separate.

## Local verification

Use the Node version required by the current CI or hosting workflow, then run `npm ci --ignore-scripts`, `npm run build` and `npm run check:site`. Preview branches carry `noindex,nofollow` in HTML, `_headers` and `robots.txt`. Preserve those directives on preview and remove them only as part of an approved production release. `main` is the production branch. Review deployment settings and the Worker route against current Cloudflare state before any release change.

For documentation-only changes, check links and the exact diff. For user-facing changes, verify Persian RTL and English LTR, responsive layout, legal-page links and accessibility behavior on the local build.
