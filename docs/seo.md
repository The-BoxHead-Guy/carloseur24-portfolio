# SEO and crawl metadata

How the site advertises itself to crawlers and social previews, and how to change the origin.

## One origin, one source of truth

Every absolute URL — canonicals, `og:url`, the sitemap, and JSON-LD — comes from `SITE_URL` in `src/lib/site.ts`:

- Fallback: `https://carlosuzt.com` (the canonical origin; DNS and Netlify custom-domain configuration are still pending)
- Override: `VITE_SITE_URL` (set it in Netlify under **Site configuration → Environment variables**)
- Trailing slashes are stripped, and `canonical("/")` returns the bare origin (no trailing `/`).

For a local override, copy `.env.example` to `.env` and edit `VITE_SITE_URL`. The example documents the only variable the app reads, and `.env*` files are gitignored.

Canonicals are set per route, not in `src/routes/__root.tsx`: TanStack Router concatenates `links` from every matched route, so a root canonical would also leak onto pages that define their own. Add a canonical to each new public route, and leave the root without one.

`?case=<slug>` does not change the canonical — case studies are drawers on `/`, not separate URLs.

## Verification

`node scripts/verify-site.mjs [baseUrl]` (also `pnpm verify:site`) fetches the public routes and assets and asserts the per-route metadata, canonical/OG/Twitter tags, JSON-LD Person fields and `@id` resolution, `/sitemap.xml` locs, `/robots.txt` rules, `/llms.txt` dossier, OG image dimensions/sizes, favicon responses, and absence of legacy tokens.

Local production-preview verification passed on 2026-12-15 against `http://localhost:4173` (all 16 checks, plus `pnpm test`, `pnpm lint`, `pnpm build`, and a zero-match legacy deny-list grep over tracked files excluding `docs/plans/` and `docs/readme-github.md`). Production verification on `https://carlosuzt.com` remains pending until the domain is live.

## Pending custom-domain swap

The canonical origin is `https://carlosuzt.com`, but the domain is not purchased/configured yet. The code, `.env.example`, `public/robots.txt`, and tests already point at it; Plan 04 owns the production swap:

1. Purchase/configure `carlosuzt.com` and its DNS, TLS, and Netlify custom domain.
2. Set `VITE_SITE_URL=https://carlosuzt.com` in Netlify and redeploy.
3. Confirm the deployed canonical, `og:url`, `og:image`, sitemap, and robots entries all use `https://carlosuzt.com`, never a deploy-preview URL.
4. Keep `public/robots.txt` in sync manually if the origin ever changes; it is a static file.

## Routes and files

- `/sitemap.xml` — server route (`src/routes/sitemap[.]xml.ts`) generated from `publicRoutes` in `src/lib/site.ts`. Add a route to `publicRoutes` when it becomes a real, indexable URL. `/llms.txt` is intentionally excluded: it is an agent dossier, not an indexable page.
- `/robots.txt` — `public/robots.txt` allows all agents. Keep it free of `Disallow` unless a route genuinely must stay out of search.
- Preview images — per-route `og:image` assets live at `public/og/home.png` and `public/og/stack.png` (1200×630). They belong to their own route's `head()`, never `__root.tsx`, so pages do not inherit a shared preview.
- JSON-LD — `src/lib/structured-data.ts` builds the graphs; `/` emits Person, WebSite, ProfilePage, and ItemList, while `/stack` emits Person, WebSite, and WebPage referencing the same Person `@id`. Serialise through `serializeJsonLd()` so `<` is escaped.
- Fonts — Newsreader and IBM Plex Mono are self-hosted as subset woff2 files under `public/fonts/`, declared with `@font-face` in `src/styles.css` and preloaded in `src/routes/__root.tsx`. Keep them local: the old Google Fonts stylesheet was render-blocking and pushed mobile LCP over budget. Only the latin subset is shipped; add a file here if a new glyph range is needed.
