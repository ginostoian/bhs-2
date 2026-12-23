import PageSchema from "@/components/brand/PageSchema";
import {Suspense} from "react";
import Link from "next/link";
import config from "@/config";
import {getSEOTags} from "@/libs/seo";
import {articles,categories} from "./_assets/content";
import BlogArchive from "./_assets/components/BlogArchive";
export const metadata = getSEOTags({
  title: "London Renovation Guides: Costs, Planning & Builders | Better Homes",
  description:
    "What London extensions, lofts, kitchens and bathrooms really cost, what needs permission and how to avoid expensive mistakes. Written by builders.",
  canonicalUrlRelative: "/blog",
  openGraph: {
    title: "London Renovation Guides: Costs, Planning & Builders | Better Homes",
    description:
      "Plain guides to cost, planning and choosing a builder in London.",
    url: `https://${config.domainName}/blog`,
  },
  keywords: [
    "London renovation guide",
    "house extension planning London",
    "kitchen renovation cost London",
    "bathroom renovation advice London",
    "homeowner renovation learning hub",
  ],
});
export const dynamic="force-static";
export const revalidate=86400;
export default function Page(){const archive=[...articles].sort((a,b)=>new Date(b.dateModified||b.publishedAt)-new Date(a.dateModified||a.publishedAt)).map(({slug,title,description,publishedAt,dateModified,image,categories,author})=>({slug,title,description,publishedAt,dateModified,image,categories,author}));return <main className="bh-wrap"><PageSchema type="CollectionPage" name="London renovation guides" description="Guides to cost, planning and building work in London homes." path="/blog" mainEntity={{ "@type": "ItemList", itemListElement: archive.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.title, url: `https://${config.domainName}/blog/${a.slug}` })) }} /><section className="bh-section"><p className="bh-eyebrow">Guides</p><h1 className="bh-title">London renovation guides, written by builders</h1><p className="bh-lead">The things people wish they&apos;d known before they signed. Real prices, the rules that catch people out, and what to ask before you hand over your keys.</p><nav className="bh-actions" aria-label="Blog categories">{categories.map(c=><Link key={c.slug} href={`/blog/category/${c.slug}`} className="bh-button bh-button-outline">{c.titleShort||c.title}</Link>)}</nav></section><Suspense fallback={<p>Loading the blog…</p>}><BlogArchive articles={archive} postsPerPage={6}/></Suspense></main>;}
