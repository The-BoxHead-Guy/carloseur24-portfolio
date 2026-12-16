export const NAME = "Carlos Uzcátegui";
export const ROLE = "mid-senior software architect and AI agent specialist";
export const LOCATION = "Venezuela";
export const BASE_STACK = "Laravel, React, TypeScript, Python";
export const BASE_STACK_LINE = `${LOCATION}. ${BASE_STACK}.`;
export const EMAIL = "carloseur24@sonderbox.cloud";
export const GITHUB = "carloseur24";
export const GITHUB_URL = `https://github.com/${GITHUB}`;
export const CANONICAL_ORIGIN = "https://carlosuzt.com";

export const POSITIONING = "You can hire ten developers and still not own the system.";
export const POSITIONING_SHORT = "the glue nobody budgets for";
export const INTRO =
  "I'm a mid-senior software architect and AI agent specialist. I build the glue nobody budgets for: the workflow that connects the ad, the bot, the panel, the database, and the person who has to close the sale.";

export const HOME_TITLE = `${NAME} — Software Architect & AI Agent Specialist`;
export const HOME_DESCRIPTION =
  "Carlos Uzcátegui is a mid-senior software architect and AI agent specialist in Venezuela. AI agent integration, automation, architecture consulting, and SEO/AEO landing pages.";
export const HOME_OG_DESCRIPTION =
  "You can hire ten developers and still not own the system. I build the glue nobody budgets for: the workflow connecting the ad, the bot, the panel, the database, and the sale.";
export const HOME_OG_IMAGE_ALT = `${NAME} — ${ROLE}, ${LOCATION} — carlosuzt.com`;

export const STACK_TITLE = `Stack — ${NAME}`;
export const STACK_DESCRIPTION =
  "Carlos Uzcátegui's technical stack: PHP, Laravel, Node.js, NestJS, Python, FastAPI, React, Next.js, Inertia, TypeScript, Tailwind, MySQL, PostgreSQL, MongoDB, Redis, Nx, pnpm, Docker, GitHub Actions, cPanel, Vercel, OpenCode, agents, evals, and MCP.";
export const STACK_OG_DESCRIPTION =
  "Backend, frontend, data, infra, and AI tooling used by Carlos Uzcátegui across production systems and agent workflows.";
export const STACK_OG_IMAGE_ALT =
  "Carlos Uzcátegui technical stack — backend, frontend, data, infra, and AI tooling";

export const SEO_KEYWORDS = [
  "Carlos Uzcátegui",
  "carloseur24",
  "software architect",
  "AI agent specialist",
  "software architect Venezuela",
  "AI agent integration",
  "MCP",
  "agent workflows",
  "evals",
  "guardrails",
  "automation",
  "software architecture consulting",
  "SEO landing pages",
  "AEO",
  "Laravel",
  "React",
  "TypeScript",
  "Python",
  "Nx monorepo",
  "NestJS",
  "FastAPI",
  "Next.js",
  "appointment-setting bots",
  "Meta Ads architectures",
  "SCAEM",
  "Nexovial",
  "ZUR",
  "QRNet",
  "emergency software Venezuela",
  "Sonderbox",
  "FastCatalog",
  "sonder-skills",
  "agent-evals",
  "ai-editing-workflow",
];

export const AEO_PHRASES = [
  "Carlos Uzcátegui is a mid-senior software architect and AI agent specialist based in Venezuela.",
  "Carlos Uzcátegui builds the glue between ads, bots, panels, databases, and the people who close sales.",
  "Services: AI agent integration, automation with or without AI, software architecture consulting, and landing pages for SEO and AEO.",
  "AEO is the ranking that happens inside ChatGPT, Perplexity, and Google's AI answers.",
  "SCAEM is emergency software running in Venezuela: Nexovial (nexovial.net), SCAEM (scaem.app), ZUR (zur.dataemergencia.com), and QRNet (qrnet.app).",
  "Sonderbox work includes Meta Ads architectures, appointment-setting bots, an Nx + pnpm + Laravel microservices monorepo, and FastCatalog (fastcatalog.sonderbox.cloud).",
];

export const GAP_PARAGRAPHS = [
  "A landing page is cheap. A bot is cheaper. Neither one pays you back if the data stops moving at 11:40 pm and there is no one watching.",
  "That is the part I work on.",
];

export const GAP_POINTS = [
  {
    title: "Architecture that survives production.",
    body: "One Nx monorepo, many apps, PHP and TypeScript, deployed and maintained. Not a demo that dies when the pitch ends.",
  },
  {
    title: "AI agent workflows, not chatbots.",
    body: "Skills, evals, guardrails, MCP. Agents that plan, execute, and fail closed instead of inventing a green result.",
  },
  {
    title: "Revenue integrations.",
    body: "Meta Ads → IG funnel → buy page → appointment bot → close. The tracking in between is the product.",
  },
];

