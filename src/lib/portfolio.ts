export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  domain?: string;
  summary: string;
  stack: string[];
  flagship: boolean;
  bottleneck: string[];
  diagram: string;
  flow: string[];
  impact: string[];
  urls: string[];
};

export const caseStudies: CaseStudy[] = [];

export const stackMatrix: { category: string; items: string[] }[] = [];

export const llmsTxt = `# Portfolio

Content is being prepared.`;

export function llmsTxtFull(): string {
  const systems = caseStudies
    .map(
      (c) =>
        `### ${c.title}${c.domain ? ` (${c.domain})` : ""}\n${c.summary}\nstack: ${c.stack.join(", ")}\n${c.flow.map((f) => `- ${f}`).join("\n")}${c.urls.length ? `\nlive: ${c.urls.map((u) => `https://${u}`).join(", ")}` : ""}`,
    )
    .join("\n\n");
  const stack = stackMatrix.map((s) => `- ${s.category}: ${s.items.join(", ")}`).join("\n");
  return `${llmsTxt}\n\n## case studies\n\n${systems}\n\n## stack\n${stack}\n`;
}
