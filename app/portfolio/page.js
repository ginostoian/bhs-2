import PageSchema from "@/components/brand/PageSchema";
import PortfolioExplorer from "@/components/brand/PortfolioExplorer";
import RelatedGuides from "@/components/brand/RelatedGuides";
import Link from "next/link";
import Image from "next/image";
import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import { getPageFaqs } from "@/libs/pageFaqs";
import Faq from "@/components/brand/Faq";
import { FaqSchema } from "@/components/brand/Schema";
import { ProjectCards, ProjectCTA } from "@/components/brand/ServicePage";
import { getPortfolioProjects } from "@/libs/portfolio-projects";
export const metadata = getSEOTags({
  title: "Extensions, Lofts & Renovations in London | Our Finished Homes",
  description:
    "See London homes we've finished: extensions, lofts, kitchens, bathrooms and whole houses. Real photos, the area and what was done. Find one like yours.",
  canonicalUrlRelative: "/portfolio",
  openGraph: {
    title: "Extensions, Lofts & Renovations in London | Our Finished Homes",
    description:
      "Real photos of finished extensions, lofts, kitchens, bathrooms and whole houses across London.",
    url: `https://${config.domainName}/portfolio`,
  },
  keywords: [
    "renovation portfolio London",
    "house extension case studies London",
    "kitchen renovation projects London",
    "bathroom renovation portfolio London",
  ],
});
export default function Page() {
  return (
    <main>
      <section className="bh-wrap bh-section">
        <p className="bh-eyebrow">Our work</p>
        <h1 className="bh-title">London homes we&apos;ve finished</h1>
        <p className="bh-lead">
          Find the one that looks most like yours. Same type of house, same awkward kitchen, same missing bedroom. Every photo is of a home we worked on, and each page says what was done.
        </p>
      </section>
      <section className="bh-wrap" style={{ paddingBottom: 80 }}>
        <PortfolioExplorer projects={getPortfolioProjects().map(p => ({
          slug:p.slug, title:p.title, teaser:p.teaser, location:p.location, category:p.category,
          coverImage:p.coverImage, coverImageAlt:p.coverImageAlt,
          tags:p.serviceTags || [p.category.includes("Extension") && "extension", p.category.includes("Renovation") && "renovation", p.category.includes("Kitchen") && "kitchen", p.category.includes("Bathroom") && "bathroom"].filter(Boolean),
        }))} />
      </section>
      <Faq items={getPageFaqs("portfolio")} title="About these projects" />
      <FaqSchema items={getPageFaqs("portfolio")} path="/portfolio" />
      <PageSchema
        type="CollectionPage"
        name="London homes we've finished"
        description="Finished extensions, loft conversions, renovations, kitchens and bathrooms by Better Homes in London."
        path="/portfolio"
        mainEntity={{
          "@type": "ItemList",
          itemListElement: getPortfolioProjects().map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: `https://${config.domainName}/portfolio/${p.slug}`,
          })),
        }}
      />
      <ProjectCTA title="Seen one that looks like yours?" />
    <RelatedGuides context="portfolio" /></main>
  );
}
