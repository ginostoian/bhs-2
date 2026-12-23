import Link from "next/link";
import { getSEOTags } from "@/libs/seo";
export const metadata = getSEOTags({
  title: "Enquiry Submitted | Better Homes",
  description: "Your enquiry has been submitted successfully.",
  canonicalUrlRelative: "/contact-form-submitted",
  extraTags: {
    robots: {
      index: false,
      follow: true,
    },
  },
});

export default function Page(){return <main className="bh-wrap bh-section"><p className="bh-eyebrow">Your enquiry</p><h1 className="bh-title">Got it. Your part is done for now.</h1><p className="bh-lead">One of us will read this and reply personally, usually within one working day. You don&apos;t need to book a call as well.</p><div className="bh-grid-two" style={{marginTop:56,paddingTop:32,borderTop:"1px solid #D8D2C6"}}><div><h2 className="bh-heading">If you have five minutes</h2><p>Find any drawings, take a photo or two of the room, and think about what you&apos;d be comfortable spending. If you haven&apos;t got any of that, we&apos;ll manage without.</p></div><div><h2 className="bh-heading">While you wait</h2><p>Have a look at homes we&apos;ve finished. If one looks like yours, mention it when we speak.</p><div className="bh-actions"><Link href="/portfolio" className="bh-button">View our work</Link><Link href="/" className="bh-text-link">Back to home</Link></div></div></div></main>;}
