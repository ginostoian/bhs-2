import PlanningLinks from "@/components/brand/PlanningLinks";
import { articleServices } from "@/libs/serviceResources";
import Image from "next/image";
import Faq from "@/components/brand/Faq";
import { JsonLd, FaqSchema } from "@/components/brand/Schema";
import { ProjectCTA } from "@/components/brand/ServicePage";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";

import config from "@/config";
import { BOOKING_URL } from "@/libs/booking";
import { getSEOTags } from "@/libs/seo";
import { articles } from "../_assets/content";
import BadgeCategory from "../_assets/components/BadgeCategory";
import Avatar from "../_assets/components/Avatar";

export const dynamic = "force-static";
export const dynamicParams = false;
export const revalidate = 86400;

const siteUrl = `https://${config.domainName}`;

// What a reader of each kind of guide is likely to need next.
const nextSteps = {
  "house-extension": { title: "What would yours cost?", text: "Pick the type, size and postcode. You'll see the build, the fees and the VAT, without giving us your details.", label: "Price my extension", href: "/extension-calculator", end: "Thinking about extending? Send us your street." },
  loft: { title: "What would yours cost?", text: "Pick your roof type and postcode. You'll see the build, the fees and the VAT, without giving us your details.", label: "Price my loft", href: "/loft-conversion-cost-calculator", end: "Not sure your loft is high enough? Ask us." },
  kitchen: { title: "What would yours cost, fitted?", text: "Units, worktops, plumbing, electrics and fitting, priced for your room in about two minutes.", label: "Price my kitchen", href: "/kitchen-calculator", end: "Already have a kitchen plan? Let us check it before you order." },
  bathroom: { title: "What would yours cost?", text: "Try it once with the layout you have and once with the layout you want. The difference is worth knowing.", label: "Price my bathroom", href: "/tools/bathroom-cost-calculator", end: "What's wrong with the bathroom you have?" },
  default: { title: "Rather just ask someone?", text: "Twenty minutes on the phone with a builder. We'll tell you what applies to your house and what doesn't.", label: "Book a 20-minute call", href: BOOKING_URL, end: "What's bothering you about the house?" },
};
const getNextStep = ({ slug }) =>
  nextSteps[
    /finance|loans|checklist|refused/.test(slug) ? "default"
      : slug.includes("loft") ? "loft"
      : slug.includes("bathroom") ? "bathroom"
      : slug.includes("extension") ? "house-extension"
      : slug.includes("kitchen") ? "kitchen"
      : "default"
  ];

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const buildArticleSchema = (article) => {
  const pageUrl = `${siteUrl}/blog/${article.slug}`;

  const graph = [
    {
      "@type": "BlogPosting",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: pageUrl,
      headline: article.title,
      name: article.title,
      description: article.description,
      image: [`${siteUrl}${article.image.urlRelative}`],
      datePublished: article.publishedAt,
      dateModified: article.dateModified || article.publishedAt,
      articleSection: article.categories
        .map((category) => category.title)
        .join(", "),
      author: {
        "@type": "Person",
        name: article.author.name,
        jobTitle: article.author.job,
        url: `${siteUrl}/blog/author/${article.author.slug}`,
      },
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-GB",
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
  ];

  if (article.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: article.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};

export function generateStaticParams() {
  return articles.map((article) => ({
    articleId: article.slug,
  }));
}

export function generateMetadata({ params }) {
  const article = articles.find((item) => item.slug === params.articleId);

  if (!article) {
    return getSEOTags({
      title: `${config.appName} Blog`,
      description:
        "Practical, London-focused guidance for homeowners planning extensions, loft conversions and full renovations.",
      canonicalUrlRelative: "/blog",
    });
  }

  return getSEOTags({
    title: article.seoTitle || article.title,
    description: article.description,
    canonicalUrlRelative: `/blog/${article.slug}`,
    ...(article.noindex ? { extraTags: { robots: { index: false, follow: true } } } : {}),
    openGraph: {
      title: article.seoTitle || article.title,
      description: article.description,
      url: `${siteUrl}/blog/${article.slug}`,
      images: [
        {
          url: article.image.urlRelative,
          width: 1200,
          height: 660,
        },
      ],
    },
    keywords: [
      article.title,
      "London house extension advice",
      "London loft conversion guide",
      "home renovation planning UK",
    ],
  });
}

export default function ArticlePage({ params }) {
  const article = articles.find((x) => x.slug === params.articleId);
  if (!article) notFound();
  const cta = getNextStep(article);
  const related = articles
    .filter(
      (x) =>
        x.slug !== article.slug &&
        x.categories.some((c) =>
          article.categories.some((a) => a.slug === c.slug),
        ),
    )
    .slice(0, 3);
  const faqs = [
    {
      question: "Does this apply to my house?",
      answer:
        "Most of it, but every house has its own quirks. Send us your postcode and a few lines about what you're planning, and we'll tell you what's different about yours.",
    },
    {
      question: "What do you need from me for a first conversation?",
      answer:
        "Your postcode, what isn't working and a rough budget. Drawings help if you have them, but you don't need them. If the project needs an architect, we can recommend one.",
    },
  ];
  return (
    <>
      <JsonLd data={buildArticleSchema({ ...article, faqs: [] })} />
      <article className="bh-wrap">
        <header className="bh-section">
          <p className="bh-eyebrow">
            {article.categories.map((c) => c.title).join(" · ")}
          </p>
          <h1 className="bh-title" style={{ maxWidth: 1000 }}>
            {article.title}
          </h1>
          <p className="bh-lead">{article.lead || article.description}</p>
          <div className="bh-small" style={{ marginTop: 24 }}>
            By{" "}
            <Link href={`/blog/author/${article.author.slug}`}>
              {article.author.name}
            </Link>{" "}
            · Published{" "}
            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
            {article.dateModified ? (
              <>
                {" "}
                · Updated{" "}
                <time dateTime={article.dateModified}>
                  {formatDate(article.dateModified)}
                </time>
              </>
            ) : null}
          </div>
          <Image
            src={article.image.urlRelative}
            alt={article.image.alt || article.title}
            width={1200}
            height={660}
            priority
            sizes="100vw"
            style={{
              width: "100%",
              height: "auto",
              maxHeight: 580,
              objectFit: "cover",
              marginTop: 40,
              borderRadius: 0,
            }}
          />
        </header>
        <div className="bh-article-layout">
          <div className="prose">{article.content}<PlanningLinks article servicePath={articleServices[article.slug]} /></div>
          <aside>
            <p className="bh-eyebrow">Your project</p>
            <h2 className="bh-heading" style={{ fontSize: 28 }}>
              {cta.title}
            </h2>
            <p>
              {cta.text}
            </p>
            <a
              className="bh-button"
              style={{ marginTop: 24 }}
              href={cta.href}
            >
              {cta.label}
            </a>
            <div style={{ marginTop: 40 }}>
              <p className="bh-eyebrow">Related reading</p>
              {related.map((x) => (
                <Link
                  key={x.slug}
                  href={`/blog/${x.slug}`}
                  className="bh-reading-link"
                >
                  {x.title} ↗
                </Link>
              ))}
            </div>
            <p className="bh-small" style={{ marginTop: 32 }}>
              Prices here are a guide, not a quote for your home. See them all on our{" "}
              <Link className="bh-text-link" href="/prices">
                London prices page
              </Link>
              .
            </p>
          </aside>
        </div>
      </article>
      <Faq items={faqs} title="And for your own home?" />
      <FaqSchema
        items={[...(article.faqs || []), ...faqs]}
        path={`/blog/${article.slug}`}
      />
      <ProjectCTA title={cta.end} />
    </>
  );
}
