import PageSchema from "@/components/brand/PageSchema";
import { businessFacts } from "@/libs/businessFacts";
import Link from "next/link";
import { getSEOTags } from "@/libs/seo";
import Faq from "@/components/brand/Faq";
import { FaqSchema } from "@/components/brand/Schema";
import styles from "./page.module.css";

export const metadata = getSEOTags({
  title: "Our Building Work Guarantee: Up to 10 Years | Better Homes",
  description: "10 years on extensions, lofts and structure, 2 on kitchens and bathrooms, 1 on decorating. What's covered, what isn't and how to get something put right.",
  canonicalUrlRelative: "/our-guarantee",
});

const steps = [
  ["Tell us what you've seen", "Open a ticket in your client portal. Say where it is and when it started, and add a photo if you can."],
  ["We tell you what happens next", "We look at it, say whether it's covered and arrange a visit if we need one."],
  ["You can see where it's up to", "The ticket shows its status and every update until it's closed. No chasing."],
];
const faqs = [
  { question: "How do I report a problem?", answer: "Sign in to your client portal and open a ticket, with a photo if you can. If you can't get in, call us and we'll sort it out." },
  { question: "Can I see what's happening with it?", answer: "Yes. Your ticket shows its status and every update, and you can add photos or notes at any time." },
  { question: "What does the workmanship guarantee cover?", answer: businessFacts.workmanship },
  { question: "What if an appliance or fitting breaks?", answer: "Broken items come under the manufacturer’s own guarantee, not ours, so keep the paperwork from handover. If you can't tell whether it's the product or the way it was fitted, ask us. Working that out is our job." },
  { question: "What if it's urgent?", answer: "Call us as well as opening a ticket. The portal isn't an emergency service. If you can smell gas or anyone is in danger, ring the emergency services first." },
];

export default function Page() {
  return (
    <main>
      <section className="bh-wrap bh-section">
        <p className="bh-eyebrow">Aftercare</p>
        <h1 className="bh-title">If something isn&apos;t right, here&apos;s who puts it right.</h1>
        <p className="bh-lead">We do. For ten years on extensions, loft conversions and structural work, two on kitchens and bathrooms, and one on decorating.</p>
        <p className={styles.intro}>The fear with any builder is that the phone stops being answered once the last invoice is paid. So the process is written down, you can see it working, and it doesn&apos;t depend on catching somebody in a good mood.</p>
        <div className="bh-actions">
          <Link href="/dashboard/tickets" className="bh-button">Report a problem</Link>
          <Link href="/contact" className="bh-text-link">Contact the team</Link>
        </div>
      </section>

      <section className={`bh-wrap bh-section ${styles.process}`} aria-labelledby="aftercare-process">
        <div>
          <p className="bh-eyebrow">A clear process</p>
          <h2 id="aftercare-process" className="bh-heading">Send a photo.<br />See what&apos;s happening.</h2>
          <p className={styles.intro}>Everything about the problem stays in one place: your photos, our replies and what&apos;s been arranged. You won&apos;t have to explain it again to somebody new.</p>
          <p className={styles.intro}>You don&apos;t need to know what&apos;s causing it. &ldquo;There&apos;s a brown mark on the ceiling&rdquo; is a perfectly good report.</p>
          <Link href="/dashboard/tickets" className="bh-text-link">Open your client portal →</Link>
        </div>
        <ol className={styles.steps}>
          {steps.map(([title, text], index) => (
            <li key={title}>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className={`bh-wrap bh-section ${styles.cover}`} aria-labelledby="workmanship-cover">
        <p className="bh-eyebrow">Your workmanship cover</p>
        <h2 id="workmanship-cover" className="bh-heading">What&apos;s covered, and for how long</h2>
        <p className={styles.intro}>This covers the way we did the work. Products such as taps, boilers and appliances have their own guarantees from whoever made them.</p>
        <dl className="bh-facts" style={{ marginTop: 40 }}>
          <div><dt>Structural work, extensions and loft conversions</dt><dd>{businessFacts.guaranteePeriods.structural}</dd></div>
          <div><dt>Kitchen and bathroom installations</dt><dd>{businessFacts.guaranteePeriods.kitchen}</dd></div>
          <div><dt>Decoration</dt><dd>{businessFacts.guaranteePeriods.decoration}</dd></div>
        </dl>
        <p className={styles.exclusion}>Broken items aren’t covered by our workmanship guarantee and come under the manufacturers’ own. If you’re not sure which applies, ask and we’ll tell you.</p>
      </section>
      <Faq items={faqs} />
      <FaqSchema items={faqs} path="/our-guarantee" /><PageSchema type="WebPage" name="Workmanship guarantee" description="What the Better Homes workmanship guarantee covers, for how long, and how to report a problem." path="/our-guarantee" />
    </main>
  );
}
