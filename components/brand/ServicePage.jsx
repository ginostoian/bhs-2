import ServiceConfidence, { ServiceAftercare } from "./ServiceConfidence";
import PlanningLinks from "./PlanningLinks";
import RelatedGuides from "./RelatedGuides";
import Image from "next/image";
import Link from "next/link";
import Faq from "./Faq";
import ProofStrip from "./ProofStrip";
import HeroProof from "./HeroProof";
import MobileTrust from "./MobileTrust";
import { serviceStories } from "./serviceStories";
import { FaqSchema, ServiceSchema } from "./Schema";
import PageSchema from "./PageSchema";
import { BOOKING_URL } from "@/libs/booking";
import { SITE_URL } from "@/libs/structuredData";
import { getPortfolioProjects } from "@/libs/portfolio-projects";
import { ClientVoices, RecentJobs } from "./RealProof";
const serviceKeys = {
  "/loft-conversion": "loft",
  "/general-renovation": "renovation",
  "/kitchen-renovation": "kitchen",
  "/bathroom-renovation": "bathroom",
  "/basement-conversion": "basement",
};
const serviceNouns = {
  "/loft-conversion": "loft conversion",
  "/general-renovation": "full house renovation",
  "/kitchen-renovation": "kitchen renovation",
  "/bathroom-renovation": "bathroom renovation",
  "/basement-conversion": "basement conversion",
};
const serviceCalculators = {
  "/kitchen-renovation": { href: "/kitchen-calculator", label: "Estimate your kitchen cost" },
  "/bathroom-renovation": { href: "/tools/bathroom-cost-calculator", label: "Estimate your bathroom cost" },
  "/basement-conversion": { href: "/extension-calculator", label: "Estimate your basement cost" },
  "/loft-conversion": { href: "/loft-conversion-cost-calculator", label: "Estimate your loft cost" },
  default: { href: "/renovation-calculator", label: "Estimate your renovation cost" },
};
export function ProjectCards({ projects }) {
  return (
    <div className="bh-project-grid">
      {projects.map((p) => (
        <Link
          className="bh-project-card"
          href={`/portfolio/${p.slug}`}
          key={p.slug}
        >
          <Image
            src={p.coverImage}
            alt={p.coverImageAlt}
            width={800}
            height={600}
            sizes="(max-width:700px) 100vw, 33vw"
          />
          <p className="bh-small">
            {p.location} · {p.category}
          </p>
          <h3>{p.title}</h3>
          <p>{p.teaser}</p>
        </Link>
      ))}
    </div>
  );
}
export function ProjectCTA({
  title = "What's bothering you about the house?",
  service,
}) {
  return (
    <section className="bh-dark">
      <div className="bh-wrap bh-section bh-grid-two">
        <div>
          <p className="bh-eyebrow">Your next step</p>
          <h2 className="bh-heading">{title}</h2>
        </div>
        <div>
          <p className="bh-lead">
            A few lines are enough. You don&apos;t need drawings or a finished plan. We&apos;ll tell you honestly what&apos;s possible, roughly what it costs and whether we&apos;re the right people for it.
          </p>
          <div className="bh-actions">
            <a className="bh-button" href={BOOKING_URL}>
              Book a 20-minute call
            </a>
            <Link
              href={
                service
                  ? `/contact?service=${encodeURIComponent(service)}#brief`
                  : "/contact#brief"
              }
              className="bh-text-link"
            >
              Send us your brief
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export default function ServicePage({
  name,
  path,
  title,
  heading,
  intro,
  image,
  costs = [],
  scope = [],
  faqs = [],
  costRows,
  range,
  timeline,
  guarantee,
  projects: slugs = [],
  notes = [],
}) {
  const story = serviceStories[path];
  // Search-matching wording for headings; the expressive lines stay as supporting copy.
  const noun = serviceNouns[path] ?? name.toLowerCase();
  const Noun = noun.charAt(0).toUpperCase() + noun.slice(1);
  const calculator = serviceCalculators[path] ?? serviceCalculators.default;
  const introduction = story?.intro ?? intro;
  const projects = getPortfolioProjects()
    .filter((p) => slugs.includes(p.slug))
    .slice(0, 3);
  return (
    <main>
      <ServiceSchema
        name={`${name} in London`}
        path={path}
        description={introduction}
      />
      <PageSchema name={heading ?? `${name} in London`} description={introduction} path={path} mainEntity={{ "@id": `${SITE_URL}${path}#service` }} />
      <FaqSchema items={faqs} path={path} />
      <section id="overview" className="bh-wrap bh-section bh-mobile-hero">
        <div className="bh-grid-two">
          <div>
            <h1 className="bh-title">{heading ?? `${name} in London`}</h1>
            <p className="bh-lead" style={{ fontWeight: 500, color: "#4D5B4B", marginBottom: 12 }}>{title}</p>
            <p className="bh-lead">{introduction}</p>
            <MobileTrust />
            <div className="bh-actions">
              <Link
                className="bh-button"
                href={`/contact?service=${encodeURIComponent(name)}#brief`}
              >
                Send us your brief
              </Link>
              <a className="bh-text-link" href="#costs">
                See what it costs
              </a>
            </div>
            <HeroProof path={path} />
          </div>
          <figure>
            <Image
              src={image}
              alt={`${name} project by Better Homes in London`}
              width={1000}
              height={800}
              priority
              sizes="(max-width:700px) 100vw, 50vw"
              style={{
                width: "100%",
                height: "100%",
                maxHeight: 540,
                objectFit: "cover",
                borderRadius: 0,
              }}
            />
          </figure>
        </div>
      </section>
      <ProofStrip servicePath={path} />
      <div className="bh-wrap" style={{ marginTop: 32 }}>
        <dl className="bh-facts">
          <div>
            <dt>Guide budget</dt>
            <dd>{range}</dd>
          </div>
          <div>
            <dt>Typical construction programme</dt>
            <dd>{timeline}</dd>
          </div>
          <div>
            <dt>Workmanship aftercare</dt>
            <dd>{guarantee}</dd>
          </div>
        </dl>
      </div>
      <RecentJobs
        service={serviceKeys[path]}
        title={`Recent ${noun} jobs and real prices`}
      />
      <ClientVoices service={serviceKeys[path]} />
      <section className="bh-wrap bh-section" id="types">
        <div className="bh-grid-two">
          <div>
            <p className="bh-eyebrow">What people worry about</p>
            <h2 className="bh-heading">{Noun} options for London homes</h2>
          </div>
          <p className="bh-lead">
            {story?.optionsLead}
          </p>
        </div>
        {story ? (
          <div className="bh-project-grid" style={{ marginTop: 36 }}>
            {story.moments.map(([title, text]) => (
              <article
                key={title}
                style={{ borderTop: "1px solid #D8D2C6", paddingTop: 24 }}
              >
                <h3
                  style={{ fontSize: 24, lineHeight: 1.25, marginBottom: 12 }}
                >
                  {title}
                </h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        ) : null}
        {costs.length ? (
          <h3 className="bh-heading" style={{ marginTop: 56 }}>
            {costs[0].price || costs[0].range ? "Your options, and what each costs" : "Your options"}
          </h3>
        ) : null}
        <div className="bh-project-grid" style={{ marginTop: 40 }}>
          {costs.map((c) => (
            <article key={c.title}>
              <p className="bh-eyebrow">{c.price || c.range}</p>
              <h3 style={{ fontSize: 24, lineHeight: 1.25, marginBottom: 16 }}>
                {c.title}
              </h3>
              <p>{c.description || c.body}</p>
              {c.timeline ? (
                <p className="bh-small" style={{ marginTop: 16 }}>
                  {c.timeline}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
      {projects.length ? (
        <section id="projects" className="bh-band">
          <div className="bh-wrap bh-section">
            <p className="bh-eyebrow">Completed work</p>
            <h2 className="bh-heading">{path === "/loft-conversion" ? "Loft and renovation projects we have completed" : `${Noun} projects we have completed`}</h2>
            {path === "/loft-conversion" && <p className="bh-small">Explore loft and bathroom work in E17 and a combined extension, loft and refurbishment project in E10.</p>}
            <ProjectCards projects={projects} />
          </div>
        </section>
      ) : null}
      <ServiceConfidence servicePath={path} />
      <section className="bh-wrap bh-section" id="scope">
        <div className="bh-grid-two">
          <div>
            <p className="bh-eyebrow">Your quotation</p>
            <h2 className="bh-heading">What your {noun} quote includes</h2>
            <p className="bh-lead">
              Every item has its own line and its own price, and VAT is shown. So
              is what we&apos;ve left out, because that&apos;s usually where the
              surprises live.
            </p>
          </div>
          <ul className="bh-list">
            {scope.map((s, i) => (
              <li key={i}>
                {typeof s === "string" ? (
                  s
                ) : (
                  <>
                    <h3 style={{ fontSize: 20, marginBottom: 8 }}>{s.title}</h3>
                    <p>{s.body || s.description}</p>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bh-band">
        <div className="bh-wrap bh-section">
          <p className="bh-eyebrow">Design and construction</p>
          <h2 className="bh-heading">
            Do you need an architect? How we work with yours
          </h2>
          <div className="bh-grid-two">
            <article>
              <h3 style={{ fontSize: 24, marginBottom: 16 }}>
                You don&apos;t have one yet
              </h3>
              <p>
                Not every job needs one. If yours does, we can recommend
                someone. They draw it, and we tell you what each version would
                cost to build while it&apos;s still easy to change your mind.
              </p>
            </article>
            <article>
              <h3 style={{ fontSize: 24, marginBottom: 16 }}>
                You already have one
              </h3>
              <p>
                Good. We&apos;ll work from their drawings and deal with them
                directly if you&apos;d like, so you&apos;re not passing messages
                between two people who should be talking to each other.
              </p>
            </article>
          </div>
          <p className="bh-small" style={{ marginTop: 28 }}>
            The architect is appointed by you and is responsible for the design.
            We&apos;re responsible for the building. Fees for both are written
            down before you commit.
          </p>
        </div>
      </section>
      <section className="bh-wrap bh-section" id="process">
        <p className="bh-eyebrow">How we work</p>
        <h2 className="bh-heading">How your {noun} works, step by step</h2>
        <ol className="bh-list">
          {[
            [
              "Tell us what's wrong",
              "A call, then a visit. We'll say whether your budget fits what you want. If it doesn't, you'll hear it now.",
            ],
            [
              "Agree the price",
              "A written quote, line by line, with dates. Change it until it's right. Nothing starts until you say so.",
            ],
            [
              "Get on with your life",
              "A weekly update with photos, and the odd decision. At the end we walk round together, fix what you find and hand over the paperwork.",
            ],
          ].map(([t, b], i) => (
            <li className="bh-grid-two" key={t}>
              <h3 style={{ fontSize: 22 }}>
                <span className="bh-small" style={{ marginRight: 20 }}>
                  0{i + 1}
                </span>
                {t}
              </h3>
              <p>{b}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="bh-dark" id="costs">
        <div className="bh-wrap bh-section">
          <p className="bh-eyebrow">Cost planning</p>
          <h2 className="bh-heading">
            How much does a {noun} cost in London?
          </h2>
          <p className="bh-lead">
            {range}. Your own quote lists every item and shows VAT
            separately, so you can hold it next to anybody else&apos;s.
          </p>
          {notes.length ? (
            <ul className="bh-list">
              {notes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ) : null}
          {costRows ? (
            <div style={{ overflowX: "auto", marginTop: 32 }}>
              <table className="bh-cost-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Floor area</th>
                    <th>Basic refurbishment</th>
                    <th>Mid-range</th>
                    <th>High specification</th>
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((r) => (
                    <tr key={r.home}>
                      <th>{r.home}</th>
                      <td>{r.size}</td>
                      <td>{r.basic}</td>
                      <td>{r.mid}</td>
                      <td>{r.high}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="bh-small">
                Basic figures describe lighter refurbishment. They do not
                represent a complete structural and services renovation.
              </p>
            </div>
          ) : null}
          <div className="bh-actions">
            <Link href={calculator.href} className="bh-button">
              {calculator.label}
            </Link>
            <Link href="/tools" className="bh-text-link">
              All cost planning tools
            </Link>
          </div>
        </div>
      </section>
      <section id="guarantees" className="bh-wrap bh-section">
        <span id="why-us" />
        <div className="bh-grid-two">
          <div>
            <p className="bh-eyebrow">After we&apos;ve gone</p>
            <h2 className="bh-heading">
              {Noun} guarantee and aftercare
            </h2>
          </div>
          <div>
            <ServiceAftercare />
          </div>
        </div>
      </section>
      <PlanningLinks servicePath={path} />
      <Faq id="faq" items={faqs} title={`${Noun} FAQs`} />
      <ProjectCTA service={name} title={story?.cta} />
      <RelatedGuides context={{ "/loft-conversion": "loft", "/general-renovation": "renovation", "/kitchen-renovation": "kitchen", "/bathroom-renovation": "bathroom", "/basement-conversion": "basement" }[path]} />
    </main>
  );
}
