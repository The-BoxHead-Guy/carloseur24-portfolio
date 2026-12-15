# Plan: Integrate the canonical Carlos Uzcátegui portfolio

## Spec

Goal: replace the neutral shell left by Plan 01 with the canonical data validated in Plan 02, preserving the existing routes, visual system, accent-color rule, single-source-of-truth content model, and `?case=<slug>` drawer behavior. The site must present only Carlos Uzcátegui / `carloseur24` facts, contact `carloseur24@sonderbox.cloud`, origin `https://carlosuzt.com`, and README-derived content.

Inputs and decisions:

- `docs/persona-canonical.md` from Plan 02 is the copy source of truth.
- Canonical identity: Carlos Uzcátegui, mid-senior software architect and AI agent specialist, Venezuela, GitHub `carloseur24`.
- Canonical origin is `https://carlosuzt.com`; it is not purchased/configured yet, so keep `VITE_SITE_URL` as the deploy override and record the deployment swap in Plan 04.
- Content is README-only; remove unsupported deep-dive claims instead of inventing diagrams or metrics.
- Out of scope: custom-domain purchase/DNS/Netlify UI changes, new per-page case-study URLs, analytics, and visual redesign beyond what the new content requires.

## Phase 1: Canonical data layer and origin

- [ ] Rebuild `src/lib/portfolio.ts` around the canonical fact sheet: identity/person constants, `EMAIL = "carloseur24@sonderbox.cloud"`, `GITHUB = "carloseur24"`, hero/gap copy, services, SCAEM proof systems, Sonderbox items, track record, public work links, README stack categories, SEO/AEO terms, and `llmsTxt`/`llmsTxtFull` content. Keep all content exported from this module so pages and `/llms.txt` stay in sync.
- [ ] Adapt the case-study data shape to the new README-backed entries (systems/public work): keep slugs, index, title, domain/urls, summary, and stack where supported; make unsupported legacy fields optional or remove them rather than filling them with invented architecture details.
- [ ] Set the origin fallback to `https://carlosuzt.com` in `src/lib/site.ts`, `.env.example`, and the `Sitemap:` line in `public/robots.txt`; update `docs/seo.md` and `src/test/site.test.ts` to match while preserving the `VITE_SITE_URL` override and trailing-slash behavior.
- [ ] Update `src/lib/structured-data.ts` to derive Person, WebSite, ProfilePage, WebPage, and ItemList from `portfolio.ts` instead of retyping literals: name Carlos Uzcátegui, canonical role/jobTitle, canonical email, Venezuela location, `sameAs` with `https://github.com/carloseur24`, and README-derived descriptions/keywords.
- [ ] **Gate:** `pnpm test`, `pnpm lint`, and `pnpm build` exit 0; `SITE_URL` defaults to `https://carlosuzt.com` and still respects `VITE_SITE_URL`; importing the content module exposes the new identity/contact/origin and no legacy constants or content.

## Phase 2: Pages and machine-readable content

- [ ] Update `src/components/site-chrome.tsx`: new name/role in the header, new email/contact copy behavior, and GitHub link pointing to `carloseur24`.
- [ ] Rebuild the home page in `src/routes/index.tsx` around the canonical sections: hero from the README positioning/gap, services, SCAEM proof systems table, Sonderbox machine, track record table, public work links, Machine Access, and contact CTA. Preserve the existing type scale/layout patterns and keep accent color limited to index labels, terminal cursor, and link hover states.
- [ ] Update `src/components/case-drawer.tsx` and the `?case=<slug>` flow so new README-backed entries open as linkable drawers and Back closes them; remove legacy sections when their data is not in the fact sheet, or render only their README-supported summary/stack/URLs without inventing content.
- [ ] Rebuild `src/routes/stack.tsx` from the README stack layers: Backend, Frontend, Data, Infra, and AI tooling, preserving the existing page structure and `/stack` route.
- [ ] Update `llmsTxt`/`llmsTxtFull` for the new AI/AEO dossier: canonical name, role, location, services, systems with live URLs, stack, public work links, contact email, GitHub, canonical origin, and AEO phrasing from the fact sheet; confirm `/llms.txt` and the Machine Access panel render the same content as `text/plain`.
- [ ] **Gate:** `pnpm test`, `pnpm lint`, and `pnpm build` exit 0; preview `/`, `/stack`, and `/llms.txt` render only canonical content, all public links use README URLs, `?case=` opens/closes a new entry and preserves back-button behavior, and no legacy tokens or placeholder text remain.

## Phase 3: Metadata, SEO/AEO, assets, and docs

- [ ] Update `head()` metadata on `src/routes/__root.tsx`, `src/routes/index.tsx`, and `src/routes/stack.tsx` from the canonical fact sheet: unique titles and descriptions per route, author, `og:title`/`og:description`/`og:type`, absolute `og:url` and canonicals using `https://carlosuzt.com`, `og:image` dimensions/alt, `twitter:card`/`twitter:image`/alt. Keep `og:image` out of `__root.tsx` so pages do not inherit a shared preview.
- [ ] Create new persona assets: `public/favicon.svg` with the new monogram and `aria-label="Carlos Uzcátegui"`, regenerated `public/favicon.ico`, and 1200×630 `public/og/home.png` and `public/og/stack.png` using the site typography/palette and new name/role/origin with no legacy text; keep each PNG under ~300 KB. Restore favicon/OG head references.
- [ ] Update `package.json` name away from the legacy slug (for example `carloseur24-portfolio`), refresh `README.md` with the new project/identity description, keep `AGENTS.md` project rules and retitle its heading, and ensure `docs/seo.md` documents the new origin and the pending custom-domain swap.
- [ ] Confirm `/sitemap.xml` emits `https://carlosuzt.com/` and `https://carlosuzt.com/stack` from `publicRoutes`, and `/robots.txt` declares the same sitemap origin with no `Disallow`.
- [ ] **Gate:** `pnpm test`, `pnpm lint`, and `pnpm build` exit 0; preview SSR HTML for `/` and `/stack` carries the new unique metadata/canonicals/OG/Twitter tags and absolute `https://carlosuzt.com` URLs; both OG images fetch 200 `image/png`; favicon assets resolve; `/sitemap.xml` is valid XML with only the two new-origin locs; `/llms.txt` returns 200 `text/plain` with the new dossier; JSON-LD parses with Person = Carlos Uzcátegui; deny-list grep returns zero matches outside `docs/plans/` and `docs/readme-github.md`.
