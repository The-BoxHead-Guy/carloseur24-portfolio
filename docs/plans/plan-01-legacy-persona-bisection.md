# Plan: Legacy persona bisection and purge

## Spec

Goal: remove every trace of the legacy persona ("The Boxhead Guy" / "Jhon Alessandro") from the product before adding any new identity. When this plan ends, the repository compiles as a neutral portfolio shell with no legacy names, handles, emails, domains, copy, case-study claims, or persona-bearing binary assets. New canonical content is added only by Plan 03.

Decisions and assumptions:

- The purge is exhaustive across source, config, public assets, tests, active docs, and project metadata.
- Legacy case studies and their deep-dive architecture diagrams/claims are removed entirely (the user chose README-only content). They are not preserved behind placeholders.
- Temporary neutral placeholders are allowed while the shell compiles (for example `https://example.invalid` for the origin and generic structural labels). They must not present a new persona; Plan 03 replaces them with the canonical data from Plan 02.
- Excluded from the grep gate because they intentionally describe the migration: files under `docs/plans/` and the new source snapshot `docs/readme-github.md`.
- External surfaces not stored in git (Netlify domain/env, GitHub remote) are inventoried here and handled in the follow-up plans; this plan does not silently mutate external services.

Legacy deny-list to purge:

- Identity and contact: `The Boxhead Guy`, `The-BoxHead-Guy`, `the-boxhead-guy`, `Jhon Alessandro`, `jhonleon267@gmail.com`.
- Domains and handles: `masteraless.com`, `master-aless.netlify.app`, and the GitHub handle `The-BoxHead-Guy`.
- Legacy case-study content: the old `caseStudies` entries, `stackMatrix`, `llmsTxt`, hero/contact copy, old slugs, and legacy product URLs `bp.scaem.app`, `carnets.qrnet.app`, `sar.scaem.app`.
- Binary persona assets: `public/og/home.png`, `public/og/stack.png`, `public/favicon.svg`, `public/favicon.ico`.
- Project metadata: package name `the-boxhead-guy-portfolio`, legacy references in `README.md`, `AGENTS.md`, `docs/seo.md`, `docs/plans/plan-seo.md`, `.env.example`, `public/robots.txt`, and tests.

## Phase 1: Inventory the legacy footprint

- [ ] Search every tracked text file for the deny-list tokens, old domains/handles/emails, legacy slugs, and old product URLs; capture the complete file-by-file inventory in working notes (not a tracked doc).
- [ ] Inventory binary assets and non-git surfaces: OG images, favicon files, package metadata, git remote, Netlify site/env/domain settings, and any old deploy aliases.
- [ ] Identify every consumer of the legacy exports in `src/lib/portfolio.ts` (`EMAIL`, `GITHUB`, `caseStudies`, `stackMatrix`, `llmsTxt`, `llmsTxtFull`) so removal does not leave broken imports.
- [ ] **Gate:** every legacy text match, asset, metadata field, and external surface is accounted for, and no tracked file or public asset is missing from the inventory.

## Phase 2: Purge content, metadata, and code references

- [ ] Empty the legacy content layer in `src/lib/portfolio.ts`: remove the old persona/content exports and values (keeping only compile-safe neutral types/shells and generic placeholders); remove all old case-study entries and detailed claims.
- [ ] Replace the legacy origin fallback in `src/lib/site.ts` and `.env.example` with an obviously non-publishable placeholder such as `https://example.invalid`; remove or neutralise the old sitemap line in `public/robots.txt`.
- [ ] Remove legacy identity, contact, SEO, and structured-data literals from `src/routes/__root.tsx`, `src/routes/index.tsx`, `src/routes/stack.tsx`, `src/components/site-chrome.tsx`, and `src/lib/structured-data.ts`; neutralise labels/copy without inventing replacement persona facts.
- [ ] Update consumers so no neutral shell renders or links to a legacy email, GitHub handle, domain, or product URL; remove dead contact links if no neutral value is appropriate.
- [ ] Scrub legacy persona/domain references from `package.json` name, `README.md`, `AGENTS.md`, `docs/seo.md`, and `docs/plans/plan-seo.md`; keep the project rules in `AGENTS.md` intact and replace stale verification claims with neutral current-state notes rather than fictional history.
- [ ] Update affected tests (including `src/test/site.test.ts`) to assert the neutral placeholder origin instead of the legacy domain.
- [ ] **Gate:** no file in the active tracked tree (source, config, public text, tests, `README.md`, `AGENTS.md`, `docs/seo.md`, package metadata) contains any deny-list token; only `docs/plans/` and `docs/readme-github.md` are exempt.

## Phase 3: Remove persona-bearing assets and confirm the neutral shell

- [ ] Delete `public/og/home.png`, `public/og/stack.png`, `public/favicon.svg`, and `public/favicon.ico`; remove their `og:image`, `twitter:image`, and favicon references from route heads so no broken old preview asset is advertised.
- [ ] Confirm route heads no longer inherit or emit legacy titles, descriptions, author names, or URLs.
- [ ] Record external follow-ups for Plan 04: update the GitHub remote from the legacy handle to the `carloseur24` repository, update Netlify origin/domain configuration, and retire or redirect any legacy domain serving the old persona.
- [ ] **Gate:** `pnpm test`, `pnpm lint`, and `pnpm build` exit 0; a deny-list search over all tracked files excluding `docs/plans/` and `docs/readme-github.md` returns zero matches; the legacy binary assets are absent; local preview serves `/`, `/stack`, `/llms.txt`, and `/sitemap.xml` with 200 responses from the neutral shell.
