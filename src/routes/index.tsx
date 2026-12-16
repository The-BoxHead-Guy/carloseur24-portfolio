import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { CaseDrawer } from "@/components/case-drawer";
import {
  AEO_DEFINITION,
  BASE_STACK_LINE,
  CANONICAL_ORIGIN,
  CONTACT_CTA_COPY,
  EMAIL,
  GAP_PARAGRAPHS,
  GAP_POINTS,
  GITHUB_URL,
  HOME_DESCRIPTION,
  HOME_OG_DESCRIPTION,
  HOME_OG_IMAGE_ALT,
  HOME_TITLE,
  INTRO,
  NOT_FOR_PARAGRAPHS,
  POSITIONING,
  PUBLIC_WORK,
  PUBLIC_WORK_LEAD,
  SCAEM_CLOSING,
  SCAEM_LEAD,
  SCAEM_SYSTEMS,
  SEO_KEYWORDS,
  SERVICES,
  SONDERBOX_CLOSING,
  SONDERBOX_ITEMS,
  TRACK_RECORD,
  TRACK_RECORD_CLOSING,
  TRACK_RECORD_LEAD,
  caseStudies,
  llmsTxt,
  type CaseStudy,
} from "@/lib/portfolio";
import { assetUrl, canonical } from "@/lib/site";
import { homeGraph, serializeJsonLd } from "@/lib/structured-data";
import { useCopy } from "@/lib/use-copy";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { case?: string } => {
    const c = search["case"];
    return typeof c === "string" ? { case: c } : {};
  },
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { name: "keywords", content: SEO_KEYWORDS.join(", ") },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_OG_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/") },
      { property: "og:image", content: assetUrl("/og/home.png") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: HOME_OG_IMAGE_ALT },
      { name: "twitter:title", content: HOME_TITLE },
      { name: "twitter:description", content: HOME_OG_DESCRIPTION },
      { name: "twitter:image", content: assetUrl("/og/home.png") },
      { name: "twitter:image:alt", content: HOME_OG_IMAGE_ALT },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
    scripts: [{ type: "application/ld+json", children: serializeJsonLd(homeGraph()) }],
  }),
  component: Index,
});

const label = "text-[11.5px] uppercase tracking-[0.14em] text-muted-foreground";
const sectionClass =
  "grid scroll-mt-24 grid-cols-12 gap-x-8 gap-y-6 border-b border-border py-10 sm:py-14";

function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

function indexLabel(value: number): string {
  return `${String(value).padStart(2, "0")} /`;
}

