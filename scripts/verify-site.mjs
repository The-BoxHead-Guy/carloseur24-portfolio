#!/usr/bin/env node
/**
 * End-to-end verification for the canonical Carlos Uzcátegui portfolio.
 *
 * Usage:
 *   node scripts/verify-site.mjs [baseUrl]
 *
 * Defaults to http://localhost:4173 (the local production preview). The same
 * checks run against https://carlosuzt.com once production is live.
 */

import assert from "node:assert/strict";

const ORIGIN = "https://carlosuzt.com";
const BASE = (process.argv[2] ?? "http://localhost:4173").replace(/\/+$/, "");

const EXPECTED = {
  "/": {
    title: "Carlos Uzcátegui — Software Architect & AI Agent Specialist",
    description:
      "Carlos Uzcátegui is a mid-senior software architect and AI agent specialist in Venezuela. AI agent integration, automation, architecture consulting, and SEO/AEO landing pages.",
    ogTitle: "Carlos Uzcátegui — Software Architect & AI Agent Specialist",
    ogDescription:
      "You can hire ten developers and still not own the system. I build the glue nobody budgets for: the workflow connecting the ad, the bot, the panel, the database, and the sale.",
    canonical: ORIGIN,
    image: `${ORIGIN}/og/home.png`,
    imageAlt:
      "Carlos Uzcátegui — mid-senior software architect and AI agent specialist, Venezuela — carlosuzt.com",
  },
  "/stack": {
    title: "Stack — Carlos Uzcátegui",
    description:
      "Carlos Uzcátegui's technical stack: PHP, Laravel, Node.js, NestJS, Python, FastAPI, React, Next.js, Inertia, TypeScript, Tailwind, MySQL, PostgreSQL, MongoDB, Redis, Nx, pnpm, Docker, GitHub Actions, cPanel, Vercel, OpenCode, agents, evals, and MCP.",
    ogTitle: "Stack — Carlos Uzcátegui",
    ogDescription:
      "Backend, frontend, data, infra, and AI tooling used by Carlos Uzcátegui across production systems and agent workflows.",
    canonical: `${ORIGIN}/stack`,
    image: `${ORIGIN}/og/stack.png`,
    imageAlt: "Carlos Uzcátegui technical stack — backend, frontend, data, infra, and AI tooling",
  },
};

const DENY_LIST = [
  "The Boxhead Guy",
  "The-BoxHead-Guy",
  "the-boxhead-guy",
  "Jhon Alessandro",
  "jhonleon267@gmail.com",
  "masteraless.com",
  "master-aless.netlify.app",
  "bp.scaem.app",
  "carnets.qrnet.app",
  "sar.scaem.app",
  "the-boxhead-guy-portfolio",
  "carlosuzt.me",
  "carloseur24@gmail.com",
];

const results = [];
let failures = 0;

function check(name, fn) {
  try {
    fn();
    results.push(`  PASS  ${name}`);
  } catch (error) {
    failures += 1;
    results.push(`  FAIL  ${name}\n        ${error.message}`);
  }
}

async function get(path) {
  const response = await fetch(`${BASE}${path}`, { redirect: "manual" });
  const body = await response.text();
  return { response, body };
}

function decodeHtml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&#x27;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function extractMeta(html) {
  const metas = {};
  const duplicates = [];
  for (const match of html.matchAll(/<meta\b[^>]*>/g)) {
    const tag = match[0];
    const key =
      /(?:^|\s)name="([^"]+)"/.exec(tag)?.[1] ?? /(?:^|\s)property="([^"]+)"/.exec(tag)?.[1];
    const content = /(?:^|\s)content="([^"]*)"/.exec(tag)?.[1];
    if (!key || content === undefined) continue;
    if (key in metas) duplicates.push(key);
    metas[key] = decodeHtml(content);
  }
  return { metas, duplicates };
}

function extractCanonicals(html) {
  return [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)].map((match) =>
    decodeHtml(/(?:^|\s)href="([^"]*)"/.exec(match[0])?.[1] ?? ""),
  );
}

function extractJsonLd(html) {
  return [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].map((match) => JSON.parse(match[1]));
}

function walk(value, visit) {
  if (Array.isArray(value)) {
    value.forEach((entry) => walk(entry, visit));
    return;
  }
  if (typeof value !== "object" || value === null) return;
  visit(value);
  Object.values(value).forEach((entry) => walk(entry, visit));
}

