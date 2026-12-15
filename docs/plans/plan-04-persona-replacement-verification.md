# Plan: Verify the persona replacement end-to-end

## Spec

Goal: collect checkable evidence that every verification area requested by the user — information, tags, SEO words, images, Open Graph tags, descriptions, AI-optimized terms/descriptions, and sitemap — matches the canonical README-derived fact sheet and user decisions, with zero legacy persona residual. Verification has two stages: local preview checks that must pass immediately, and production checks on `https://carlosuzt.com` that remain blocked until the domain is purchased, configured, and pointed at Netlify.

Assumptions:

- `docs/persona-canonical.md` is the acceptance reference. Any claim not in it (or in the README) fails verification.
- `https://carlosuzt.com` is the chosen canonical origin but is not live yet. Local checks run against the code fallback; production checks must not be claimed as passed until DNS/TLS/Netlify are configured.
- Evidence is recorded in the plan checkboxes/execution notes and `docs/seo.md` where relevant; do not rely on visual inspection alone for metadata or sitemap checks.

## Phase 1: Local content, metadata, AI, and asset verification

- [ ] **Information:** compare every fact, heading, service, proof item, link, and contact detail on `/`, `/stack`, `/llms.txt`, and JSON-LD against `docs/persona-canonical.md`; confirm every README section is represented, all URLs are README/user-approved, and no placeholder or unsupported claim remains.
- [ ] **Legacy purge:** run the deny-list search over all tracked files excluding `docs/plans/` and `docs/readme-github.md` and confirm zero matches; check package metadata, docs, and filenames; inspect the new favicon and OG PNGs for any old name/domain/glyph.
- [ ] **Tags, descriptions, and Open Graph:** fetch local preview SSR HTML for `/` and `/stack`; assert one title, one meta description, new author, one canonical, `og:title`, `og:description`, `og:type`, absolute `og:url`, `og:image` with width/height/alt, `twitter:card`, `twitter:image`, and alt text per route; assert titles/descriptions are unique and `?case=` does not change the canonical.
- [ ] **SEO words and AI-optimized terms:** compare metadata, headings, body copy, JSON-LD, and `/llms.txt` against the fact sheet's SEO/AEO term list; confirm README-grounded terms are present (for example software architecture, AI agent integration, MCP/evals/guardrails, automation, Laravel, React, TypeScript, Python, Nx monorepo, SEO/AEO landing pages, Venezuela emergency software) without legacy terms or keyword stuffing; confirm `/llms.txt` includes identity, role, location, services, systems, stack, public work, contact, GitHub, and origin.
- [ ] **Structured data and sitemap:** parse the JSON-LD on `/` and `/stack`, assert Person fields (name, jobTitle, email, location, `sameAs` GitHub) and all nested `@id` references resolve; fetch `/sitemap.xml` and assert 200 XML content type with exactly `https://carlosuzt.com/` and `https://carlosuzt.com/stack`; fetch `/robots.txt` and confirm the same `Sitemap:` origin and no `Disallow`; confirm `/llms.txt` is `text/plain` and intentionally absent from the sitemap.
- [ ] **Images:** confirm `public/og/home.png` and `public/og/stack.png` are 1200×630, under ~300 KB, readable at 600 px wide, and show the new identity/role/origin; confirm favicon SVG/ICO exist, have the new aria-label/monogram, and are served correctly; confirm OG image URLs return 200 `image/png` and alt text is accurate.
- [ ] **Build health:** run `pnpm test`, `pnpm lint`, and `pnpm build`; add a targeted test or script if any of the above checks is otherwise only manual.
- [ ] **Gate:** all local checks pass with recorded evidence, `pnpm test`/`pnpm lint`/`pnpm build` exit 0, and the legacy deny-list grep returns zero matches.

## Phase 2: Production verification on the real origin

- [ ] Confirm `carlosuzt.com` is purchased and its DNS/TLS and Netlify custom domain are live; set `VITE_SITE_URL=https://carlosuzt.com` in Netlify and deploy production.
- [ ] Fetch production `/`, `/stack`, `/sitemap.xml`, `/robots.txt`, and `/llms.txt`; verify every canonical, `og:url`, `og:image`, and sitemap entry uses `https://carlosuzt.com` (never a preview URL), responses have correct status/content types, metadata/OG/Twitter/descriptions/JSON-LD/llms/sitemap/robots match the local expectations, OG images return 200, and no indexable route sends `x-robots-tag: noindex`.
- [ ] Confirm external follow-ups are complete: the GitHub remote points to the `carloseur24` repository instead of the legacy handle, Netlify no longer advertises the legacy domain, and any controlled legacy domain is redirected or retired so it cannot serve the old persona.
- [ ] **Gate:** production checks pass on `https://carlosuzt.com` for all eight verification areas with zero legacy persona residual; until the domain is live this gate stays unchecked and the verification is reported as blocked/pending, not complete.

## External follow-ups carried from Plan 01

- Update the git remote from the legacy GitHub handle to the `carloseur24` repository.
- Update Netlify origin/domain configuration (`VITE_SITE_URL`, custom domain, and deploy aliases) so no legacy domain is advertised.
- Retire or redirect any legacy domain still serving the old persona (`masteraless.com`, `master-aless.netlify.app`).
