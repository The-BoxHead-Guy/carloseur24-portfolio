# Plan: Investigate github.com/carloseur24 into a canonical fact sheet

## Spec

Goal: validate the extracted GitHub profile README at `docs/readme-github.md` against the live source at `https://github.com/carloseur24` and turn it into one canonical, provenance-backed fact sheet that Plan 03 implements. This plan changes documentation only; no UI or app code is edited here.

User decisions carried into the canonical data:

- Canonical contact email: `carloseur24@sonderbox.cloud` (overrides the README's `carloseur24@gmail.com`).
- Canonical origin: `https://carlosuzt.com` (overrides the README's `carlosuzt.me`; the domain is not purchased/configured yet, so code integration keeps the `VITE_SITE_URL` override and deployment verification stays pending).
- Canonical GitHub handle: `carloseur24` from the profile URL and README links.
- Content policy: README-only content. Do not carry over legacy case studies, architecture diagrams, metrics, or claims that are not supported by the README or the user's explicit decisions.

Assumptions:

- `docs/readme-github.md` is the current profile README snapshot; if the live README differs, record the difference and resolve it with the user before Plan 03 starts.
- Optional external links in the README are recorded as links, not independently invented claims.

## Phase 1: Verify the source and resolve ambiguities

- [x] Fetch `https://github.com/carloseur24` and its profile README raw content; compare it section-by-section with `docs/readme-github.md` and record the snapshot date plus any drift.
- [x] Check the URLs named in the README: the GitHub profile and public repositories (`sonder-skills`, `agent-evals`, `ai-editing-workflow`) and the live product domains (`nexovial.net`, `scaem.app`, `zur.dataemergencia.com`, `qrnet.app`, `fastcatalog.sonderbox.cloud`). Record reachability/status without changing the README's claims.
- [x] Flag and resolve every ambiguous claim or conflict before locking the fact sheet — for example the "started as a junior full-stack in 2023" vs "Four years later" wording, the exact role/title phrasing, and the README's `carlosuzt.me` vs the user-chosen `carlosuzt.com`. Record the chosen value or mark the item as blocked with a question for the user.
- [x] **Gate:** a written source-diff note exists with zero unexplained mismatches between the live README and `docs/readme-github.md`, and every ambiguity is either resolved with provenance or explicitly listed as a blocking question for the user.

## Phase 2: Produce the canonical fact sheet

- [x] Create `docs/persona-canonical.md` with exact, copy-ready facts grouped by:
  - Identity and contact: Carlos Uzcátegui, mid-senior software architect and AI agent specialist, Venezuela, Laravel/React/TypeScript/Python base stack, canonical email, GitHub handle, canonical origin, and the positioning lines ("You can hire ten developers and still not own the system", "the glue nobody budgets for").
  - Page content: the gap, the four services, SCAEM proof systems (Nexovial, SCAEM, ZUR, QRNet), Sonderbox work (Meta Ads architectures, appointment-setting bots, Nx + pnpm + Laravel monorepo, FastCatalog), track record table, public work, stack categories, "who this is not for", and contact CTA.
  - Metadata and discovery: per-route titles, meta descriptions, Open Graph/Twitter titles and descriptions, image alt text, SEO keywords grounded only in README terms, and AEO/AI phrasing. Include the AI dossier fields for `/llms.txt` (identity, role, location, services, systems with URLs, stack, public work links, contact, GitHub, canonical origin).
- [x] Map each fact onto the existing application structure in the fact sheet: home hero, services/proof/track-record/public-work sections, `/stack`, `/llms.txt`, JSON-LD nodes, and the `?case=<slug>` drawer. Explicitly list legacy fields that have no README source (for example deep-dive bottleneck/diagram/flow/impact claims) as fields to drop or replace with README-supported summaries rather than invent.
- [x] Add a provenance column/table distinguishing README-sourced facts, user decisions (email, origin, content policy), and derived presentation labels (section headings, slugs).
- [x] **Gate:** `docs/persona-canonical.md` covers every README section and every surface Plan 03 will touch, contains no unsupported facts or made-up diagrams/metrics, records the email/origin/content-policy decisions, and a second read against `docs/readme-github.md` finds no omission or contradiction.