function assertNoLegacy(text, label) {
  for (const token of DENY_LIST) {
    assert.ok(
      !text.toLowerCase().includes(token.toLowerCase()),
      `${label} contains legacy token ${JSON.stringify(token)}`,
    );
  }
}

const routes = {};
for (const route of Object.keys(EXPECTED)) {
  const { response, body } = await get(route);
  routes[route] = body;
  const expected = EXPECTED[route];

  check(`GET ${route} 200 HTML without noindex`, () => {
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/html/);
    assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex/i);
  });

  check(`${route} has one title, description, author, canonical, and OG/Twitter tags`, () => {
    const titles = [...body.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/g)].map((m) =>
      decodeHtml(m[1].trim()),
    );
    assert.deepEqual(titles, [expected.title]);

    const { metas, duplicates } = extractMeta(body);
    assert.deepEqual(duplicates, [], `duplicate meta keys: ${duplicates.join(", ")}`);
    assert.equal(metas["description"], expected.description);
    assert.equal(metas["author"], "Carlos Uzcátegui");
    assert.equal(metas["og:title"], expected.ogTitle);
    assert.equal(metas["og:description"], expected.ogDescription);
    assert.equal(metas["og:type"], "website");
    assert.equal(metas["og:url"], expected.canonical);
    assert.equal(metas["og:image"], expected.image);
    assert.equal(metas["og:image:width"], "1200");
    assert.equal(metas["og:image:height"], "630");
    assert.equal(metas["og:image:alt"], expected.imageAlt);
    assert.equal(metas["twitter:card"], "summary_large_image");
    assert.equal(metas["twitter:title"], expected.ogTitle);
    assert.equal(metas["twitter:description"], expected.ogDescription);
    assert.equal(metas["twitter:image"], expected.image);
    assert.equal(metas["twitter:image:alt"], expected.imageAlt);

    const canonicals = extractCanonicals(body);
    assert.deepEqual(canonicals, [expected.canonical]);
    assertNoLegacy(body, route);
  });

  check(`${route} JSON-LD parses with canonical Person and resolvable @id references`, () => {
    const scripts = extractJsonLd(body);
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0]["@context"], "https://schema.org");
    const graph = scripts[0]["@graph"];
    assert.ok(Array.isArray(graph) && graph.length >= 3);

    const person = graph.find((node) => node["@type"] === "Person");
    assert.ok(person, "missing Person node");
    assert.equal(person["@id"], `${ORIGIN}/#person`);
    assert.equal(person.name, "Carlos Uzcátegui");
    assert.equal(person.jobTitle, "mid-senior software architect and AI agent specialist");
    assert.equal(person.email, "carloseur24@sonderbox.cloud");
    assert.equal(person.address.addressCountry, "Venezuela");
    assert.deepEqual(person.sameAs, ["https://github.com/carloseur24"]);

    const defined = new Set(
      graph.map((node) => node["@id"]).filter((id) => typeof id === "string"),
    );
    const references = [];
    walk(scripts[0], (node) => {
      if (typeof node["@id"] === "string" && Object.keys(node).length === 1) {
        references.push(node["@id"]);
      }
    });
    assert.ok(references.length > 0, "expected @id references");
    for (const id of references) {
      assert.ok(defined.has(id), `unresolved @id reference: ${id}`);
      assert.ok(id.startsWith(ORIGIN), `@id is not on canonical origin: ${id}`);
    }
  });
}

check("home and stack titles/descriptions are unique", () => {
  const home = extractMeta(routes["/"]);
  const stack = extractMeta(routes["/stack"]);
  assert.notEqual(home.metas["description"], stack.metas["description"]);
  assert.notEqual(EXPECTED["/"].title, EXPECTED["/stack"].title);
});

check("required README-grounded terms are present", () => {
  const combined = `${routes["/"]}\n${routes["/stack"]}`;
  for (const term of [
    "Carlos Uzcátegui",
    "carloseur24",
    "software architect",
    "AI agent specialist",
    "Venezuela",
    "AI agent integration",
    "MCP",
    "evals",
    "guardrails",
    "automation",
    "software architecture consulting",
    "SEO",
    "AEO",
    "Laravel",
    "React",
    "TypeScript",
    "Python",
    "Nx monorepo",
    "emergency software running in Venezuela",
    "SCAEM",
    "Sonderbox",
    "sonder-skills",
    "agent-evals",
    "ai-editing-workflow",
  ]) {
    assert.ok(combined.includes(term), `missing term in page HTML: ${term}`);
  }
});

