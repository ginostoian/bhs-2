import PageSchema from "@/components/brand/PageSchema";
import RelatedGuides from "@/components/brand/RelatedGuides";
import ProjectGallery from "@/components/brand/ProjectGallery";
import Faq from "@/components/brand/Faq";
import { JsonLd, FaqSchema } from "@/components/brand/Schema";
import { ProjectCTA, ProjectCards } from "@/components/brand/ServicePage";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import config from "@/config";
import {
  getPortfolioProjectBySlug,
  getPortfolioProjects,
  getRelatedPortfolioProjects,
} from "@/libs/portfolio-projects";
import { getSEOTags } from "@/libs/seo";

const siteUrl = `https://${config.domainName}`;
export const dynamicParams = false;

export function generateStaticParams() {
  return getPortfolioProjects().map((project) => ({
    projectId: project.slug,
  }));
}

export function generateMetadata({ params }) {
  const project = getPortfolioProjectBySlug(params.projectId);

  if (!project) {
    return getSEOTags({
      title: "Project Not Found | Better Homes",
      canonicalUrlRelative: "/portfolio",
      extraTags: {
        robots: {
          index: false,
          follow: false,
        },
      },
    });
  }

  const title = `${project.title} | Better Homes`;
  const description = project.teaser.length > 150 ? `${project.teaser.slice(0, 150).replace(/[\s,]+\S*$/, "")}…` : project.teaser;

  return getSEOTags({
    title,
    description,
    canonicalUrlRelative: `/portfolio/${project.slug}`,
    openGraph: {
      title,
      description,
      url: `${siteUrl}/portfolio/${project.slug}`,
      images: [{ url: project.coverImage, alt: project.coverImageAlt }],
    },
    keywords: [
      `${project.location} renovation case study`,
      `${project.category} London`,
      "London design and build case study",
      "trusted renovation company London",
    ],
  });
}

