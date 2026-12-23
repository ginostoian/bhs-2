import PageSchema from "@/components/brand/PageSchema";
import Faq from "@/components/brand/Faq";
import { FaqSchema } from "@/components/brand/Schema";
import { getPageFaqs } from "@/libs/pageFaqs";
import RelatedGuides from "@/components/brand/RelatedGuides";
import Link from "next/link";
import Image from "next/image";
import config from "@/config";
import { getSEOTags } from "@/libs/seo";
export const metadata = getSEOTags({
  title: "Renovation Cost Calculators London 2026 | Fees & VAT Included",
  description:
    "Find out what your extension, loft, kitchen, bathroom or renovation could cost in London, in about two minutes. No email needed to see the figure.",
  canonicalUrlRelative: "/tools",
  openGraph: {
    title: "Renovation Cost Calculators London 2026 | Fees & VAT Included",
    description:
      "See what your London project could cost, in private, in about two minutes.",
    url: `https://${config.domainName}/tools`,
  },
  keywords: [
    "renovation cost calculator London",
    "bathroom cost calculator",
    "kitchen renovation calculator",
    "extension cost calculator London",
  ],
});
export default function Page() {
  const calculators = [
    {
      title: "Kitchen Renovation Calculator",
      description:
        "What a new kitchen costs fitted, not just the cabinets.",
      image: "/assets/img/kitchen/contemporary-kitchen.webp",
      link: "/kitchen-calculator",
      features: [
        "Kitchen size calculation",
        "Material selection",
        "Electrics & plumbing",
        "PDF download",
      ],
      estimatedTime: "About 2 minutes",
      accuracy: "Planning estimate",
    },
    {
      title: "Bathroom Renovation Calculator",
      description:
        "The whole job, from strip-out to the last tile. Try it with your layout, then with the one you want.",
      image: "/assets/img/bathroom/industrial-bathroom.webp",
      link: "/tools/bathroom-cost-calculator",
      features: [
        "Bathroom size options",
        "Layout changes",
        "Tiling levels",
        "Fixture selection",
      ],
      estimatedTime: "About 1 minute",
      accuracy: "Planning estimate",
    },
    {
      title: "House Extension Calculator",
      description:
        "Rear, side return, wraparound or two storeys, with the fees and VAT other calculators leave out.",
      image: "/assets/img/extension/extension-1.webp",
      link: "/extension-calculator",
      features: [
        "Extension type",
        "Size calculation",
        "Finishing options",
        "PDF download",
      ],
      estimatedTime: "About 2 minutes",
      accuracy: "Planning estimate",
    },
    {
      title: "Loft Conversion Calculator",
      description:
        "Price a Velux, dormer, L-shaped, hip-to-gable or mansard loft with every fee, a contingency and VAT, plus how long the build takes.",
      image: "/assets/img/extension/extension-1.webp",
      link: "/loft-conversion-cost-calculator",
      estimatedTime: "About 1 minute",
    },
    {
      title: "General Renovation Calculator",
      description:
        "From a fresh coat of paint to back-to-brick, sized to your home.",
      image: "/assets/img/general/london-grey-living-room.webp",
      link: "/renovation-calculator",
      features: [
        "Room-by-room breakdown",
        "Material selection",
        "Labour costs",
        "PDF download",
      ],
      estimatedTime: "About 2 minutes",
      accuracy: "Planning estimate",
    },
    {
      title: "BTU Calculator",
      description:
        "Find the right size of radiator, so the room is warm and you haven't bought two too many.",
      image: "/assets/img/general/living-room-1.webp",
      link: "/btu-calculator",
      features: [
        "Room size calculation",
        "Insulation assessment",
        "Heating type selection",
        "Cost estimates",
      ],
      estimatedTime: "About 1 minute",
      accuracy: "Planning estimate",
    },
  ];
  return (
    <main>
      <section className="bh-wrap bh-section">
        <p className="bh-eyebrow">Cost planning</p>
        <h1 className="bh-title">
          Find out what it costs, before you talk to a builder.
        </h1>
        <p className="bh-lead">
          It&apos;s hard to ask the price when you suspect the answer will hurt. So ask here first. You&apos;ll see the figure on the page, with what&apos;s in it and what isn&apos;t, and nobody will ring you unless you ask.
        </p>
        <p className="bh-lead" style={{ marginTop: 16 }}>
          Rather see a list? Here are our{" "}
          <Link className="bh-text-link" href="/prices">
            London renovation prices for 2026
          </Link>
          , checked against the national price guides.
        </p>
      </section>
      <section className="bh-wrap bh-section">
        <div className="bh-project-grid">
          {calculators.map((c) => (
            <Link key={c.link} className="bh-project-card" href={c.link}>
              <Image
                src={c.image}
                alt={c.title}
                width={800}
                height={600}
                sizes="(max-width:700px) 100vw, 33vw"
              />
              <p className="bh-eyebrow">{c.estimatedTime}</p>
              <h2 className="bh-heading" style={{ fontSize: 28 }}>
                {c.title}
              </h2>
              <p>{c.description}</p>
              <p className="bh-text-link">Open calculator →</p>
            </Link>
          ))}
        </div>
      </section>
      <Faq items={getPageFaqs("tools")} title="About the calculators" />
      <FaqSchema items={getPageFaqs("tools")} path="/tools" />
      <PageSchema
        type="CollectionPage"
        name="Renovation cost calculators"
        description="Free cost calculators for London extensions, lofts, kitchens, bathrooms and renovations."
        path="/tools"
        mainEntity={{
          "@type": "ItemList",
          itemListElement: calculators.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.title,
            url: `https://${config.domainName}${c.link}`,
          })),
        }}
      />
    <RelatedGuides context="tools" /></main>
  );
}
