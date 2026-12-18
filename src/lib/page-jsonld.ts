import { SITE_CONFIG } from "./site";

export interface PageJsonLdInput {
  path: string;
  name: string;
  description: string;
  lastReviewed: string;
  citations?: readonly string[];
}

export function buildPageJsonLd({
  path,
  name,
  description,
  lastReviewed,
  citations = [],
}: PageJsonLdInput) {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  const url = `${base}${path}`;

  const webPage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    lastReviewed,
    isPartOf: { "@id": `${base}/#website` },
    about: {
      "@type": "VideoGame",
      name: "Defilade",
      gamePlatform: "PC (Steam)",
      sameAs: `https://store.steampowered.com/app/${SITE_CONFIG.steamAppId}`,
      author: { "@type": "Organization", name: "RBGames" },
    },
  };

  if (citations.length > 0) {
    webPage.citation = citations;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      webPage,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_CONFIG.name, item: `${base}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
