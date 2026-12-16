import {
  AEO_PHRASES,
  EMAIL,
  GITHUB_URL,
  HOME_DESCRIPTION,
  LOCATION,
  NAME,
  PUBLIC_WORK,
  ROLE,
  SCAEM_SYSTEMS,
  SERVICES,
  STACK_DESCRIPTION,
  stackMatrix,
} from "@/lib/portfolio";
import { SITE_URL } from "@/lib/site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PROFILE_PAGE_ID = `${SITE_URL}/#profile-page`;
export const ITEM_LIST_ID = `${SITE_URL}/#item-list`;
export const STACK_PAGE_ID = `${SITE_URL}/stack#web-page`;

const SITE_NAME = `${NAME} — Portfolio`;

const KNOWS_ABOUT = Array.from(
  new Set([
    ROLE,
    ...SERVICES.map((service) => service.title.replace(/\.$/, "")),
    ...stackMatrix.flatMap((row) => row.items),
    "SCAEM",
    "Sonderbox",
    "emergency software Venezuela",
    "SEO landing pages",
    "AEO",
  ]),
);

function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: NAME,
    url: SITE_URL,
    jobTitle: ROLE,
    description: AEO_PHRASES[0],
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      addressCountry: LOCATION,
    },
    sameAs: [GITHUB_URL],
    knowsAbout: KNOWS_ABOUT,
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
    name: `Stack — ${NAME}`,
    description: STACK_DESCRIPTION,
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  };
}

function itemListNode() {
  const entries = [
    ...SCAEM_SYSTEMS.map((system) => ({
      name: system.name,
      url: system.url,
    })),
    ...PUBLIC_WORK.map((project) => ({
      name: project.name,
      url: project.url,
    })),
  ];

  return {
    "@type": "ItemList",
    "@id": ITEM_LIST_ID,
    name: `SCAEM systems and public work by ${NAME}`,
    itemListElement: entries.map((entry, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: entry.name,
      url: entry.url,
    })),
  };
}

/** Structured data for `/`: Person + WebSite + ProfilePage + ItemList. */
export function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), websiteNode(), profilePageNode(), itemListNode()],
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
