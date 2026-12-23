import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import { getPageFaqs } from "@/libs/pageFaqs";
import ServicePage from "@/components/brand/ServicePage";
export const metadata = getSEOTags({
  title: "Full House Renovation London | One Team, Real Prices | Better Homes",
  description:
    "Whole house and flat renovation in London. Recent flats £25,000 to £71,000 + VAT. One named person runs it, no unapproved extras, weekly updates with photos.",
  canonicalUrlRelative: "/general-renovation",
  openGraph: {
    title: "Full House Renovation London | One Team, Real Prices | Better Homes",
    description:
    "Whole house and flat renovation in London. Recent flats £25,000 to £71,000 + VAT. One named person runs it, no unapproved extras, weekly updates with photos.",
    url: `https://${config.domainName}/general-renovation`,
  },
  keywords: [
    "home renovation London",
    "house refurbishment London",
    "full home renovation London",
    "full house refurbishment London",
  ],
});
const inclusionItems = [
  { title: "Walls and layout", body: "Walls out, doorways moved, steel in where it's needed. If you're also extending or converting the loft, it's planned as one job." },
  { title: "Wiring, pipes and heating", body: "The part nobody sees and everybody notices when it fails. It's done first, while the walls are open." },
  { title: "Kitchen and bathrooms", body: "Ordered early, checked on arrival and fitted by the same team, so nobody is waiting for somebody else's plumber." },
  { title: "Plaster, floors and joinery", body: "Straight walls, quiet floors, doors that close." },
  { title: "Decoration", body: "Two proper coats and clean edges, once the dust has settled." },
  { title: "Everything in between", body: "Skips, deliveries, inspections, the shopping list, the neighbours and the certificates at the end." },
];
const costRows = [
  {
    home: "2-bed flat or small house",
    size: "60 m²",
    basic: "£30,000 to £48,000",
    mid: "£48,000 to £84,000",
    high: "£84,000 to £150,000+",
  },
  {
    home: "Typical London terrace",
    size: "90 m²",
    basic: "£45,000 to £72,000",
    mid: "£72,000 to £126,000",
    high: "£126,000 to £225,000+",
  },
  {
    home: "3-bed family home",
    size: "110 m²",
    basic: "£55,000 to £88,000",
    mid: "£88,000 to £154,000",
    high: "£154,000 to £275,000+",
  },
  {
    home: "4-bed larger house",
    size: "140 m²",
    basic: "£70,000 to £112,000",
    mid: "£112,000 to £196,000",
    high: "£196,000 to £350,000+",
  },
];
export default function Page(){return <ServicePage heading="Full house renovations in London" name="Whole-home renovations" path="/general-renovation" title="Come home to it finished, not to a list of people to ring." intro="A whole-house renovation has hundreds of moving parts. You need to know about perhaps twenty. One named person looks after the rest. Recent flats in Limehouse, Bankside and St John's Wood came to £37,000 to £71,000 + VAT, each with two bathrooms and a kitchen. Whole houses in Tottenham and Tufnell Park ran to about £100,000." image="/assets/portfolio/extension-daniel-n19/daniel-home-extension-living-and-kitchen.webp" range="Flats about £25,000 to £71,000 + VAT; houses £60,000 to £200,000+" timeline="4 to 6 weeks for most flats; 3 to 8 months for houses" guarantee="10 years structural; 2 years kitchen and bathroom installation; 1 year decoration" costs={[]} scope={inclusionItems} faqs={getPageFaqs("renovation")} projects={["daniel-n19", "james-n8", "ava-e7"]} costRows={costRows} />;}
