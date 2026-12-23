import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import { getPageFaqs } from "@/libs/pageFaqs";
import ServicePage from "@/components/brand/ServicePage";
export const metadata = getSEOTags({
  title: "Basement Conversion London | Cellars & New Basements | Better Homes",
  description:
    "Cellar conversions and new basements in London. What it costs per m², how it stays dry and what your council will ask, before you spend on drawings.",
  canonicalUrlRelative: "/basement-conversion",
  openGraph: {
    title: "Basement Conversion London | Cellars & New Basements | Better Homes",
    description:
    "Cellar conversions and new basements in London. What it costs per m², how it stays dry and what your council will ask, before you spend on drawings.",
    url: `https://${config.domainName}/basement-conversion`,
    images: [
      {
        url: `https://${config.domainName}/assets/extension-calculator/basement-extension.jpg`,
        width: 1000,
        height: 625,
        alt: "London basement conversion with a landscaped lightwell",
      },
    ],
  },
  keywords: [
    "basement conversions London",
    "basement conversion company London",
    "basement builders London",
    "cellar conversion London",
    "basement excavation London",
    "basement waterproofing London",
    "basement design and build London",
    "basement conversion cost London",
  ],
});
const conversionRoutes = [
  { title: "Convert the cellar you have", body: "Make it dry, warm and legal to live in. The least risky route, if there's enough height." },
  { title: "Lower the floor", body: "For a cellar where you can nearly stand up. It means digging and supporting the walls in short sections." },
  { title: "Dig a new basement", body: "A whole new storey under the house. The biggest job a home can have, and one to start with an engineer, not a builder." },
  { title: "Finish a shell", body: "Someone else has dug it. We waterproof, wire, plaster and fit it out so you can use it." },
];
const includedItems = [
  { title: "An honest look first", body: "Access, neighbours, drains, trees and what's likely to be allowed. If it won't work, you should find out before you pay for drawings." },
  { title: "Working with your design team", body: "Your architect, engineer and waterproofing designer each lead on their part. We tell all of them what can be built and what it costs." },
  { title: "Digging and structure", body: "Done in the engineer's sequence, with the house supported throughout and the soil taken away." },
  { title: "Keeping water out", body: "A system designed for your ground, with drains and pumps somebody can reach to service." },
  { title: "Making it a room", body: "Heat, light, fresh air, plaster, floors and joinery, so that it doesn't feel like a basement." },
  { title: "Inspections and papers", body: "We meet building control at each stage. You get the certificates at the end." },
];
const faqs = [
  { question: "Do I need planning permission for a basement in London?", answer: "Converting a cellar you already have often doesn't need it, if nothing changes outside. Digging a new basement, making one bigger or adding a lightwell usually does. Some councils are strict: Kensington and Chelsea requires full planning permission for every basement." },
  { question: "How much does a basement conversion cost in London?", answer: "Roughly £2,000 to £4,000 or more per square metre to convert an existing cellar, and £4,000 to £7,000 or more to dig a new one, before a high-end finish. Depth, water in the ground and access decide where you land. Fees and VAT are extra." },
  { question: "How long does it take?", answer: "Several months on site for an existing cellar. For a new basement, allow 6 to 12 months or more from first survey to moving in, including design, planning and party wall." },
  { question: "How do you keep a basement dry?", answer: "With a system designed for your ground, not a coat of paint. That usually means a cavity membrane with drainage and a pump, waterproof concrete, or both. The design should follow the British Standard for this, BS 8102, and you should be able to reach the pump to service it." },
  { question: "Is it safe to dig under my house?", answer: "Yes, when it's engineered. A structural engineer designs how each section is supported, and the work follows that order. It's not a place to save money." },
  { question: "Can I convert a cellar without digging?", answer: "Sometimes. It depends on how much height is left once you've added a floor, a ceiling and insulation. Measure what you have now and expect to lose some of it." },
  { question: "Will my neighbours be involved?", answer: "Almost certainly. Digging near or below their foundations needs written notice under the Party Wall Act, and usually an agreement drawn up by a surveyor. Start early, and talk to them before the letter arrives." },
  { question: "Can we stay in the house?", answer: "Sometimes, if there's a separate way in for the work and the services can stay on. It's noisy for months. We'd talk it through honestly before you decide." },
  { question: "Does a basement add value?", answer: "It can, if it's bright, dry and in proportion to the house. On many streets it costs more than it adds. Ask a local agent what homes sell for with and without one before you commit." },
];
export default function Page(){return <ServicePage heading="Basement conversions in London" name="Basement conversions" path="/basement-conversion" title="Find out if it's worth doing before you dig." intro="The expensive mistake with a basement is falling for the drawings before anybody has looked at the ground. So we start there: structure, water, and how the soil gets out. We've waterproofed a basement as part of a renovation in Tufnell Park and built a basement bathroom in Limehouse. For a new basement, we work with your engineer and architect and price it after the survey." image="/assets/extension-calculator/basement-extension.jpg" range="Existing cellars £2,000 to £4,000+ per m²; new basements £4,000 to £7,000+ per m²" timeline="6 to 12 months for a new basement, from design to handover" guarantee="10 years structural; 2 years kitchen and bathroom installation; 1 year decoration" costs={conversionRoutes} scope={includedItems} faqs={faqs} projects={[]}  />;}