function Index() {
  const { case: openSlug } = Route.useSearch();
  const navigate = Route.useNavigate();
  const open = (slug: string) => navigate({ to: ".", search: { case: slug }, resetScroll: false });
  const close = () => navigate({ to: ".", search: {}, resetScroll: false });
  const study = caseStudies.find((c) => c.slug === openSlug);

  return (
    <main className="mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-16">
      <section className="grid grid-cols-12 gap-x-8 gap-y-6 border-b border-border pb-10 pt-10 sm:gap-y-8 sm:pb-16 sm:pt-20">
        <p className={`col-span-12 ${label}`}>{BASE_STACK_LINE}</p>
        <h1 className="col-span-12 font-serif text-[36px] leading-[1.06] min-[400px]:text-[38px] tracking-[-0.02em] [text-wrap:balance] sm:text-[48px] lg:col-span-9 lg:text-[56px]">
          {POSITIONING}
        </h1>
        <p className="col-span-12 mt-0 max-w-[62ch] text-[13.5px] leading-[1.75] text-muted-foreground sm:mt-6 md:col-span-8 lg:col-span-6">
          {INTRO}
        </p>
      </section>

      <section className={sectionClass}>
        <h2 className={`col-span-12 lg:col-span-3 ${label}`}>The gap</h2>
        <div className="col-span-12 lg:col-span-9">
          <div className="max-w-[64ch] space-y-3 text-[13.5px] leading-[1.75] text-muted-foreground">
            {GAP_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-6 max-w-[68ch] space-y-4 border-t border-border pt-6">
            {GAP_POINTS.map((point) => (
              <li key={point.title} className="text-[13px] leading-[1.7]">
                <span className="font-medium">{point.title}</span>{" "}
                <span className="text-muted-foreground">{point.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={`col-span-12 lg:col-span-3 ${label}`}>Services</h2>
        <div className="col-span-12 lg:col-span-9">
          <div>
            {SERVICES.map((service, i) => (
              <div
                key={service.title}
                className={`grid grid-cols-1 gap-x-6 gap-y-2 border-t py-5 md:grid-cols-[3rem_minmax(0,1fr)] ${i === 0 ? "border-foreground" : "border-border"}`}
              >
                <span className="text-[12px] text-accent">{indexLabel(i + 1)}</span>
                <div>
                  <h3 className="font-serif text-[21px] leading-tight">{service.title}</h3>
                  <p className="mt-1 max-w-[64ch] text-[13px] leading-[1.7] text-muted-foreground">
                    {service.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[64ch] text-[13px] leading-[1.75] text-muted-foreground">
            {AEO_DEFINITION}
          </p>
        </div>
      </section>

      <section id="work" className={sectionClass}>
        <h2 className={`col-span-12 lg:col-span-3 ${label}`}>Proof, not promises</h2>
        <div className="col-span-12 lg:col-span-9">
          <h3 className="font-serif text-[24px] leading-tight">
            SCAEM — emergency software running in Venezuela
          </h3>
          <p className="mt-2 text-[13px] leading-[1.7] text-muted-foreground">{SCAEM_LEAD}</p>
          <div className="mt-5 border-t border-foreground">
            {SCAEM_SYSTEMS.map((system, i) => {
              const slug = system.name.toLowerCase();
              const record = getCaseStudy(slug);
              const index = record?.index ?? String(i + 1).padStart(2, "0");
              return (
                <div
                  key={system.name}
                  className="grid grid-cols-1 gap-x-6 gap-y-2 border-b border-border py-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(0,1.6fr)]"
                >
                  <button type="button" onClick={() => open(slug)} className="group text-left">
                    <span className="mr-2 text-[12px] text-accent">{index} /</span>
                    <span className="font-serif text-[19px] group-hover:underline">
                      {system.name}
                    </span>
                  </button>
                  <a
                    href={system.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12.5px] text-muted-foreground transition-colors hover:text-accent"
                  >
                    {system.domain} ↗
                  </a>
                  <p className="text-[13px] leading-[1.65]">{system.description}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-[13px] leading-[1.7] text-muted-foreground">{SCAEM_CLOSING}</p>

          <div className="mt-12">
            <h3 className="font-serif text-[24px] leading-tight">
              Sonderbox — the machine behind the ads
            </h3>
            <ul className="mt-4 space-y-3 border-t border-foreground pt-5">
              {SONDERBOX_ITEMS.map((item) => {
                const itemUrl = "url" in item ? item.url : undefined;
                const itemDomain = "domain" in item ? item.domain : undefined;
                return (
                  <li
                    key={item.title}
                    className="grid grid-cols-[1.5ch_minmax(0,1fr)] gap-2 text-[13px] leading-[1.7]"
                  >
                    <span className="text-muted-foreground">-</span>
                    <span>
                      {itemUrl ? (
                        <>
                          <button
                            type="button"
                            onClick={() => open(item.title.toLowerCase())}
                            className="font-medium underline-offset-4 hover:underline"
                          >
                            {item.title}
                          </button>{" "}
                          (
                          <a
                            href={itemUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-muted-foreground transition-colors hover:text-accent"
                          >
                            {itemDomain} ↗
                          </a>
                          ): <span className="text-muted-foreground">{item.body}</span>
                        </>
                      ) : (
                        <>
                          <span className="font-medium">{item.title}</span>{" "}
                          <span className="text-muted-foreground">{item.body}</span>
                        </>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-[13px] leading-[1.7] text-muted-foreground">
              {SONDERBOX_CLOSING}
            </p>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={`col-span-12 lg:col-span-3 ${label}`}>Track record</h2>
        <div className="col-span-12 lg:col-span-9">
          <p className="max-w-[64ch] text-[13.5px] leading-[1.75] text-muted-foreground">
            {TRACK_RECORD_LEAD}
          </p>
          <div className="mt-5 border-t border-foreground">
            <div className="hidden grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.6fr)] gap-x-6 border-b border-border py-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground md:grid">
              <span>Year</span>
              <span>Where</span>
              <span>What I did</span>
            </div>
            {TRACK_RECORD.map((entry) => (
              <div
                key={`${entry.year}-${entry.where}`}
                className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-border py-4 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.6fr)]"
              >
                <span className="text-[12px] text-muted-foreground">{entry.year}</span>
                <span className="text-[13.5px]">
                  <span className="font-medium">{entry.where}</span>
                  {entry.qualifier && (
                    <span className="text-muted-foreground"> ({entry.qualifier})</span>
                  )}
                </span>
                <span className="text-[13px] leading-[1.65] text-muted-foreground">
                  {entry.what}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-[64ch] text-[13.5px] leading-[1.75] text-muted-foreground">
            {TRACK_RECORD_CLOSING}
          </p>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={`col-span-12 lg:col-span-3 ${label}`}>Public work</h2>
        <div className="col-span-12 lg:col-span-9">
          <p className="max-w-[64ch] text-[13.5px] leading-[1.75] text-muted-foreground">
            {PUBLIC_WORK_LEAD}
          </p>
          <div className="mt-5 border-t border-foreground">
            {PUBLIC_WORK.map((project) => {
              const record = getCaseStudy(project.name);
              return (
                <div
                  key={project.name}
                  className="grid grid-cols-1 gap-x-6 gap-y-2 border-b border-border py-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.8fr)_minmax(0,0.7fr)]"
                >
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => open(project.name)}
                      className="group text-left"
                    >
                      <span className="mr-2 text-[12px] text-accent">{record?.index ?? ""} /</span>
                      <span className="font-serif text-[19px] group-hover:underline">
                        {project.name}
                      </span>
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 block break-all text-[11.5px] text-muted-foreground transition-colors hover:text-accent"
                    >
                      {project.url} ↗
                    </a>
                  </div>
                  <p className="text-[13px] leading-[1.65]">{project.summary}</p>
                  <p className="text-[12px] leading-[1.7] text-muted-foreground md:text-right">
                    {project.stack.join(" / ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={`col-span-12 lg:col-span-3 ${label}`}>Who this is not for</h2>
        <div className="col-span-12 lg:col-span-9">
          <p className="max-w-[64ch] text-[13.5px] leading-[1.75] text-muted-foreground">
            {NOT_FOR_PARAGRAPHS[0]}
          </p>
        </div>
      </section>

      <MachineAccess />

      <section
        id="contact"
        className="grid scroll-mt-24 grid-cols-12 gap-x-8 gap-y-6 border-t border-border py-10 sm:py-14"
      >
        <h2 className={`col-span-12 lg:col-span-3 ${label}`}>Contact</h2>
        <div className="col-span-12 lg:col-span-9">
          <p className="max-w-[64ch] text-[13.5px] leading-[1.75] text-muted-foreground">
            {CONTACT_CTA_COPY}
          </p>
          <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-3 text-[12.5px]">
            <a
              href={`mailto:${EMAIL}`}
              className="underline decoration-border underline-offset-4 transition-colors hover:text-accent"
            >
              [write →]
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-accent"
            >
              [GitHub ↗]
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              {EMAIL}
            </a>
          </div>
          <p className="mt-4 text-[12px] text-muted-foreground">{CANONICAL_ORIGIN}</p>
        </div>
      </section>

      <CaseDrawer study={study} onClose={close} />
    </main>
  );
}

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={sectionClass}>
      <h2 className={`col-span-12 lg:col-span-3 ${label}`}>{title}</h2>
      <div className="col-span-12 lg:col-span-9">{children}</div>
    </section>
  );
}

function MachineAccess() {
  const { copied, copy } = useCopy();
  const lines = llmsTxt.replace(/\n$/, "").split("\n");
  return (
    <Section title="Machine Access">
      <div className="overflow-hidden rounded-[var(--radius)] bg-term text-[12.5px] leading-[1.8] text-term-foreground">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-term-foreground/10 px-5 py-3 text-[11.5px] text-term-foreground/50">
          <span>GET /llms.txt</span>
          <span className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => void copy(llmsTxt)}
              aria-live="polite"
              className="-my-2 py-2 transition-[color,transform] hover:text-accent active:scale-95"
            >
              {copied ? "[copied ✓]" : "[copy]"}
            </button>
            <a href="/llms.txt" className="transition-colors hover:text-accent">
              [raw]
            </a>
            <span>200 · text/plain</span>
          </span>
        </div>
        <pre className="whitespace-pre-wrap break-words px-4 py-5 font-mono text-[12px] sm:overflow-x-auto sm:whitespace-pre sm:px-5 sm:text-[12.5px]">
          {lines.map((l, i) => (
            <span key={i} className={l.startsWith("#") ? "text-term-foreground/45" : ""}>
              {l}
              {i === lines.length - 1 ? (
                <span className="cursor-blink ml-1 inline-block h-[14px] w-[7px] bg-accent align-middle" />
              ) : (
                "\n"
              )}
            </span>
          ))}
        </pre>
      </div>
    </Section>
  );
}