export default function ProjectPage({ params }) {
  const project = getPortfolioProjectBySlug(params.projectId);
  if (!project) notFound();
  const related = getRelatedPortfolioProjects(project.slug, 3);
  const facts = project.caseStudy;
  const images = [...new Set([project.coverImage, ...project.images])];
  const faqs = [
    {
      question: `Could you do something like this ${project.location.split(",")[0]} project in my home?`,
      answer:
        "Probably something close to it. It depends on your house, what's allowed on your street and your budget. Tell us what you like about this one and where you live, and we'll tell you what would carry over.",
    },
    {
      question: "Would mine cost the same?",
      answer:
        "Not exactly, because no two houses are the same behind the plaster. We price yours line by line, and we don't add anything unless you've approved it in writing.",
    },
    {
      question: "Can I bring my own architect or drawings?",
      answer:
        "Yes. If you don't have an architect, we can recommend one. They design it and we build it, and we'll talk to them directly if you'd like.",
    },
  ];
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: project.title,
          description: project.teaser,
          image: images.map((src) => `${siteUrl}${src}`),
          author: {
            "@type": "Organization",
            name: "Better Homes",
            url: siteUrl,
          },
          publisher: { "@id": `${siteUrl}/#organization` },
          mainEntityOfPage: `${siteUrl}/portfolio/${project.slug}`,
        }}
      />
      <FaqSchema items={faqs} path={`/portfolio/${project.slug}`} />
      <PageSchema name={project.title} description={project.teaser} path={`/portfolio/${project.slug}`} />
      <section className="bh-wrap bh-section">
        <p className="bh-eyebrow">
          {project.location} · {project.category}
        </p>
        <h1 className="bh-title" style={{ maxWidth: 920 }}>
          {project.slug === "james-n8"
            ? "A brighter rear and a kitchen the whole family lives in, N8"
            : project.title}
        </h1>
        <p className="bh-lead">{project.teaser}</p>
        {project.servicePath && <div className="bh-actions">
          <Link className="bh-button" href={`/contact?service=${encodeURIComponent(project.serviceName)}#brief`}>Ask about one like this</Link>
          <Link className="bh-text-link" href={project.servicePath}>Explore {project.serviceName.toLowerCase()} →</Link>
        </div>}
        <dl className="bh-facts" style={{ marginTop: 40 }}>
          <div>
            <dt>Location</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>Project type</dt>
            <dd>{facts.projectType}</dd>
          </div>
          {facts.completionPeriod && <div>
            <dt>Completion period</dt>
            <dd>{facts.completionPeriod}</dd>
          </div>}
        </dl>
        <Image
          src={project.coverImage}
          alt={project.coverImageAlt}
          width={1600}
          height={1000}
          priority
          quality={90}
          sizes="100vw"
          style={{
            width: "100%",
            aspectRatio: "16/9",
            objectFit: "cover",
            borderRadius: 0,
            marginTop: 40,
          }}
        />
      </section>
      <section className="bh-wrap bh-section bh-grid-two">
        <div>
          <p className="bh-eyebrow">The brief</p>
          <h2 className="bh-heading">{facts.objective}</h2>
          <p className="bh-lead">
            Construction and installation by Better Homes.
          </p>
        </div>
        <div>
          <h3 style={{ fontSize: 22 }}>What we did</h3>
          <ul className="bh-list">
            {facts.scope.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>
      <section id="project-details" className="bh-band">
        <div className="bh-wrap bh-section">
          <p className="bh-eyebrow">In detail</p>
          <h2 className="bh-heading">
            A closer look at the work
          </h2>
          {facts.details.map((detail) => (
            <article
              key={detail.title}
              className="bh-grid-two"
              style={{ marginTop: 48, alignItems: "center" }}
            >
              <figure style={{ margin: 0 }}>
                <Image
                  src={detail.image}
                  alt={detail.caption}
                  width={1200}
                  quality={90}
                  height={900}
                  sizes="(max-width: 800px) 100vw, 50vw"
                  style={{ width: "100%", height: "auto" }}
                />
                <figcaption className="bh-small" style={{ marginTop: 12 }}>
                  {detail.caption}
                </figcaption>
              </figure>
              <div>
                <h3 className="bh-heading">{detail.title}</h3>
                <p className="bh-lead">{detail.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bh-wrap bh-section">
        <p className="bh-eyebrow">Project gallery</p>
        <h2 className="bh-heading">{project.slug === "anthony-e14" ? "The finished home and the work behind it" : "Photographs from the completed project"}</h2>
        <ProjectGallery images={images} title={project.title} captions={project.imageCaptions} />
      </section>
      <section className="bh-wrap bh-section bh-grid-two">
        <div>
          <p className="bh-eyebrow">The outcome</p>
          <h2 className="bh-heading">What it&apos;s like now</h2>
        </div>
        <ul className="bh-list">
          {facts.outcomes.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>
      {facts.testimonial?.verified === true && facts.testimonial?.reviewUrl ? (
        <section className="bh-wrap bh-section">
          <blockquote className="bh-lead">
            “{facts.testimonial.quote}”
          </blockquote>
          <p className="bh-small">
            {facts.testimonial.author} ·{" "}
            <a className="bh-text-link" href={facts.testimonial.reviewUrl}>
              Read the published review
            </a>
          </p>
        </section>
      ) : null}
      <Faq items={faqs} />
      <ProjectCTA title="Does your house have the same problem?" service={project.serviceName} />
      {related.length ? (
        <section className="bh-wrap bh-section">
          <p className="bh-eyebrow">More of our work</p>
          <h2 className="bh-heading">More finished homes</h2>
          <ProjectCards projects={related} />
        </section>
      ) : null}
      <RelatedGuides context={project.serviceTags?.includes("loft") ? "loft" : project.category.includes("Extension") ? "extension" : project.category.includes("Kitchen") ? "kitchen" : project.category.includes("Bathroom") ? "bathroom" : "renovation"} />
    </main>
  );
}
