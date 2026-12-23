import PageSchema from "@/components/brand/PageSchema";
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
  title: "Renovation & Extension FAQs: Cost, Time, Permission | Better Homes",
  description:
    "What London extensions, lofts, kitchens and renovations cost, how long they take, what needs permission and what happens if something goes wrong.",
  canonicalUrlRelative: "/faq",
  openGraph: {
    title: "Renovation & Extension FAQs: Cost, Time, Permission | Better Homes",
    description:
      "Frequently asked questions for London homeowners planning renovation, extension, kitchen, bathroom and loft projects.",
    url: `https://${config.domainName}/faq`,
  },
  keywords: [
    "renovation FAQ London",
    "house extension questions London",
    "kitchen renovation FAQ",
    "bathroom renovation FAQ",
  ],
});
export default function Page(){const groups=[["Before we begin","faq"],["Loft conversions","loft"],["Whole-home renovations","renovation"],["Kitchens","kitchen"],["Bathrooms","bathroom"]];const seen=new Set();const all=groups.flatMap(([,key])=>getPageFaqs(key)).filter(x=>{if(seen.has(x.question))return false;seen.add(x.question);return true;});return <main><section className="bh-wrap bh-section"><p className="bh-eyebrow">Questions, answered</p><h1 className="bh-title">What people ask before they hire a builder</h1><p className="bh-lead">Cost, time, mess, permission and what happens if it goes wrong. Short answers with real numbers. If yours isn&apos;t here, ask us.</p></section><Faq items={all} title="The questions, and straight answers"/><FaqSchema items={all} path="/faq"/><PageSchema type="WebPage" name="Questions people ask before hiring a builder" description="Answers on cost, time, permission and guarantees for London building projects." path="/faq" /><ProjectCTA/><RelatedGuides context="faq" /></main>;}