# GitHub profile README source diff

Snapshot date: 2026-12-15

Sources compared:

- Live profile: `https://github.com/carloseur24` (HTTP 200)
- Live profile README raw: `https://raw.githubusercontent.com/carloseur24/carloseur24/main/README.md` (HTTP 200)
- Local snapshot: `docs/readme-github.md`

## Section-by-section comparison

The live README and `docs/readme-github.md` have the same title, language switcher, tagline, intro, sections, tables, links, and closing lines. The only diff is Markdown table column padding (whitespace alignment) in the three tables:

| Section | Local vs live |
| --- | --- |
| Title, language switcher (`English · Español`), tagline, intro | Identical |
| The gap | Identical |
| Services | Identical |
| Proof, not promises — SCAEM | Same table content; live file has compact cell padding, local file is column-aligned |
| Proof, not promises — Sonderbox | Identical |
| Track record | Same table content; live file has compact cell padding, local file is column-aligned |
| Public work | Same table content and URLs; live file has compact cell padding, local file is column-aligned |
| Stack | Identical |
| Who this is not for / contact | Identical |

Semantic drift: **none**. Whitespace-only formatting drift: 3 Markdown tables. No user resolution is required before Phase 2.

Notes on links that are present in the README but are not site facts:

- `README.es.md` is a relative link inside the GitHub repository. The portfolio has no Spanish route or language switcher in scope; it is not carried into the canonical fact sheet.
- The track-record line "The old portfolio needs no link. It is the backlog." is kept verbatim per user decision (2026-12-15).

## URL reachability check (2026-12-15)

Checked with `curl -sS -o /dev/null -L --max-time 15 -w "%{http_code} %{url_effective}"`. Statuses are recorded as observed; the README's claims are unchanged.

| URL in README | Result | Effective URL / note |
| --- | --- | --- |
| `https://github.com/carloseur24` | 200 | `https://github.com/carloseur24` |
| `https://github.com/aliance-team/sonder-skills` | 200 | `https://github.com/aliance-team/sonder-skills` (owned by the `aliance-team` org, not `carloseur24`) |
| `https://github.com/carloseur24/agent-evals` | 200 | `https://github.com/carloseur24/agent-evals` |
| `https://github.com/carloseur24/ai-editing-workflow` | 200 | `https://github.com/carloseur24/ai-editing-workflow` |
| `https://nexovial.net` | 200 | `https://nexovial.net/` |
| `https://scaem.app` | 200 | redirects to `https://scaem.app/aragua/tablerovial` |
| `https://zur.dataemergencia.com` | 200 | `https://zur.dataemergencia.com/` |
| `https://qrnet.app` | 200 | `https://qrnet.app/` |
| `https://fastcatalog.sonderbox.cloud` | 200 | `https://fastcatalog.sonderbox.cloud/` |
| `http://carlosuzt.me` / `https://carlosuzt.me` | DNS failure (`Could not resolve host`) | README's listed portfolio domain is not reachable |
| `https://carlosuzt.com` | DNS failure (`Could not resolve host`) | User-chosen canonical origin; not purchased/configured yet |

No status was used to change or extend any README claim.

## Ambiguities and resolutions

| Ambiguity / conflict | Resolution | Provenance |
| --- | --- | --- |
| "I started as a junior full-stack in 2023. Four years later..." conflicts with 2023→2026 being three years | Keep README wording verbatim (`Four years later`) on the canonical copy | User decision, 2026-12-15 |
| Role/title phrasing | `mid-senior software architect and AI agent specialist` | README wording, confirmed by plan spec |
| README lists `carlosuzt.me`; user chose `carlosuzt.com` | Canonical origin is `https://carlosuzt.com`; `carlosuzt.me` is not used anywhere on the site. Domain is not yet configured, so `VITE_SITE_URL` remains the deploy override | User decision carried in plan spec (2026-12-15); DNS verified failing |
| README email `carloseur24@gmail.com` vs chosen email | Canonical contact email is `carloseur24@sonderbox.cloud`; Gmail address is not carried over | User decision carried in plan spec (2026-12-15) |
| Track-record line "The old portfolio needs no link. It is the backlog." | Keep every README line, including this sentence | User decision, 2026-12-15 |
| README closing line "Portfolio: `carlosuzt.me` — new landing in progress. Until then, this README is the portfolio." | Origin is replaced by `https://carlosuzt.com`; the "new landing in progress / README is the portfolio" meta statement is not reproduced on the live site and is replaced by the site's contact CTA | Derived from user origin decision + content policy |
| Public work repo `sonder-skills` lives under `github.com/aliance-team` | Keep exact README URL `https://github.com/aliance-team/sonder-skills` | README link verified 200 |
| Content scope | README-only content; no legacy case studies, diagrams, metrics, or unverified claims | User decision carried in plan spec (2026-12-15) |
| Optional external links | Recorded as links, not expanded into claims | Plan assumption |

## Gate

- Written source-diff note exists: **yes** (this file).
- Semantic mismatches between the live README and `docs/readme-github.md`: **zero** (whitespace-only table padding).
- Ambiguities: every item above is resolved with provenance (user decision or README wording); no blocking questions remain for Plan 03.
