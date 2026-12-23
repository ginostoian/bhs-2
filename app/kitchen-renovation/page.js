import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import { getPageFaqs } from "@/libs/pageFaqs";
import ServicePage from "@/components/brand/ServicePage";
export const metadata = getSEOTags({
  title: "Kitchen Renovation & Fitting London | Real Prices | Better Homes",
  description:
    "Kitchen fitting and renovation in London, £6,500 to £10,000 + VAT for recent jobs. We check the plan, chase the missing parts and connect it all. 2-year guarantee.",
  canonicalUrlRelative: "/kitchen-renovation",
  openGraph: {
    title: "Kitchen Renovation & Fitting London | Real Prices | Better Homes",
    description:
    "Kitchen fitting and renovation in London, £6,500 to £10,000 + VAT for recent jobs. We check the plan, chase the missing parts and connect it all. 2-year guarantee.",
    url: `https://${config.domainName}/kitchen-renovation`,
  },
  keywords: [
    "kitchen renovation London",
    "kitchen fitting London",
    "kitchen refurbishment London",
    "kitchen design and build London",
  ],
});
const inclusionItems = [
  { title: "Checking before you order", body: "We compare the kitchen plan with your real walls, pipes and sockets. It's the cheapest time to find a mistake." },
  { title: "Strip-out", body: "The old kitchen out and away, and the room left ready." },
  { title: "Plumbing, gas and electrics", body: "Moved to where the new kitchen needs them, tested and certified." },
  { title: "Units, worktops and appliances", body: "Fitted level in a room that probably isn't. We book the worktop template and connect the appliances." },
  { title: "Tiles, floor and paint", body: "So that you get a finished room and not a fitted kitchen in a building site." },
  { title: "Missing and damaged parts", body: "We count the delivery, chase the supplier and come back to fit what arrives late." },
];
const costTiers = [
  {
    title: "Fitting the kitchen you have chosen",
    price: "£6,500 to £10,000 + VAT",
    timeline: "1 to 2 weeks",
    description:
      "You buy the units, worktops and appliances, and we help with the order. We strip out, re-plumb, rewire, fit, tile and lay the floor. Recent jobs: Woodford Green £6,500, Clapton £8,300, Bankside £9,800.",
  },
  {
    title: "A bigger kitchen: walls moved, rooms joined",
    price: "£13,000 to £32,000 + VAT",
    timeline: "3 to 5 weeks",
    description:
      "Steel beams, doorways blocked or opened, sometimes a bathroom moved to make room. In Stratford we enlarged the kitchen and moved the bathroom for £31,750 + VAT.",
  },
  {
    title: "Full supply and fit, mid-range to bespoke",
    price: "£20,000 to £60,000+ including units and VAT",
    timeline: "4 to 8 weeks, plus maker's lead time",
    description:
      "We source and fit the whole kitchen with you. Bespoke kitchens take 8 to 12 weeks to make before we start.",
  },
];
export default function Page(){return <ServicePage heading="Kitchen renovation and fitting in London" name="Kitchen renovations" path="/kitchen-renovation" title="A kitchen that's one job, not six." intro="Bought your kitchen from Howdens, Wren, Magnet or IKEA? Fitting is where most of the trouble starts, because five trades have to arrive in the right order. We bring all of them. On recent London jobs that came to £6,500 to £9,800 + VAT, with plumbing, electrics, tiling and flooring. If a wall has to go, we do that too." image="/assets/portfolio/kitchen-lawrence-e3/kitchen-renovation-e3-1.webp" range="Fitting your kitchen: about £6,500 to £10,000 + VAT. With structural work: £13,000 to £32,000 + VAT" timeline="1 to 2 weeks to fit; 3 to 5 weeks with building work" guarantee="2 years for kitchen installation" costs={costTiers} scope={inclusionItems} faqs={getPageFaqs("kitchen")} projects={["lawrence-e3", "alice-e4", "daniel-n19"]}  />;}
