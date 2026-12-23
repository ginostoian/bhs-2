import { BUSINESS_IDS } from "@/libs/structuredData";
import PageSchema from "@/components/brand/PageSchema";
import { businessFacts } from "@/libs/businessFacts";
import RelatedGuides from "@/components/brand/RelatedGuides";
import Link from "next/link";
import Image from "next/image";
import { getSEOTags } from "@/libs/seo";
import { getPageFaqs } from "@/libs/pageFaqs";
import Faq from "@/components/brand/Faq";
import { FaqSchema } from "@/components/brand/Schema";
import { ProjectCTA } from "@/components/brand/ServicePage";
import ProofStrip from "@/components/brand/ProofStrip";
import styles from "./page.module.css";

export const metadata = getSEOTags({
  title: "About Better Homes | London Builders Based in Chingford",
  description:
    "Meet Gino, Celli and the team. London builders for 12+ years, 5.0 from 51 Houzz reviews. One named person runs your job, and answers for it afterwards.",
  canonicalUrlRelative: "/about",
});

const services = [
  [
    "Extensions",
    "/house-extension",
    "When the kitchen has stopped working for the number of people in it.",
  ],
  [
    "Loft conversions",
    "/loft-conversion",
    "When you need a bedroom and don't want to move for it.",
  ],
  [
    "Whole-home renovations",
    "/general-renovation",
    "When everything needs doing, and it needs doing in the right order.",
  ],
  [
    "Kitchens",
    "/kitchen-renovation",
    "When you've bought the units and now need five trades to turn up.",
  ],
  [
    "Bathrooms",
    "/bathroom-renovation",
    "When it leaks, or it's about to, or you just can't look at it any longer.",
  ],
  [
    "Basements",
    "/basement-conversion",
    "When the space is already under your feet, and you want it dry.",
  ],
];

