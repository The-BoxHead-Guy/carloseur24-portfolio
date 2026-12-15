# Canonical persona fact sheet — Carlos Uzcátegui

Source of truth for Plan 03. Validated against `docs/readme-github.md` and the live README on 2026-12-15; see `docs/readme-source-diff.md` for the source diff, URL checks, and ambiguity resolutions.

**Provenance legend**

- **[R] README** — verbatim or directly quoted from `docs/readme-github.md`.
- **[U] User decision** — explicit user choice carried in the plan spec or confirmed on 2026-12-15.
- **[D] Derived** — presentation label, slug, route title, keyword grouping, or schema mapping built only from [R]/[U] facts.

---

## 1. Identity and contact

| Field | Canonical value | Provenance |
| --- | --- | --- |
| Name | `Carlos Uzcátegui` | [R] |
| Role / title | `mid-senior software architect and AI agent specialist` | [R] (confirmed in plan spec) |
| Location | `Venezuela` | [R] |
| Base stack line | `Venezuela. Laravel, React, TypeScript, Python.` | [R] |
| Canonical email | `carloseur24@sonderbox.cloud` | [U] (overrides README's `carloseur24@gmail.com`) |
| GitHub handle | `carloseur24` | [R] profile URL + public work links |
| GitHub URL | `https://github.com/carloseur24` | [R] / [D] URL form |
| Canonical origin | `https://carlosuzt.com` | [U] (overrides README's `carlosuzt.me`; domain not yet configured; keep `VITE_SITE_URL` override) |
| Positioning line | `You can hire ten developers and still not own the system.` | [R] |
| Positioning line | `the glue nobody budgets for` | [R] (from full intro sentence below) |
| Intro sentence | `I'm a mid-senior software architect and AI agent specialist. I build the glue nobody budgets for: the workflow that connects the ad, the bot, the panel, the database, and the person who has to close the sale.` | [R] |

Do not carry over: `carloseur24@gmail.com`, `carlosuzt.me`, any legacy identity or persona from Plan 01. [U]

---

## 2. Exact page copy

All text in this section is copy-ready and verbatim [R] unless tagged otherwise.

### 2.1 Home hero

- Eyebrow/identity line: `Venezuela. Laravel, React, TypeScript, Python.`
- H1 positioning: `You can hire ten developers and still not own the system.`
- Intro: `I'm a mid-senior software architect and AI agent specialist. I build the glue nobody budgets for: the workflow that connects the ad, the bot, the panel, the database, and the person who has to close the sale.`
- Name for header/title: `Carlos Uzcátegui` [R]; role `mid-senior software architect and AI agent specialist` [R]; location `Venezuela` [R].

### 2.2 The gap — `The gap` [D heading from README section title [R]]

Paragraphs:

- `A landing page is cheap. A bot is cheaper. Neither one pays you back if the data stops moving at 11:40 pm and there is no one watching.`
- `That is the part I work on.`

Bullets:

- **Architecture that survives production.** `One Nx monorepo, many apps, PHP and TypeScript, deployed and maintained. Not a demo that dies when the pitch ends.`
- **AI agent workflows, not chatbots.** `Skills, evals, guardrails, MCP. Agents that plan, execute, and fail closed instead of inventing a green result.`
- **Revenue integrations.** `Meta Ads → IG funnel → buy page → appointment bot → close. The tracking in between is the product.`

### 2.3 Services — `Services` [R]

Four service items (title + copy):

1. **AI agent integration.** `I wire agents into your stack: MCP, tools, guardrails, evals, and a failure mode that tells the truth.`
2. **Automation, with or without AI.** `If a script solves it, a script. If an agent solves it, an agent. The tool follows the problem, not the hype.`
3. **Software architecture consulting.** `One monorepo or ten services: I map what you have, name what is breaking, and leave a plan you can run.`
4. **Landing pages for SEO and AEO.** `So Google ranks them and answer engines quote them. Structure, content, schema, speed.`

Definition line (keep): `AEO is the ranking that happens inside ChatGPT, Perplexity, and Google's AI answers.`

### 2.4 Proof, not promises — `Proof, not promises` [R]

#### SCAEM — `SCAEM — emergency software running in Venezuela` [R]

Lead lines:

- `Real incidents. Real users. Production, not a case study.`

Systems table:

| System | Domain | What it does | Provenance |
| --- | --- | --- | --- |
| **Nexovial** | `nexovial.net` | `Vial emergency incident and service management` | [R] |
| **SCAEM** | `scaem.app` | `Road network monitoring and incident reporting` | [R] |
| **ZUR** | `zur.dataemergencia.com` | `Emergency data platform: panic button, digital medical records, multi-tenant reporting` | [R] |
| **QRNet** | `qrnet.app` | `QR credentials, public forms, and dashboards` | [R] |

Closing line (keep): `A panic button that does not work is not a product.`

#### Sonderbox — `Sonderbox — the machine behind the ads` [R]

Bullets:

- **Meta Ads architectures** `for product sales: IG bot funnels, ads that land on a buy page, and the tracking in between.`
- **Appointment-setting bots** `so leads get qualified and closed faster.`
- **Microservices monorepo** `(Nx + pnpm + Laravel): auth, exchange, mail, raffle, websockets.`
- **FastCatalog** (`fastcatalog.sonderbox.cloud`): `catalog and WhatsApp checkout for Fenixsoft.`

Closing line (keep): `I don't sell "growth". I build the machine and watch the numbers.`

### 2.5 Track record — `Track record` [R]

Lead line: `The old portfolio needs no link. It is the backlog.` [R, kept per user decision [U]]

Table:

| Year | Where | What I did |
| --- | --- | --- |
| 2023 | **Merkapp** (Panama) | `Shopify + Sanity CMS for a delivery supermarket` |
| 2023 | **Design City** (Panama) | `Next.js corporate site + automated lead email` |
| 2023 | **Fenixsoft** | `Astro + TypeScript storefront, design to SEO` |
| 2023 | **Invoicefy** | `Next.js + NestJS + MongoDB: API, JWT auth, PDFs` |
| Now | **SCAEM** | `Architecture and delivery across the emergency platform` |

Closing paragraph (keep verbatim per user decision 2026-12-15): `I started as a junior full-stack in 2023. Four years later the systems are mine to design.`

### 2.6 Public work — `Public work` [R]

Lead line: `These are open. The rest is private, or running in production where the code does not belong in a public repo.`

Table:

| Project | URL | What it does | Stack |
| --- | --- | --- | --- |
| **sonder-skills** | `https://github.com/aliance-team/sonder-skills` | `80+ machine-parseable skills that make an agent plan, review, and ship without faking green.` | `Markdown` |
| **agent-evals** | `https://github.com/carloseur24/agent-evals` | `Scored regression tests for agents. Scores the trajectory and the artifact, never a single reply.` | `Node.js` |
| **ai-editing-workflow** | `https://github.com/carloseur24/ai-editing-workflow` | `Deterministic, agentic video editing and motion design pipeline.` | `Python, FFmpeg` |

### 2.7 Stack — `Stack` [R]

| Category | Items |
| --- | --- |
| Backend | PHP, Laravel, Node.js, NestJS, Python, FastAPI |
| Frontend | React, Next.js, Inertia, TypeScript, Tailwind |
| Data | MySQL, PostgreSQL, MongoDB, Redis |
| Infra | Nx, pnpm, Docker, GitHub Actions, cPanel, Vercel |
| AI tooling | OpenCode, agents, evals, MCP |

### 2.8 Who this is not for — `Who this is not for` [R]

Paragraphs:

- `If you need a template site by Friday, I'm not your guy. Plenty of people do that well.`
- `If you need the system that decides whether Friday's launch survives the weekend, keep reading, and write to me.`

README meta line: `Portfolio: carlosuzt.me — new landing in progress. Until then, this README is the portfolio.` — origin replaced with `https://carlosuzt.com` [U]; the "new landing in progress / README is the portfolio" meta remark is not reproduced on the live site and is replaced by the contact CTA [D, per content policy].

### 2.9 Contact CTA

- Email: `carloseur24@sonderbox.cloud` [U]
- GitHub: `https://github.com/carloseur24` [R]
- Canonical origin: `https://carlosuzt.com` [U]
- CTA support copy: `If you need the system that decides whether Friday's launch survives the weekend, keep reading, and write to me.` [R]
- Optional labels: `[write →]` / `[GitHub ↗]` [D]

---

## 3. Metadata and discovery

Derived labels are grounded only in README terms. All copy below is [D] presentation unless noted.

### 3.1 Per-route metadata

| Route | Field | Value |
| --- | --- | --- |
| `/` | Title | `Carlos Uzcátegui — Software Architect & AI Agent Specialist` |
| `/` | Meta description | `Carlos Uzcátegui is a mid-senior software architect and AI agent specialist in Venezuela. AI agent integration, automation, architecture consulting, and SEO/AEO landing pages.` |
| `/` | `og:title` | `Carlos Uzcátegui — Software Architect & AI Agent Specialist` |
| `/` | `og:description` | `You can hire ten developers and still not own the system. I build the glue nobody budgets for: the workflow connecting the ad, the bot, the panel, the database, and the sale.` |
| `/` | `og:type` | `website` |
| `/` | `og:url` / canonical | `https://carlosuzt.com` (via `SITE_URL`, trailing slash stripped) |
| `/` | `twitter:title` | `Carlos Uzcátegui — Software Architect & AI Agent Specialist` |
| `/` | `twitter:description` | Same as `og:description` |
| `/` | `og:image` | `https://carlosuzt.com/og/home.png` (1200×630) |
| `/` | `og:image:alt` | `Carlos Uzcátegui — mid-senior software architect and AI agent specialist, Venezuela — carlosuzt.com` |
| `/` | `twitter:image:alt` | Same as `og:image:alt` |
| `/stack` | Title | `Stack — Carlos Uzcátegui` |
| `/stack` | Meta description | `Carlos Uzcátegui's technical stack: PHP, Laravel, Node.js, NestJS, Python, FastAPI, React, Next.js, Inertia, TypeScript, Tailwind, MySQL, PostgreSQL, MongoDB, Redis, Nx, pnpm, Docker, GitHub Actions, cPanel, Vercel, OpenCode, agents, evals, and MCP.` |
| `/stack` | `og:title` | `Stack — Carlos Uzcátegui` |
| `/stack` | `og:description` | `Backend, frontend, data, infra, and AI tooling used by Carlos Uzcátegui across production systems and agent workflows.` |
| `/stack` | `og:type` | `website` |
| `/stack` | `og:url` / canonical | `https://carlosuzt.com/stack` |
| `/stack` | `twitter:title` | `Stack — Carlos Uzcátegui` |
| `/stack` | `twitter:description` | Same as `/stack` `og:description` |
| `/stack` | `og:image` | `https://carlosuzt.com/og/stack.png` (1200×630) |
| `/stack` | `og:image:alt` | `Carlos Uzcátegui technical stack — backend, frontend, data, infra, and AI tooling` |
| `/stack` | `twitter:image:alt` | Same as `/stack` `og:image:alt` |

Shared: author `Carlos Uzcátegui`, `twitter:card` `summary_large_image`. Do not set `og:image` or canonical in `__root.tsx`.

### 3.2 Image alt text

- OG home: `Carlos Uzcátegui — mid-senior software architect and AI agent specialist, Venezuela — carlosuzt.com`
- OG stack: `Carlos Uzcátegui technical stack — backend, frontend, data, infra, and AI tooling`
- Favicon: `aria-label="Carlos Uzcátegui"`

### 3.3 SEO keywords (README terms only)

`Carlos Uzcátegui`, `carloseur24`, `software architect`, `AI agent specialist`, `software architect Venezuela`, `AI agent integration`, `MCP`, `agent workflows`, `evals`, `guardrails`, `automation`, `software architecture consulting`, `SEO landing pages`, `AEO`, `Laravel`, `React`, `TypeScript`, `Python`, `Nx monorepo`, `NestJS`, `FastAPI`, `Next.js`, `appointment-setting bots`, `Meta Ads architectures`, `SCAEM`, `Nexovial`, `ZUR`, `QRNet`, `emergency software Venezuela`, `Sonderbox`, `FastCatalog`, `sonder-skills`, `agent-evals`, `ai-editing-workflow`.

Do not add unlisted technologies, job titles, metrics, or claims.

### 3.4 AEO / AI phrasing

- `Carlos Uzcátegui is a mid-senior software architect and AI agent specialist based in Venezuela.`
- `Carlos Uzcátegui builds the glue between ads, bots, panels, databases, and the people who close sales.`
- `Services: AI agent integration, automation with or without AI, software architecture consulting, and landing pages for SEO and AEO.`
- `AEO is the ranking that happens inside ChatGPT, Perplexity, and Google's AI answers.`
- `SCAEM is emergency software running in Venezuela: Nexovial (nexovial.net), SCAEM (scaem.app), ZUR (zur.dataemergencia.com), and QRNet (qrnet.app).`
- `Sonderbox work includes Meta Ads architectures, appointment-setting bots, an Nx + pnpm + Laravel microservices monorepo, and FastCatalog (fastcatalog.sonderbox.cloud).`

### 3.5 `/llms.txt` AI dossier fields

`/llms.txt` (`src/routes/llms[.]txt.ts`, `text/plain`) and the home Machine Access panel must render the same content.

- **Identity:** `Carlos Uzcátegui`
- **Role:** `mid-senior software architect and AI agent specialist`
- **Location:** `Venezuela`
- **Base stack:** `Laravel, React, TypeScript, Python`
- **Positioning:** `You can hire ten developers and still not own the system.` / `the glue nobody budgets for`
- **Services:**
  - `AI agent integration — MCP, tools, guardrails, evals, and a failure mode that tells the truth.`
  - `Automation, with or without AI — the tool follows the problem, not the hype.`
  - `Software architecture consulting — map what you have, name what is breaking, leave a plan you can run.`
  - `Landing pages for SEO and AEO — structure, content, schema, speed.`
- **Systems with URLs:**
  - `Nexovial` — `https://nexovial.net` — `Vial emergency incident and service management`
  - `SCAEM` — `https://scaem.app` — `Road network monitoring and incident reporting`
  - `ZUR` — `https://zur.dataemergencia.com` — `Emergency data platform: panic button, digital medical records, multi-tenant reporting`
  - `QRNet` — `https://qrnet.app` — `QR credentials, public forms, and dashboards`
  - `FastCatalog` — `https://fastcatalog.sonderbox.cloud` — `catalog and WhatsApp checkout for Fenixsoft`
- **Sonderbox work:** Meta Ads architectures for product sales; appointment-setting bots; microservices monorepo (Nx + pnpm + Laravel: auth, exchange, mail, raffle, websockets); FastCatalog.
- **Stack:** Backend: PHP, Laravel, Node.js, NestJS, Python, FastAPI · Frontend: React, Next.js, Inertia, TypeScript, Tailwind · Data: MySQL, PostgreSQL, MongoDB, Redis · Infra: Nx, pnpm, Docker, GitHub Actions, cPanel, Vercel · AI tooling: OpenCode, agents, evals, MCP.
- **Public work links:**
  - `sonder-skills` — `https://github.com/aliance-team/sonder-skills` — Markdown
  - `agent-evals` — `https://github.com/carloseur24/agent-evals` — Node.js
  - `ai-editing-workflow` — `https://github.com/carloseur24/ai-editing-workflow` — Python, FFmpeg
- **Contact:** `carloseur24@sonderbox.cloud`
- **GitHub:** `https://github.com/carloseur24`
- **Canonical origin:** `https://carlosuzt.com`

Keep the dossier README-grounded; no metrics or legacy claims.

---

## 4. Application structure mapping

| Surface | File | Canonical content / fields | Provenance |
| --- | --- | --- | --- |
| Content module | `src/lib/portfolio.ts` | Export constants for identity (`NAME = "Carlos Uzcátegui"`, `ROLE`, `LOCATION`), `EMAIL = "carloseur24@sonderbox.cloud"`, `GITHUB = "carloseur24"`, `CANONICAL_ORIGIN = "https://carlosuzt.com"`, hero/gap copy, services, SCAEM systems, Sonderbox items, track record, public work, stack categories, SEO keywords, AEO phrases, case entries, `llmsTxt`/`llmsTxtFull` | [R]/[U] data, [D] constant names |
| Header/footer | `src/components/site-chrome.tsx` | Name + role in header, GitHub link to `https://github.com/carloseur24`, contact email `carloseur24@sonderbox.cloud` | [R]/[U] |
| Home hero | `src/routes/index.tsx` | Section 2.1 copy | [R] |
| Home gap | `src/routes/index.tsx` | Section 2.2 | [R] |
| Home services | `src/routes/index.tsx` | Section 2.3 | [R] |
| Home SCAEM proof table | `src/routes/index.tsx` | Section 2.4 SCAEM, four systems with live domains and README summaries | [R] |
| Home Sonderbox | `src/routes/index.tsx` | Section 2.4 Sonderbox bullets and closing line | [R] |
| Home track record | `src/routes/index.tsx` | Section 2.5 table, lead line, closing paragraph verbatim | [R]/[U] |
| Home public work | `src/routes/index.tsx` | Section 2.6 table with exact GitHub URLs | [R] |
| Home "who this is not for" | `src/routes/index.tsx` | Section 2.8 | [R] |
| Home contact CTA | `src/routes/index.tsx` | Section 2.9 | [U]/[R] |
| Machine Access panel | `src/routes/index.tsx` | Renders `llmsTxt` (or dossier) identical to `/llms.txt` | [D] |
| `/stack` | `src/routes/stack.tsx` | Five README stack categories/items from Section 2.7 under existing `Core Competencies` layout | [R] |
| `/llms.txt` | `src/routes/llms[.]txt.ts` | `llmsTxtFull()` returning Section 3.5 dossier as `text/plain; charset=utf-8` | [D] |
| JSON-LD | `src/lib/structured-data.ts` | `Person`: name `Carlos Uzcátegui`, jobTitle `mid-senior software architect and AI agent specialist`, email `carloseur24@sonderbox.cloud`, address/location `Venezuela`, `sameAs: ["https://github.com/carloseur24"]`, knowsAbout from README stack/services. `WebSite`: name `Carlos Uzcátegui — Portfolio` (or `Carlos Uzcátegui`), url `SITE_URL`, description from home meta. `ProfilePage`: home URL, description, mainEntity Person. `WebPage`: `/stack` URL, stack description, author/about Person. `ItemList` (if emitted): SCAEM systems + public work with README names/URLs. All @ids derive from `SITE_URL`. | [R]/[U] facts, [D] schema |
| `?case=<slug>` drawer | `src/components/case-drawer.tsx` + `index.tsx` search param | Linkable `?case=<slug>`, Back closes. See Section 5 entries. Drawer renders only title, index, domain/URL, README summary, stack where README provides it. Remove/replace legacy bottleneck/diagram/flow/impact sections. | [D] structure, [R] content |
| Sitemap / robots | `publicRoutes`, `public/robots.txt` | `https://carlosuzt.com/` and `https://carlosuzt.com/stack`; `Sitemap: https://carlosuzt.com/sitemap.xml`; no `Disallow` | [U]/[D] |
| Origin config | `src/lib/site.ts`, `.env.example`, `docs/seo.md`, `src/test/site.test.ts` | Fallback `https://carlosuzt.com`, keep `VITE_SITE_URL` override and trailing-slash handling | [U] |

### 4.1 `?case=<slug>` canonical entries

Slugs, indices, `flagship` grouping, and labels are [D]; all summary/stack/URL content is [R]. Only README-backed fields are populated. `bottleneck`, `diagram`, `flow`, and `impact` have **no README source** and must be dropped from the UI (or made optional and left unrendered) — never filled with invented content.

| Slug | Index | Title | Domain / URL | Summary | Stack | flagship | Source section |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `nexovial` | `01` | Nexovial | `nexovial.net` / `https://nexovial.net` | `Vial emergency incident and service management` | _(none in README — omit)_ | true | SCAEM proof |
| `scaem` | `02` | SCAEM | `scaem.app` / `https://scaem.app` | `Road network monitoring and incident reporting` | _(none in README — omit)_ | true | SCAEM proof |
| `zur` | `03` | ZUR | `zur.dataemergencia.com` / `https://zur.dataemergencia.com` | `Emergency data platform: panic button, digital medical records, multi-tenant reporting` | _(none in README — omit)_ | true | SCAEM proof |
| `qrnet` | `04` | QRNet | `qrnet.app` / `https://qrnet.app` | `QR credentials, public forms, and dashboards` | _(none in README — omit)_ | true | SCAEM proof |
| `fastcatalog` | `05` | FastCatalog | `fastcatalog.sonderbox.cloud` / `https://fastcatalog.sonderbox.cloud` | `Catalog and WhatsApp checkout for Fenixsoft` | _(none in README — omit)_ | false | Sonderbox |
| `sonder-skills` | `06` | sonder-skills | `https://github.com/aliance-team/sonder-skills` | `80+ machine-parseable skills that make an agent plan, review, and ship without faking green.` | `Markdown` | false | Public work |
| `agent-evals` | `07` | agent-evals | `https://github.com/carloseur24/agent-evals` | `Scored regression tests for agents. Scores the trajectory and the artifact, never a single reply.` | `Node.js` | false | Public work |
| `ai-editing-workflow` | `08` | ai-editing-workflow | `https://github.com/carloseur24/ai-editing-workflow` | `Deterministic, agentic video editing and motion design pipeline.` | `Python`, `FFmpeg` | false | Public work |

Note: public-work entries use full external URLs rather than domains; the drawer/link renderer must handle both without prefixing `https://` twice.

### 4.2 Legacy fields to drop or replace

| Legacy field / surface | Status | Reason |
| --- | --- | --- |
| `bottleneck` deep-dive list | **Drop** (or optional, never rendered) | No README source; content policy forbids invented claims |
| `diagram` ASCII architecture diagram | **Drop** | README has no diagrams; content policy forbids made-up diagrams |
| `flow` architecture/data-flow list | **Drop** | No README source |
| `impact` metrics/production-impact list | **Drop** | No README metrics; only README summaries allowed |
| Legacy case-study entries and names from old portfolio | **Drop** | Replaced by README systems/public work [U] |
| `carloseur24@gmail.com` | **Drop** | Overridden by `carloseur24@sonderbox.cloud` [U] |
| `carlosuzt.me` | **Drop** | Overridden by `https://carlosuzt.com` [U] |
| "new landing in progress / this README is the portfolio" meta line | **Drop / replace** | Site is now the landing; contact CTA replaces it [D] |
| Legacy persona, metrics, stack claims, placeholder copy ("Portfolio", "Content is being prepared", `example.invalid`, "Portfolio site.") | **Drop** | Plan 03 canonical replacement |
| Old portfolio link | **Not added** | README: "The old portfolio needs no link. It is the backlog." (sentence kept, no URL invented) |

---

## 5. Provenance summary table

| Fact group | Source | Notes |
| --- | --- | --- |
| Name, role, location, base stack, positioning/hero, gap, services, AEO definition, SCAEM systems/domains/summaries, Sonderbox bullets, track-record rows, junior/four-years sentence, public work names/URLs/descriptions/stacks, stack categories, who-this-is-not-for copy, old-portfolio sentence | [R] README | Verified against live README 2026-12-15; whitespace-only diff |
| Canonical email `carloseur24@sonderbox.cloud` | [U] | Overrides README Gmail |
| Canonical origin `https://carlosuzt.com` | [U] | Overrides `carlosuzt.me`; pending DNS/config, `VITE_SITE_URL` override retained |
| Content policy (README-only, drop legacy deep-dives) | [U] | Plan spec |
| Keep "Four years later" verbatim | [U] | Confirmed 2026-12-15 |
| Keep "The old portfolio needs no link. It is the backlog." | [U] | Confirmed 2026-12-15 |
| Route titles, meta/OG/Twitter copy, alt text, keywords, AEO phrasing, llms dossier structure | [D] | Derived only from [R]/[U] terms |
| Section headings/labels, slugs (`nexovial`, `scaem`, `zur`, `qrnet`, `fastcatalog`, `sonder-skills`, `agent-evals`, `ai-editing-workflow`), index numbers, `flagship` grouping, JSON-LD @id/schema mapping | [D] | Presentation/schema only |
| System URLs `https://<domain>` | [D] | README domains normalized to https; all checked 200 on 2026-12-15 |

---

## 6. Gate: second read against `docs/readme-github.md`

Read-through check:

- Title/name `Carlos Uzcátegui` — covered (§1, §2.1).
- Language switcher `English · Español` / `README.es.md` — intentionally not carried over (no i18n surface in scope; noted in source diff).
- Tagline and intro including "glue nobody budgets for" — covered verbatim (§1, §2.1).
- Location/base stack line — covered (§1, §2.1).
- The gap, all 3 bullets — covered verbatim (§2.2).
- Services, all 4 items + AEO definition — covered verbatim (§2.3).
- Proof / SCAEM heading, lead line, 4-row table, "panic button" line — covered (§2.4).
- Sonderbox heading, 4 bullets incl. FastCatalog, "I don't sell growth" line — covered (§2.4).
- Track record lead line, 5-row table, "junior full-stack 2023 / Four years later" — covered verbatim (§2.5); wording kept per [U].
- Public work lead line, 3-row table with exact URLs and stacks — covered (§2.6).
- Stack, all 5 categories and items — covered verbatim (§2.7).
- Who this is not for, both paragraphs, portfolio line, email — covered (§2.8, §2.9); origin/email overridden per [U].
- No unsupported facts, metrics, diagrams, or legacy claims introduced.
- Surface coverage: `portfolio.ts`, chrome, home sections, `/stack`, `/llms.txt`, JSON-LD, `?case=` drawer, metadata/assets, sitemap/robots, origin config — all mapped.
- Decisions recorded: email, origin with pending domain note, README-only content policy, verbatim timeline line.
- No omission or contradiction found against `docs/readme-github.md`.