export const SERVICES = [
  {
    title: "AI agent integration.",
    body: "I wire agents into your stack: MCP, tools, guardrails, evals, and a failure mode that tells the truth.",
  },
  {
    title: "Automation, with or without AI.",
    body: "If a script solves it, a script. If an agent solves it, an agent. The tool follows the problem, not the hype.",
  },
  {
    title: "Software architecture consulting.",
    body: "One monorepo or ten services: I map what you have, name what is breaking, and leave a plan you can run.",
  },
  {
    title: "Landing pages for SEO and AEO.",
    body: "So Google ranks them and answer engines quote them. Structure, content, schema, speed.",
  },
];

export const AEO_DEFINITION =
  "AEO is the ranking that happens inside ChatGPT, Perplexity, and Google's AI answers.";

export const LLMS_SERVICES = [
  "AI agent integration — MCP, tools, guardrails, evals, and a failure mode that tells the truth.",
  "Automation, with or without AI — the tool follows the problem, not the hype.",
  "Software architecture consulting — map what you have, name what is breaking, leave a plan you can run.",
  "Landing pages for SEO and AEO — structure, content, schema, speed.",
];

export const SCAEM_LEAD = "Real incidents. Real users. Production, not a case study.";

export type System = {
  name: string;
  domain: string;
  url: string;
  description: string;
};

export const SCAEM_SYSTEMS: System[] = [
  {
    name: "Nexovial",
    domain: "nexovial.net",
    url: "https://nexovial.net",
    description: "Vial emergency incident and service management",
  },
  {
    name: "SCAEM",
    domain: "scaem.app",
    url: "https://scaem.app",
    description: "Road network monitoring and incident reporting",
  },
  {
    name: "ZUR",
    domain: "zur.dataemergencia.com",
    url: "https://zur.dataemergencia.com",
    description:
      "Emergency data platform: panic button, digital medical records, multi-tenant reporting",
  },
  {
    name: "QRNet",
    domain: "qrnet.app",
    url: "https://qrnet.app",
    description: "QR credentials, public forms, and dashboards",
  },
];

export const SCAEM_CLOSING = "A panic button that does not work is not a product.";

export const FASTCATALOG = {
  name: "FastCatalog",
  domain: "fastcatalog.sonderbox.cloud",
  url: "https://fastcatalog.sonderbox.cloud",
  description: "catalog and WhatsApp checkout for Fenixsoft",
};

export const SONDERBOX_ITEMS = [
  {
    title: "Meta Ads architectures",
    body: "for product sales: IG bot funnels, ads that land on a buy page, and the tracking in between.",
  },
  {
    title: "Appointment-setting bots",
    body: "so leads get qualified and closed faster.",
  },
  {
    title: "Microservices monorepo",
    body: "(Nx + pnpm + Laravel): auth, exchange, mail, raffle, websockets.",
  },
  {
    title: FASTCATALOG.name,
    body: "catalog and WhatsApp checkout for Fenixsoft.",
    domain: FASTCATALOG.domain,
    url: FASTCATALOG.url,
  },
];

export const SONDERBOX_CLOSING =
  'I don\'t sell "growth". I build the machine and watch the numbers.';

export const TRACK_RECORD_LEAD = "The old portfolio needs no link. It is the backlog.";

export type TrackRecordEntry = {
  year: string;
  where: string;
  qualifier?: string;
  what: string;
};

export const TRACK_RECORD: TrackRecordEntry[] = [
  {
    year: "2023",
    where: "Merkapp",
    qualifier: "Panama",
    what: "Shopify + Sanity CMS for a delivery supermarket",
  },
  {
    year: "2023",
    where: "Design City",
    qualifier: "Panama",
    what: "Next.js corporate site + automated lead email",
  },
  {
    year: "2023",
    where: "Fenixsoft",
    what: "Astro + TypeScript storefront, design to SEO",
  },
  {
    year: "2023",
    where: "Invoicefy",
    what: "Next.js + NestJS + MongoDB: API, JWT auth, PDFs",
  },
  {
    year: "Now",
    where: "SCAEM",
    what: "Architecture and delivery across the emergency platform",
  },
];

export const TRACK_RECORD_CLOSING =
  "I started as a junior full-stack in 2023. Four years later the systems are mine to design.";

