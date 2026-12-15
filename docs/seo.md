# SEO and crawl metadata

How the site advertises itself to crawlers and social previews, and how to change the origin.

## One origin, one source of truth

Every absolute URL — canonicals, `og:url`, the sitemap, and JSON-LD — comes from `SITE_URL` in `src/lib/site.ts`:

- Fallback: `https://example.invalid` (non-publishable placeholder until the production origin is configured)
- Override: `VITE_SITE_URL` (set it in Netlify under **Site configuration → Environment variables**)
- Trailing slashes are stripped, and `canonical("/")` returns the bare origin (no trailing `/`).

For a local override, copy `.env.example` to `.env` and edit `VITE_SITE_URL`. The example documents the only variable the app reads, and `.env*` files are gitignored.

Canonicals are set per route, not in `src/routes/__root.tsx`: TanStack Router concatenates `links` from every matched route, so a root canonical would also leak onto pages that define their own. Add a canonical to each new public route, and leave the root without one.

`?case=<slug>` does not change the canonical — case studies are drawers on `/`, not separate URLs.

## Moving to a custom domain

The swap is one variable:

1. Set `VITE_SITE_URL` to the new origin in Netlify and redeploy.
2. Update the fallback in `src/lib/site.ts`, so local builds and any non-Netlify host agree.
3. Add a `Sitemap:` line to `public/robots.txt` pointing at `<origin>/sitemap.xml` (it is intentionally absent while the origin is the placeholder).
4. Re-check the deployed canonical, `og:url`, and sitemap entries; they must all use the new origin, never a deploy-preview URL.

## Routes and files

- `/sitemap.xml` — server route (`src/routes/sitemap[.]xml.ts`) generated from `publicRoutes` in `src/lib/site.ts`. Add a route to `publicRoutes` when it becomes a real, indexable URL. `/llms.txt` is intentionally excluded: it is an agent dossier, not an indexable page.
- `/robots.txt` — `public/robots.txt` allows all agents. Keep it free of `Disallow` unless a route genuinely must stay out of search.
- Preview images — the legacy OG images were removed with the old identity. New per-route `og:image` assets, when added, belong to their own route's `head()`, never `__root.tsx`, so pages do not inherit a shared preview.
- JSON-LD — `src/lib/structured-data.ts` builds the graphs; `/` emits Person, WebSite, and ProfilePage, while `/stack` emits Person, WebSite, and WebPage referencing the same Person `@id`. Serialise through `serializeJsonLd()` so `<` is escaped.
- Fonts — Newsreader and IBM Plex Mono are self-hosted as subset woff2 files under `public/fonts/`, declared with `@font-face` in `src/styles.css` and preloaded in `src/routes/__root.tsx`. Keep them local: the old Google Fonts stylesheet was render-blocking and pushed mobile LCP over budget. Only the latin subset is shipped; add a file here if a new glyph range is needed.
