import { SITE_URL } from "@/lib/site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PROFILE_PAGE_ID = `${SITE_URL}/#profile-page`;
export const STACK_PAGE_ID = `${SITE_URL}/stack#web-page`;

const SITE_NAME = "Portfolio";
const HOME_DESCRIPTION = "Portfolio site.";
const STACK_DESCRIPTION = "Portfolio stack.";

function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: HOME_DESCRIPTION,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
  };
}

function profilePageNode() {
  return {
    "@type": "ProfilePage",
    "@id": PROFILE_PAGE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: HOME_DESCRIPTION,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

function stackPageNode() {
  return {
    "@type": "WebPage",
    "@id": STACK_PAGE_ID,
    url: `${SITE_URL}/stack`,
    name: `Stack — ${SITE_NAME}`,
    description: STACK_DESCRIPTION,
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  };
}

/** Structured data for `/`: Person + WebSite + ProfilePage. */
export function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), websiteNode(), profilePageNode()],
  };
}

/** Structured data for `/stack`, reusing the same Person and WebSite identities. */
export function stackGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), websiteNode(), stackPageNode()],
  };
}

/**
 * Serialise a JSON-LD graph for a `<script>` tag. Escaping `<` prevents a value
 * such as `</script>` from closing the element early.
 */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}
