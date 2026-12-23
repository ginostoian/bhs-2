import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import { getPageFaqs } from "@/libs/pageFaqs";
import ServicePage from "@/components/brand/ServicePage";
export const metadata = getSEOTags({
  title: "Loft Conversion Specialists London | Dormer, Mansard & Prices",
  description:
    "Loft conversions in London with real prices: an E17 rear dormer with en-suite at £48,900 + VAT. One named contact, 8 to 12 weeks, 10-year guarantee.",
  canonicalUrlRelative: "/loft-conversion",
  openGraph: {
    title: "Loft Conversion Specialists London | Dormer, Mansard & Prices",
    description:
    "Loft conversions in London with real prices: an E17 rear dormer with en-suite at £48,900 + VAT. One named contact, 8 to 12 weeks, 10-year guarantee.",
    url: `https://${config.domainName}/loft-conversion`,
  },
  keywords: [
    "loft conversions London",
    "loft conversion London cost",
    "dormer loft conversion London",
    "hip to gable loft conversion London",
    "mansard loft conversion London",
  ],
});
const conversionTypes = [
  {
    title: "Rooflight / Velux",
    range: "£25,000 to £45,000",
    timeline: "4 to 6 weeks build",
    planning: "Usually permitted development",
    description:
      "The roof stays as it is. Only worth it if you can already stand up comfortably, and we'll measure before we recommend it.",
  },
  {
    title: "Rear dormer",
    range: "£45,000 to £75,000",
    timeline: "8 to 12 weeks build",
    planning: "Often permitted development",
    description:
      "A full-height room across most of the back of the house, usually with space for a shower room. The answer for most London terraces.",
  },
  {
    title: "Hip-to-gable",
    range: "£55,000 to £80,000",
    timeline: "9 to 13 weeks build",
    planning: "Usually permitted development on suitable houses",
    description:
      "The sloping side becomes a straight wall, so the stairs fit and the room isn't a tent. For 1930s semis and end terraces.",
  },
  {
    title: "L-shaped dormer",
    range: "£60,000 to £90,000",
    timeline: "10 to 14 weeks build",
    planning: "Often permitted development, if the volume allows",
    description:
      "Two joined dormers over the main roof and the back addition. Often two rooms from a Victorian terrace.",
  },
  {
    title: "Mansard",
    range: "£70,000 to £100,000+",
    timeline: "12 to 16 weeks build",
    planning: "Usually full planning",
    description:
      "Close to a whole new floor, and often the design councils prefer in conservation areas. It needs planning permission.",
  },
];
const hiddenCostPoints = [
  "These are build prices before VAT. Drawings, the engineer and other fees often add 10% to 15%. With everything in, a typical outer London dormer finishes at about £80,000.",
  "If a neighbour doesn't agree to the party wall notice, allow £1,000 to £1,500 each for a surveyor.",
  "Inner London costs more than outer London, because of parking, access and working hours.",
];
export default function Page(){return <ServicePage heading="Loft conversion specialists in London" name="Loft conversions" path="/loft-conversion" title="Another bedroom, without leaving the street you like." intro="A loft sounds like upheaval. Mostly it isn't: for the first few weeks we use the scaffold, and most families stay at home throughout. A rear dormer with an en-suite in E17 was priced at about £48,900 + VAT, scaffolding included. Most take 8 to 12 weeks." image="/assets/portfolio/extension-daniel-n19/daniel-home-extension-living-and-kitchen.webp" range="Rear dormers from about £49,000 + VAT; mansards, and lofts with a renovation below, £90,000 to £140,000+" timeline="8 to 12 weeks for most dormers. George's hip-to-gable took 9." guarantee="10 years for loft workmanship" costs={conversionTypes} scope={["A new floor and roof structure, to your engineer’s design", "The new staircase, joined to your existing landing", "Dormers, windows and enough insulation for August as well as January", "Heating, electrics, plumbing and the bathroom", "Plaster, joinery, paint, final checks and your completion certificate"]} notes={hiddenCostPoints} faqs={getPageFaqs("loft")} projects={["mannie-e17", "suzie-e10"]}  />;}
