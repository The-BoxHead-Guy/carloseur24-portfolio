# Carlos Uzcátegui — Portfolio

Personal portfolio of Carlos Uzcátegui, a mid-senior software architect and AI agent specialist in Venezuela (`carloseur24`). Built with TanStack Router and TanStack Start, deployed on Netlify with server-side rendering.

Content — identity, services, SCAEM proof systems, Sonderbox work, track record, public work, stack, and the `/llms.txt` dossier — lives in `src/lib/portfolio.ts`; the pages and `/llms.txt` read from it so copy stays in sync.

## Routes

- `/` — overview, systems/public-work drawers (`?case=<slug>`), and contact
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

SSR is handled by `@netlify/vite-plugin-tanstack-start`, wired into `vite.config.ts`. It writes the server function to `.netlify/v1/functions/server.mjs`, which serves every route; `dist/client` holds only static assets (hashed JS/CSS, `robots.txt`, fonts, favicon, and OG images) and there is no prerendered `index.html`. `.netlify/` is a build artifact and is gitignored.

Every pull request gets a deploy preview automatically, and `vite dev` emulates the Netlify platform locally through the same plugin.

The Netlify CLI is optional and only a local convenience (`pnpm dlx netlify-cli deploy --build` after `netlify login` and `netlify link`). Production promotion and custom-domain setup happen in the Netlify UI.

The canonical origin is `https://carlosuzt.com`. The domain is not configured yet, so `VITE_SITE_URL` remains the deploy override; the code fallback already points at the canonical origin.
