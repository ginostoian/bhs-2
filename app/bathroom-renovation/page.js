import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import { getPageFaqs } from "@/libs/pageFaqs";
import ServicePage from "@/components/brand/ServicePage";
export const metadata = getSEOTags({
  title: "Bathroom Renovation & Fitters London | From £7,500 | Better Homes",
  description:
    "Bathroom renovation in London in 2 to 3 weeks, properly waterproofed behind the tiles. Recent jobs from £7,500 + VAT. Clear dates, 2-year guarantee.",
  canonicalUrlRelative: "/bathroom-renovation",
  openGraph: {
    title: "Bathroom Renovation & Fitters London | From £7,500 | Better Homes",
    description:
    "Bathroom renovation in London in 2 to 3 weeks, properly waterproofed behind the tiles. Recent jobs from £7,500 + VAT. Clear dates, 2-year guarantee.",
    url: `https://${config.domainName}/bathroom-renovation`,
  },
  keywords: [
    "bathroom renovation London",
    "bathroom fitting London",
    "bathroom design and install London",
    "bathroom refurbishment London",
  ],
});
const inclusionItems = [
  { title: "Strip-out", body: "Everything out, back to walls and floor we can trust." },
  { title: "What's behind the tiles", body: "New pipes where they're needed, tested before they're covered. Waterproofing in every wet area. This is what stops the leak in year three." },
  { title: "Electrics and extraction", body: "Safe lighting, a towel rail if you'd like one, and a fan that actually clears the mirror." },
  { title: "Tiling", body: "Set out before we start, so you don't get a sliver of tile by the door." },
  { title: "Fitting", body: "Bath, shower, basin, toilet and all the small parts nobody told you to buy." },
  { title: "Finishing", body: "Paint, seals and a check of every tap and drain with you there." },
];
const costTiers = [
  {
    title: "Same layout, your suite and tiles",
    price: "£7,500 to £9,000 + VAT",
    timeline: "About 2 weeks",
    description:
      "Strip-out, new pipework, waterproofing, full-height tiling round the bath or shower, fitting and decoration. Finsbury Park: £7,700 + VAT in 2 weeks.",
  },
  {
    title: "New layout, or two bathrooms at once",
    price: "£8,000 to £21,000 + VAT",
    timeline: "3 to 4 weeks",
    description:
      "Moving the toilet, shower or bath means new waste runs and more plumbing. A new layout in Walthamstow came to about £8,000; two bathrooms in Limehouse £21,100 in 3 weeks.",
  },
  {
    title: "Premium bathroom or wet room, products included",
    price: "£15,000 to £30,000+ including VAT",
    timeline: "3 to 5 weeks",
    description:
      "We source the suite, brassware and tiles with you. Wet rooms need a fully tanked floor, so allow more time.",
  },
];
export default function Page(){return <ServicePage heading="Bathroom renovation and fitting in London" name="Bathroom renovations" path="/bathroom-renovation" title="Two to three weeks, then you stop thinking about it." intro="A bad bathroom looks fine for a year. Then the ceiling below goes brown. We put the effort where you can't see it: pipes tested before they're covered, waterproofing behind every wet wall. In Finsbury Park, keeping the layout with the client's own suite and tiles, the work came to £7,700 + VAT. A new layout in Walthamstow was about £8,000." image="/assets/portfolio/bathroom-melina-e7/melina-bathroom-e7-1.webp" range="About £7,500 to £12,000 + VAT for the work; you choose the suite and tiles" timeline="2 to 3 weeks; 4 for larger rooms" guarantee="2 years for bathroom installation" costs={costTiers} scope={inclusionItems} faqs={getPageFaqs("bathroom")} projects={["melina-e7", "daniel-n19"]}  />;}
