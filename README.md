# Portfolio

A portfolio site built with TanStack Router and TanStack Start, deployed on Netlify with server-side rendering.

## Current state

The repository currently contains a neutral shell while new portfolio content is prepared. Content — case studies, stack matrix, and the `/llms.txt` dossier — lives in `src/lib/portfolio.ts`; the pages and `/llms.txt` read from it so copy stays in sync.

## Routes

- `/` — overview and case-study drawer (`?case=<slug>`)
- `/stack` — technical stack by layer
- `/llms.txt` — plain-text dossier for language models
- `/sitemap.xml` — sitemap generated from the public route list

## Development

Requires Node.js 22.12+ and pnpm.

```sh
pnpm install
pnpm dev
```

- `pnpm build` — production build
- `pnpm preview` — preview the production build locally
- `pnpm test` — run tests
- `pnpm lint` — run ESLint

## Deployment

The site is deployed on Netlify with server-side rendering. To deploy from scratch, connect this repository in the Netlify dashboard and pick the production branch; Netlify then builds from the repo.

Configuration lives in `netlify.toml`, not in the dashboard:

- Build command: `pnpm build`
- Publish directory: `dist/client`
- Node: 22 (`[build.environment] NODE_VERSION`)

SSR is handled by `@netlify/vite-plugin-tanstack-start`, wired into `vite.config.ts`. It writes the server function to `.netlify/v1/functions/server.mjs`, which serves every route; `dist/client` holds only static assets (hashed JS/CSS, `robots.txt`, fonts) and there is no prerendered `index.html`. `.netlify/` is a build artifact and is gitignored.

Every pull request gets a deploy preview automatically, and `vite dev` emulates the Netlify platform locally through the same plugin.

The Netlify CLI is optional and only a local convenience (`pnpm dlx netlify-cli deploy --build` after `netlify login` and `netlify link`). Production promotion and custom-domain setup happen in the Netlify UI.

Set `VITE_SITE_URL` in Netlify to the production origin before launch; the code fallback is the non-publishable placeholder `https://example.invalid`.
