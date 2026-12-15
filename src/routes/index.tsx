import { createFileRoute } from "@tanstack/react-router";
import { CaseDrawer } from "@/components/case-drawer";
import { caseStudies, llmsTxt, type CaseStudy } from "@/lib/portfolio";
import { canonical } from "@/lib/site";
import { homeGraph, serializeJsonLd } from "@/lib/structured-data";
import { useCopy } from "@/lib/use-copy";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { case?: string } => {
    const c = search["case"];
    return typeof c === "string" ? { case: c } : {};
  },
  head: () => ({
    meta: [
      { title: "Portfolio" },
      {
        name: "description",
        content: "Portfolio site.",
      },
      { property: "og:title", content: "Portfolio" },
      {
        property: "og:description",
        content: "Portfolio site.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
    scripts: [{ type: "application/ld+json", children: serializeJsonLd(homeGraph()) }],
  }),
  component: Index,
});

const label = "text-[11.5px] uppercase tracking-[0.14em] text-muted-foreground";

function Index() {
  const { case: openSlug } = Route.useSearch();
  const navigate = Route.useNavigate();
  const open = (slug: string) => navigate({ to: ".", search: { case: slug }, resetScroll: false });
  const close = () => navigate({ to: ".", search: {}, resetScroll: false });
  const study = caseStudies.find((c) => c.slug === openSlug);
  const flagship = caseStudies.filter((c) => c.flagship);
  const secondary = caseStudies.filter((c) => !c.flagship);

  return (
    <main className="mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-16">
      <section className="grid grid-cols-12 gap-x-8 gap-y-6 border-b border-border pb-10 pt-10 sm:gap-y-8 sm:pb-16 sm:pt-20">
        <h1 className="col-span-12 font-serif text-[36px] leading-[1.06] min-[400px]:text-[38px] tracking-[-0.02em] [text-wrap:balance] sm:text-[48px] lg:col-span-9 lg:text-[56px]">
          Portfolio
        </h1>
        <p className="col-span-12 mt-0 max-w-[56ch] sm:mt-10 text-[13.5px] leading-[1.75] text-muted-foreground md:col-span-7 lg:col-span-5">
          Content is being prepared.
        </p>
      </section>

      <section
        id="work"
        className="grid scroll-mt-24 grid-cols-12 gap-x-8 gap-y-6 border-b border-border py-10 sm:py-14"
      >
        <h2 className={`col-span-12 lg:col-span-3 ${label}`}>Case Studies</h2>
        <div className="col-span-12 lg:col-span-9">
          {flagship.map((c, i) => (
            <CaseRow key={c.slug} study={c} first={i === 0} onOpen={open} />
          ))}
          {secondary.length > 0 && (
            <div className="mt-10 border-t border-border pt-6">
              <p className={label}>Also in production</p>
              {secondary.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => open(c.slug)}
                  className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b border-border py-4 text-left last:border-b-0"
                >
                  <span className="min-w-0">
                    <span className="mr-3 text-[12px] text-accent">{c.index} /</span>
                    <span className="font-serif text-[19px] group-hover:underline">{c.title}</span>
                    {c.domain && (
                      <span className="ml-2 text-[12.5px] text-muted-foreground">{c.domain}</span>
                    )}
                  </span>
                  <span className="text-[12px] text-muted-foreground transition-colors group-hover:text-accent">
                    [read →]
                  </span>
                </button>
              ))}
            </div>
          )}
          {caseStudies.length === 0 && (
            <p className="text-[13px] leading-[1.65] text-muted-foreground">No case studies yet.</p>
          )}
        </div>
      </section>

      <MachineAccess />

      <ContactSection />

      <CaseDrawer study={study} onClose={close} />
    </main>
  );
}

function CaseRow({
  study: c,
  first,
  onOpen,
}: {
  study: CaseStudy;
  first: boolean;
  onOpen: (slug: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(c.slug)}
      className={`group grid w-full grid-cols-1 gap-x-8 gap-y-3 border-t py-6 text-left md:grid-cols-9 ${first ? "border-foreground" : "border-border"}`}
    >
      <div className="md:col-span-4">
        <span className="text-[12px] text-accent">{c.index} /</span>
        <h3 className="mt-1 font-serif text-[24px] leading-tight group-hover:underline">
          {c.title}
          {c.domain && (
            <span className="ml-1.5 font-mono text-[15px] text-muted-foreground">{c.domain}</span>
          )}
        </h3>
      </div>
      <p className="text-[13px] leading-[1.65] md:col-span-3">{c.summary}</p>
      <p className="text-[12px] leading-[1.7] text-muted-foreground md:col-span-2 md:text-right">
        {c.stack.map((s, i) => (
          <span key={s} className="md:block">
            {s}
            {i < c.stack.length - 1 && <span className="md:hidden"> / </span>}
          </span>
        ))}
      </p>
    </button>
  );
}

function ContactSection() {
  return (
    <section
      id="contact"
      className="grid scroll-mt-24 grid-cols-12 gap-x-8 gap-y-6 border-t border-border py-10 sm:py-14"
    >
      <h2 className={`col-span-12 lg:col-span-3 ${label}`}>Contact</h2>
      <div className="col-span-12 lg:col-span-9">
        <p className="text-[13.5px] leading-[1.75] text-muted-foreground">
          Contact details are being prepared.
        </p>
      </div>
    </section>
  );
}

function MachineAccess() {
  const { copied, copy } = useCopy();
  const lines = llmsTxt.split("\n");
  return (
    <section className="grid grid-cols-12 gap-x-8 gap-y-6 py-10 sm:py-14">
      <h2 className={`col-span-12 lg:col-span-3 ${label}`}>Machine Access</h2>
      <div className="col-span-12 overflow-hidden rounded-[var(--radius)] bg-term text-[12.5px] leading-[1.8] text-term-foreground lg:col-span-9">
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
    </section>
  );
}
