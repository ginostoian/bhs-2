import { BUSINESS_IDS } from "@/libs/structuredData";
import PageSchema from "@/components/brand/PageSchema";
import Link from "next/link";
import Image from "next/image";
import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import { getPageFaqs } from "@/libs/pageFaqs";
import Faq from "@/components/brand/Faq";
import { FaqSchema } from "@/components/brand/Schema";
import { ProjectCards, ProjectCTA } from "@/components/brand/ServicePage";
import { getPortfolioProjects } from "@/libs/portfolio-projects";
import EnquiryForm from "@/components/brand/EnquiryForm";
export const metadata = getSEOTags({
  title: "Contact Better Homes | London Builders, Free First Call",
  description:
    "Tell us what isn't working at home. A few lines are enough. We reply personally, usually within one working day, or book a free 20-minute call.",
  canonicalUrlRelative: "/contact",
  openGraph: {
    title: "Contact Better Homes",
    description:
      "Tell us what isn't working at home. We reply personally, usually within one working day.",
    url: `https://${config.domainName}/contact`,
  },
  keywords: [
    "contact renovation company London",
    "book renovation consultation London",
    "home extension consultation London",
  ],
});
export default function Page({ searchParams }) {
  const serviceNames = {
    Extensions: "Extension",
    Extension: "Extension",
    "Loft conversions": "Loft conversion",
    "Whole-home renovations": "Whole-home renovation",
    "Kitchen renovations": "Kitchen renovation",
    "Bathroom renovations": "Bathroom renovation",
    "Basement conversions": "Basement conversion",
  };
  const defaultService = serviceNames[searchParams?.service] || "Not sure yet";
  const faqs = getPageFaqs("contact");
  return (
    <main>
      <section className="bh-wrap bh-section bh-grid-two">
        <div>
          <p className="bh-eyebrow">Send us your brief</p>
          <h1 className="bh-title">
            Tell us what&apos;s wrong with the house.
          </h1>
          <p className="bh-lead">
            You don&apos;t need drawings, a plan or the right words. Tell us which room annoys you and where you live. Someone who builds for a living will read it and reply, usually within one working day.
          </p>
          <div className="bh-actions">
            <a href="https://cal.com/bhstudio/discovery" className="bh-button">
              Book a 20-minute call
            </a>
            <a href="tel:+447922391591" className="bh-text-link">
              07922 391591
            </a>
          </div>
          <div style={{ marginTop: 40 }}>
            <p className="bh-eyebrow">Where we work</p>
            <p>
              Central, North and East London, with some projects south of the river. If we&apos;re not right for your job, we&apos;ll say so.
            </p>
          </div>
          <div style={{ marginTop: 32 }}>
            <p className="bh-eyebrow">Existing clients</p>
            <p>
              For project questions and aftercare,{" "}
              <Link className="bh-text-link" href="/dashboard/tickets">
                open a support request in your portal
              </Link>
              .
            </p>
          </div>
        </div>
        <div id="brief">
          <h2 className="bh-heading">Send us your brief</h2>
          <EnquiryForm defaultService={defaultService} />
        </div>
      </section>
      <Faq items={faqs} />
      <FaqSchema items={faqs} path="/contact" /><PageSchema type="ContactPage" name="Contact Better Homes" description="Send a brief or book a free 20-minute call." path="/contact" mainEntity={{ "@id": BUSINESS_IDS.localBusiness }} />
    </main>
  );
}
