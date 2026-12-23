import { JsonLd } from "./Schema";
import { BUSINESS_IDS, SITE_URL, getWebsiteReference } from "@/libs/structuredData";

// WebPage (or AboutPage, ContactPage, CollectionPage). The breadcrumb itself comes from
// Breadcrumbs.jsx, which every public page renders with a matching @id.
export default function PageSchema({ type = "WebPage", name, description, path, mainEntity }) {
  const url = `${SITE_URL}${path}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en-GB",
        isPartOf: getWebsiteReference(),
        publisher: { "@id": BUSINESS_IDS.organization },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(mainEntity ? { mainEntity } : {}),
      }}
    />
  );
}
