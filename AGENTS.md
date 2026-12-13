# Repository agent guidance

- Start with [README.md](README.md) and [AI_HANDOFF.md](AI_HANDOFF.md). This is a static website; forks require no Supabase, SMS, or deployment account.
- Check the branch and exact source before editing; keep Persian RTL and English LTR counterparts in sync. Treat historical QA and design notes as background, not current instructions.
- Run `npm run build` and `npm run check:site` using Node 24. For visitor-facing changes, also review both languages, keyboard behavior and reduced motion. Report what you did not verify.
- Use project links and synthetic fixtures. Do not add personal contact details, real health data, credentials, backend requests, tracking, or deployment changes. Route suspected exposures through [SECURITY.md](SECURITY.md).
- Graphify is optional. If installed and a local graph already exists, use it as an index, then open the source. Keep graph artifacts local; do not make generating them a prerequisite for small documentation or page edits.
