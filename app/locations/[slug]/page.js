import Link from "next/link";
import { notFound } from "next/navigation";

import EnquiryForm from "@/components/brand/EnquiryForm";
import Faq from "@/components/brand/Faq";
import MobileTrust from "@/components/brand/MobileTrust";
import ProofStrip from "@/components/brand/ProofStrip";
import { ClientVoices, RecentJobs } from "@/components/brand/RealProof";
import { JsonLd } from "@/components/brand/Schema";
import { areaDetails } from "@/libs/areaDetails";
import { BOOKING_URL } from "@/libs/booking";
import { LONDON_LOCATIONS, getLocationBySlug } from "@/libs/locations";
import { getSEOTags } from "@/libs/seo";
import {
  BUSINESS_IDS,
  SITE_URL,
  getBreadcrumbSchema,
  getWebsiteReference,
} from "@/libs/structuredData";

export const dynamicParams = false;
export const revalidate = 86400;

const services = [
  ["House extensions", "/house-extension"],
  ["Loft conversions", "/loft-conversion"],
  ["Whole-home renovations", "/general-renovation"],
  ["Kitchen renovations", "/kitchen-renovation"],
  ["Bathroom renovations", "/bathroom-renovation"],
];

export const generateStaticParams = () =>
  LONDON_LOCATIONS.map((location) => ({ slug: location.slug }));

const getArea = (slug) => {
  const location = getLocationBySlug(slug);
  const detail = location && areaDetails[location.slug];
  return detail ? { ...detail, name: location.name, slug: location.slug } : null;
};

export function generateMetadata({ params }) {
  const area = getArea(params.slug);
  if (!area) notFound();
  const path = `/locations/${area.slug}`;
  return getSEOTags({
    title: area.title,
    description: area.description,
    canonicalUrlRelative: path,
    openGraph: { title: area.title, description: area.description, url: `${SITE_URL}${path}` },
    keywords: [`builders in ${area.name}`, `${area.name} renovation builders`],
  });
}

const buildSchema = (area) => {
  const url = `${SITE_URL}/locations/${area.slug}`;
  const place = {
    "@type": "Place",
    name: `${area.name}, London`,
    containedInPlace: { "@type": "AdministrativeArea", name: area.borough },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: area.title,
        description: area.description,
        isPartOf: getWebsiteReference(),
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Building and renovation in ${area.name}`,
        serviceType: "Home renovation and construction",
        url,
        provider: { "@id": BUSINESS_IDS.localBusiness },
        areaServed: place,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Building services in ${area.name}`,
          itemListElement: services.map(([name, path]) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, url: `${SITE_URL}${path}` },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: area.faqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
      getBreadcrumbSchema([
        ["Areas", "/locations"],
        [area.name, `/locations/${area.slug}`],
      ]),
    ],
  };
};

function AreaSection({ eyebrow, heading, body, points, band }) {
  const inner = (
    <div className="bh-wrap bh-section">
      <div className="bh-grid-two">
        <div>
          <p className="bh-eyebrow">{eyebrow}</p>
          <h2 className="bh-heading">{heading}</h2>
        </div>
        <div>
          {body.map((text, i) => (
            <p key={text} className={i === 0 ? "bh-lead" : undefined} style={i ? { marginTop: 18 } : undefined}>
              {text}
            </p>
          ))}
        </div>
      </div>
      {points ? (
        <div className="bh-project-grid" style={{ marginTop: 40 }}>
          {points.map(([title, text]) => (
            <article key={title} style={{ borderTop: "1px solid #D8D2C6", paddingTop: 24 }}>
              <h3 style={{ fontSize: 22, lineHeight: 1.3, marginBottom: 12 }}>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
  return <section className={band ? "bh-band" : undefined}>{inner}</section>;
}

export default function LocationPage({ params }) {
  const area = getArea(params.slug);
  if (!area) notFound();
  const [first, ...rest] = area.sections;
  const nearby = area.nearby.map(getLocationBySlug).filter(Boolean);

  return (
    <main>
      <JsonLd data={buildSchema(area)} />
      <section className="bh-wrap bh-section bh-mobile-hero">
        <nav aria-label="Breadcrumb" className="bh-eyebrow">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/locations">Areas</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">{area.name}</span>
        </nav>
        <h1 className="bh-title" style={{ maxWidth: 940 }}>
          {area.h1}
        </h1>
        <p className="bh-lead" style={{ maxWidth: 760 }}>
          {area.lead}
        </p>
        <MobileTrust />
        <div className="bh-actions">
          <a className="bh-button" href="#brief">
            Send us your brief
          </a>
          <a className="bh-text-link" href={BOOKING_URL}>
            Book a 20-minute call
          </a>
        </div>
      </section>
      <ProofStrip />
      <AreaSection {...first} />
      {area.showJobs === false ? null : (
        <RecentJobs postcodes={area.postcodes} title={area.jobsTitle} />
      )}
      <ClientVoices keys={area.reviews} title={area.reviewsTitle} />
      {rest.map((section, i) => (
        <AreaSection key={section.heading} {...section} band={i % 2 === 1} />
      ))}
      <Faq
        id="faq"
        title={`Questions from ${area.name}`}
        items={area.faqs.map(([question, answer]) => ({ question, answer }))}
      />
      <section className="bh-band" id="brief">
        <div className="bh-wrap bh-section bh-grid-two">
          <div>
            <p className="bh-eyebrow">Your next step</p>
            <h2 className="bh-heading">{area.cta[0]}</h2>
            <p className="bh-lead">{area.cta[1]}</p>
            <ul style={{ marginTop: 28, listStyle: "none", padding: 0, display: "grid", gap: 10 }}>
              {area.link ? (
                <li>
                  <Link className="bh-text-link" href={area.link[0]}>
                    {area.link[1]} →
                  </Link>
                </li>
              ) : null}
              {services.map(([label, href]) => (
                <li key={href}>
                  <Link className="bh-text-link" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
              {nearby.map((n) => (
                <li key={n.slug}>
                  <Link className="bh-text-link" href={`/locations/${n.slug}`}>
                    Builders in {n.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