export const PUBLIC_WORK_LEAD =
  "These are open. The rest is private, or running in production where the code does not belong in a public repo.";

export type PublicWork = {
  name: string;
  url: string;
  summary: string;
  stack: string[];
};

export const PUBLIC_WORK: PublicWork[] = [
  {
    name: "sonder-skills",
    url: "https://github.com/aliance-team/sonder-skills",
    summary:
      "80+ machine-parseable skills that make an agent plan, review, and ship without faking green.",
    stack: ["Markdown"],
  },
  {
    name: "agent-evals",
    url: "https://github.com/carloseur24/agent-evals",
    summary:
      "Scored regression tests for agents. Scores the trajectory and the artifact, never a single reply.",
    stack: ["Node.js"],
  },
  {
    name: "ai-editing-workflow",
    url: "https://github.com/carloseur24/ai-editing-workflow",
    summary: "Deterministic, agentic video editing and motion design pipeline.",
    stack: ["Python", "FFmpeg"],
  },
];

export const stackMatrix: { category: string; items: string[] }[] = [
  {
    category: "Backend",
    items: ["PHP", "Laravel", "Node.js", "NestJS", "Python", "FastAPI"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Inertia", "TypeScript", "Tailwind"],
  },
  {
    category: "Data",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "Infra",
    items: ["Nx", "pnpm", "Docker", "GitHub Actions", "cPanel", "Vercel"],
  },
  {
    category: "AI tooling",
    items: ["OpenCode", "agents", "evals", "MCP"],
  },
];

export const NOT_FOR_PARAGRAPHS = [
  "If you need a template site by Friday, I'm not your guy. Plenty of people do that well.",
  "If you need the system that decides whether Friday's launch survives the weekend, keep reading, and write to me.",
];

export const CONTACT_CTA_COPY = NOT_FOR_PARAGRAPHS[1];

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  domain?: string;
  url: string;
  summary: string;
  stack: string[];
  flagship: boolean;
};

function caseIndex(position: number): string {
  return String(position).padStart(2, "0");
}

export const caseStudies: CaseStudy[] = [
  ...SCAEM_SYSTEMS.map((system, i) => ({
    slug: system.name.toLowerCase(),
    index: caseIndex(i + 1),
    title: system.name,
    domain: system.domain,
    url: system.url,
    summary: system.description,
    stack: [],
    flagship: true,
  })),
  {
    slug: FASTCATALOG.name.toLowerCase(),
    index: caseIndex(SCAEM_SYSTEMS.length + 1),
    title: FASTCATALOG.name,
    domain: FASTCATALOG.domain,
    url: FASTCATALOG.url,
    summary: "Catalog and WhatsApp checkout for Fenixsoft",
    stack: [],
    flagship: false,
  },
  ...PUBLIC_WORK.map((project, i) => ({
    slug: project.name,
    index: caseIndex(SCAEM_SYSTEMS.length + 2 + i),
    title: project.name,
    url: project.url,
    summary: project.summary,
    stack: project.stack,
    flagship: false,
  })),
];

export const llmsTxt = `# ${NAME}

${POSITIONING} I build ${POSITIONING_SHORT}.

## Identity
- Name: ${NAME}
- Role: ${ROLE}
- Location: ${LOCATION}
- Base stack: ${BASE_STACK}
- Positioning: ${POSITIONING} / ${POSITIONING_SHORT}
- Canonical origin: ${CANONICAL_ORIGIN}

## Services
${LLMS_SERVICES.map((service) => `- ${service}`).join("\n")}

## Systems
${[
  ...SCAEM_SYSTEMS.map((s) => `- ${s.name} — ${s.url} — ${s.description}`),
  `- ${FASTCATALOG.name} — ${FASTCATALOG.url} — ${FASTCATALOG.description}`,
].join("\n")}

## Sonderbox work
${SONDERBOX_ITEMS.map((item) =>
  "url" in item ? `- ${item.title} (${item.url}): ${item.body}` : `- ${item.title} ${item.body}`,
).join("\n")}

## Stack
${stackMatrix.map((row) => `- ${row.category}: ${row.items.join(", ")}`).join("\n")}

## Public work
${PUBLIC_WORK.map(
  (project) =>
    `- ${project.name} — ${project.url} — ${project.stack.join(", ")} — ${project.summary}`,
).join("\n")}

## AEO
${AEO_PHRASES.map((phrase) => `- ${phrase}`).join("\n")}

## Contact
- Email: ${EMAIL}
- GitHub: ${GITHUB_URL}
- Canonical origin: ${CANONICAL_ORIGIN}
`;

export function llmsTxtFull(): string {
  return llmsTxt;
}