export default function Page() {
  const faqs = getPageFaqs("about");
  return (
    <main>
      <section className={`bh-wrap bh-section ${styles.hero}`}>
        <div>
          <p className="bh-eyebrow">About Better Homes</p>
          <h1 className="bh-title">
            You&apos;re giving someone your keys. You should know who they are.
          </h1>
          <p className="bh-lead">
            Most people choose a builder once or twice in their lives, with a lot of money at stake and no real way of checking. That&apos;s an uncomfortable position. This page is here to make it less so.
          </p>
          <p className={styles.intro}>
            We&apos;re Gino, Celli and a team of tradespeople, based in Chingford. We&apos;ve been working in London homes for more than 12 years.
          </p>
          <div className="bh-actions">
            <Link href="/contact#brief" className="bh-button">
              Send us your brief
            </Link>
            <Link href="/portfolio" className="bh-text-link">
              See our work →
            </Link>
          </div>
        </div>
        <figure className={styles.photo}>
          <Image
            src="/assets/portfolio/extension-daniel-n19/daniel-home-extension-living-and-kitchen.webp"
            alt="A completed Better Homes kitchen and living space opening onto the garden in N19"
            width={1000}
            height={1000}
            sizes="(max-width: 800px) 100vw, 50vw"
            priority
          />
          <figcaption>
            A family home opened to the garden, N19.{" "}
            <Link href="/portfolio/daniel-n19">Explore the project →</Link>
          </figcaption>
        </figure>
      </section>
      <ProofStrip servicePath="/about" />

      <section className="bh-wrap bh-section bh-grid-two">
        <div>
          <p className="bh-eyebrow">The people behind the work</p>
          <h2 className="bh-heading">
            One person answers for your job. You&apos;ll know their name.
          </h2>
        </div>
        <div className={styles.copy}>
          <p className="bh-lead">
            Building projects go wrong in the gaps. The electrician thought the plumber was doing it. The office didn&apos;t tell the site. Nobody rang you.
          </p>
          <p>
            So we don&apos;t leave a gap. Before work begins, you&apos;re given one name. That person is with you from first visit to handover. They hold the keys, meet the deliveries and the inspectors, and know what you agreed in March when it&apos;s June.
          </p>
          <p>
            You&apos;ll see Gino and Celli named throughout our reviews. That isn&apos;t an accident. When people know who&apos;s responsible, they remember.
          </p>
        </div>
      </section>

      <section className="bh-band">
        <div className="bh-wrap bh-section">
          <p className="bh-eyebrow">What we do</p>
          <h2 className="bh-heading">
            One room or the whole house, run the same way
          </h2>
          <p className="bh-lead">
            A single bathroom gets the same named contact, the same written price and the same rule about extras as a £200,000 renovation.
          </p>
          <div className={styles.services}>
            {services.map(([title, href, body]) => (
              <article key={href}>
                <h3>
                  <Link href={href}>
                    {title} <span aria-hidden="true">↗</span>
                  </Link>
                </h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`bh-wrap bh-section ${styles.reviews}`}>
        <div>
          <p className="bh-eyebrow">Earned in real homes</p>
          <h2 className="bh-heading">
            Don&apos;t take our word for it
          </h2>
          <p className="bh-lead">
            We have 5.0 out of 5 from 51 reviews on Houzz. Read the long ones. People rarely write about the tiles. They write about being listened to, and about what happened when something needed putting right.
          </p>
          <p className={styles.intro}>
            <a
              className="bh-text-link"
              href="https://www.houzz.co.uk/professionals/design-and-build/better-homes-pfvwgb-pf~60790866"
            >
              Read the reviews on Houzz ↗
            </a>
          </p>
        </div>
        <figure className={styles.quote}>
          <blockquote>
            “they both really care and treated my home as if it were their own.”
          </blockquote>
          <figcaption>
            Shyra Muthusamy <span>Homeowner review on Houzz</span>
          </figcaption>
        </figure>
      </section>

      <section className="bh-band">
        <div className="bh-wrap bh-section bh-grid-two">
          <div>
            <p className="bh-eyebrow">Taking responsibility</p>
            <h2 className="bh-heading">
              Things go wrong on building sites. Here&apos;s what happens next.
            </h2>
          </div>
          <div className={styles.copy}>
            <p className="bh-lead">
              Any builder who says nothing ever goes wrong hasn&apos;t built much. What matters is whether you hear about it from us first, and whether the bill is yours.
            </p>
            <p>
              If we find a problem, we show you a photo and explain it. If fixing it costs extra, you get a price in writing and we wait for your answer. If it&apos;s our workmanship, we put it right under the guarantee.
            </p>
            <p>
              Before we leave, we walk round with you, write down whatever you point at and finish it. After that, you have a portal, a phone number and people who remember your house.
            </p>
          </div>
        </div>
      </section>

      <section className="bh-wrap bh-section">
        <p className="bh-eyebrow">The guarantee</p>
        <h2 className="bh-heading">How long we&apos;re responsible for it</h2>
        <dl className="bh-facts">
          <div>
            <dt>Structural work, extensions and loft conversions</dt>
            <dd>{businessFacts.guaranteePeriods.structural}</dd>
          </div>
          <div>
            <dt>Kitchens and bathrooms</dt>
            <dd>{businessFacts.guaranteePeriods.kitchen}</dd>
          </div>
          <div>
            <dt>Painting and decorating</dt>
            <dd>{businessFacts.guaranteePeriods.decoration}</dd>
          </div>
        </dl>
        <p className={styles.intro}>
          {businessFacts.workmanship}
        </p>
        <p className={styles.intro}>
          <Link className="bh-text-link" href="/our-guarantee">
            Read the cover and aftercare details →
          </Link>
        </p>
      </section>

      <section id="design-and-build" className="bh-band">
        <div className="bh-wrap bh-section bh-grid-two">
          <div>
            <p className="bh-eyebrow">Architects</p>
            <h2 className="bh-heading">
              Bring your architect, or use one we recommend
            </h2>
          </div>
          <div className={styles.copy}>
            <p className="bh-lead">
              They design it and we build it. What you shouldn&apos;t be is the messenger, carrying questions from one to the other on your lunch break.
            </p>
            <p>
              So, if you&apos;d like, we talk to them directly and bring you only the decisions. As they draw, we tell you what each version would cost to build.
            </p>
            <p>
              You appoint the architect yourself, and they&apos;re responsible for the design. Their fee and ours are both written down before you commit.
            </p>
          </div>
        </div>
      </section>
      <Faq items={faqs} />
      <FaqSchema items={faqs} path="/about" /><PageSchema type="AboutPage" name="About Better Homes" description="Who runs Better Homes, how we work and who answers for your project." path="/about" mainEntity={{ "@id": BUSINESS_IDS.localBusiness }} />
      <ProjectCTA title="Ask us the awkward questions first." />
    <RelatedGuides context="about" /></main>
  );
}