{
  const { response, body } = await get("/?case=nexovial");
  check("GET /?case=nexovial keeps canonical and og:url", () => {
    assert.equal(response.status, 200);
    assert.deepEqual(extractCanonicals(body), [ORIGIN]);
    assert.equal(extractMeta(body).metas["og:url"], ORIGIN);
  });
}

{
  const { response, body } = await get("/sitemap.xml");
  check("GET /sitemap.xml is XML with exactly the two canonical locs", () => {
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /application\/xml/);
    const locs = [...body.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => decodeHtml(m[1]));
    assert.deepEqual(locs, [`${ORIGIN}/`, `${ORIGIN}/stack`]);
    assert.ok(!locs.some((loc) => loc.includes("llms.txt")));
    assertNoLegacy(body, "/sitemap.xml");
  });
}

{
  const { response, body } = await get("/robots.txt");
  check("GET /robots.txt has canonical Sitemap and no Disallow", () => {
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/plain/);
    assert.match(body, /^Sitemap: https:\/\/carlosuzt\.com\/sitemap\.xml$/m);
    assert.doesNotMatch(body, /^\s*Disallow:/m);
    assertNoLegacy(body, "/robots.txt");
  });
}

{
  const { response, body } = await get("/llms.txt");
  check("GET /llms.txt is text/plain and contains the full AI dossier", () => {
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/plain/);
    for (const expected of [
      "Carlos Uzcátegui",
      "mid-senior software architect and AI agent specialist",
      "Venezuela",
      "## Services",
      "AI agent integration — MCP, tools, guardrails, evals",
      "Automation, with or without AI",
      "Software architecture consulting",
      "Landing pages for SEO and AEO",
      "## Systems",
      "https://nexovial.net",
      "https://scaem.app",
      "https://zur.dataemergencia.com",
      "https://qrnet.app",
      "https://fastcatalog.sonderbox.cloud",
      "## Stack",
      "Backend: PHP, Laravel, Node.js, NestJS, Python, FastAPI",
      "Frontend: React, Next.js, Inertia, TypeScript, Tailwind",
      "## Public work",
      "https://github.com/aliance-team/sonder-skills",
      "https://github.com/carloseur24/agent-evals",
      "https://github.com/carloseur24/ai-editing-workflow",
      "## Contact",
      "Email: carloseur24@sonderbox.cloud",
      "GitHub: https://github.com/carloseur24",
      "Canonical origin: https://carlosuzt.com",
    ]) {
      assert.ok(body.includes(expected), `missing llms.txt line: ${expected}`);
    }
    assertNoLegacy(body, "/llms.txt");
  });
}

for (const [path, expectedSize] of [
  ["/og/home.png", [1200, 630]],
  ["/og/stack.png", [1200, 630]],
]) {
  const response = await fetch(`${BASE}${path}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  check(`GET ${path} is a ${expectedSize.join("×")} PNG under 300 KB`, () => {
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "image/png");
    assert.equal(bytes.subarray(1, 4).toString("ascii"), "PNG");
    const width = bytes.readUInt32BE(16);
    const height = bytes.readUInt32BE(20);
    assert.deepEqual([width, height], expectedSize);
    assert.ok(bytes.length < 300 * 1024, `too large: ${bytes.length} bytes`);
  });
}

for (const [path, contentType, expected] of [
  ["/favicon.svg", /image\/svg\+xml/, 'aria-label="Carlos Uzcátegui"'],
  ["/favicon.ico", /image\/(x-icon|vnd\.microsoft\.icon)/, null],
]) {
  const { response, body } = await get(path);
  check(`GET ${path} serves the new favicon`, () => {
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", contentType);
    if (expected) assert.ok(body.includes(expected), `missing ${expected}`);
    if (path === "/favicon.svg") assert.ok(body.includes(">CU</text>"));
  });
}

console.log(`Verifying ${BASE}`);
console.log(results.join("\n"));
if (failures > 0) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log(`\nAll ${results.length} checks passed`);
