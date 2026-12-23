import { businessFacts } from "@/libs/businessFacts";

// Answers lead with the answer. Prices are before VAT unless they say otherwise.
const faq = (question, answer) => ({ question, answer });

const architect = faq(
  "Do you provide the architect?",
  "You can bring your own, or we'll recommend one. They're appointed by you and design the project; we build it. If you'd like, we'll handle the questions back and forth and only bring you the decisions.",
);
const hidden = (what) =>
  faq(
    "What if you find a problem once you've started?",
    `We stop, send you a photo and explain what it means. You get a price in writing and we wait for your approval before doing the extra work. ${what}`,
  );
const payments = faq(
  "How are payments staged?",
  "The payment schedule is in your contract before work starts, tied to stages of the job. Some made-to-order items may need paying for before they're delivered. You'll always know what each payment is for.",
);

const PAGE_FAQS = {
  home: [],
  bathroom: [
    faq("How much does a bathroom renovation cost in London?", "The work for most of our bathrooms costs £7,500 to £12,000 + VAT, with you choosing the suite and tiles. Keeping the layout costs least. Including products and VAT, a high-spec bathroom or wet room runs from £15,000 to £30,000 or more."),
    faq("How long does a bathroom renovation take?", "Two to three weeks for most bathrooms, and about four for a large room or a wet room. We'll give you the dates before we start, including which days the water will be off."),
    faq("Will I be without a bathroom?", "Yes, the one being renovated is out of use throughout. If it's your only one, tell us before we quote. We'll plan the order of work to keep the days without a toilet as few as possible."),
    faq("How do you stop it leaking?", "By treating tiles as decoration. We waterproof the walls and floor behind them in wet areas, and test any pipework we've altered before it's covered. Silicone finishes a joint. It doesn't keep water out on its own."),
    faq("Can I buy the suite and tiles myself?", "Yes, and most clients do. We check that everything fits and works together, write you a list of sizes and quantities, and tell you when each item needs to arrive."),
    hidden("Rotten floorboards and old leaks are the usual finds, so keep about 10% back."),
    faq("Do I get an electrical certificate?", "Yes, where the work needs one. Bathroom electrics must meet the wiring rules for wet areas, and a qualified electrician issues the certificate at handover."),
    faq("Do you do en-suites, wet rooms and small bathrooms?", "Yes, all three. Small rooms need the most careful measuring, because a door or a radiator in the wrong place costs you the whole layout."),
    payments,
  ],
  kitchen: [
    faq("How much does it cost to fit a kitchen in London?", "Our recent jobs came to £6,500 to £10,000 + VAT to strip out the old kitchen and fit one the client had bought, including plumbing, electrics, tiling and flooring. With walls moved, £13,000 to £32,000 + VAT."),
    faq("How long will I be without a kitchen?", "One to two weeks for a straightforward replacement, or three to five if walls are moving. We'll help you set up a temporary corner with a kettle, a microwave and the fridge."),
    faq("Can you fit a kitchen from Howdens, Wren, Magnet or IKEA?", "Yes. Send us the plan before you place the final order. We'll check it against your real walls, pipes and sockets, which is the cheapest moment to find a mistake."),
    faq("What if parts of the kitchen arrive damaged or late?", "We check the delivery, photograph anything damaged or missing and chase the supplier for you. We'd rather not strip out your old kitchen until we know the new one is ready."),
    faq("Can you take down the wall as well?", "Yes. If it carries weight, a structural engineer designs the steel and building control inspects it. We arrange the inspections and make good the floor and ceiling where the wall was."),
    faq("Who signs off the gas and electrics?", "A Gas Safe registered engineer does the gas work and a qualified electrician does the electrics. You get their certificates at handover. Keep them, because you'll need them when you sell."),
    faq("Can we stay at home?", "Usually, if it's only the kitchen. Expect noise, some dust and a few days with the water or power off at times we'll agree in advance."),
    hidden("In older kitchens it's often damp, uneven floors or wiring that was never right."),
    payments,
  ],
  renovation: [
    faq("How much does a full house renovation cost in London?", "Our recent flats came to about £25,000 to £71,000 + VAT, and whole houses from £60,000 to £200,000 + VAT. As an early guide, allow £800 to £1,400 per square metre for a mid-range renovation with new services."),
    faq("How long does a whole-house renovation take?", "Four to six weeks on site for most flats, and three to eight months for houses. Drawings and permissions come before that if you're changing the structure or extending."),
    faq("Do we need to move out?", "For a flat or a few rooms, not always. If the whole house needs wiring, heating and plaster, moving out usually makes the job quicker and cheaper, and your family happier. We'll tell you which we think it is before you commit."),
    faq("How much will I have to manage?", "You choose finishes from a list and approve any change in cost. One named person does the rest: keys, deliveries, suppliers, trades, inspectors and neighbours. You get a weekly update with photos."),
    hidden("In an older London house, keep 10% to 15% of the budget aside. If it isn't needed, it's still yours."),
    faq("Can we do it in stages?", "Yes, if the order is right. Structure, wiring, pipes and heating come first, then kitchens, bathrooms and decoration. Doing it the other way round means opening up rooms you've already paid to finish."),
    faq("Who deals with building control?", "We do. We book the inspections, meet the inspector and give you the completion and trade certificates at the end."),
    architect,
    payments,
  ],
  loft: [
    faq("How much does a loft conversion cost in London?", "To build, before VAT: £25,000 to £45,000 for a rooflight loft, £45,000 to £75,000 for a rear dormer and from £70,000 for a mansard. With drawings, engineer, party wall and VAT, a typical outer London dormer finishes at about £80,000."),
    faq("Do I need planning permission for a loft conversion?", "Usually not for a house outside a conservation area, if you add no more than 40 m³ on a terrace or 50 m³ on a semi or detached house. Flats, listed buildings, mansards and roof extensions in conservation areas need permission."),
    faq("How long does a loft conversion take?", "Eight to twelve weeks on site for most dormers. George's hip-to-gable with us took nine. Allow two to three months before that for drawings, permissions and party wall notices."),
    faq("Is my loft high enough to convert?", "Measure from the top of a ceiling joist to the underside of the ridge. At 2.2 m or more, it usually works. If it's less, the ceilings below can sometimes be lowered, at extra cost."),
    faq("Can we live at home while you build it?", "Most families do. For the first few weeks we use the scaffold, not your front door. The worst days are when the new staircase goes in, and you'll know the dates."),
    faq("Can I have a bathroom up there?", "Yes, in most dormers. It works best close to the existing soil pipe. An en-suite adds about £12,500 including VAT to a typical loft."),
    faq("Will my neighbours need a party wall notice?", "If steel beams go into a shared wall, yes, at least two months before that work. If they agree in writing, there's nothing more to pay. If not, allow £1,000 to £1,500 for each neighbour's surveyor."),
    faq("Will I need fire doors?", "Often. A third storey usually needs a protected route down to the front door, with fire doors onto the stairs and linked smoke alarms. If your ground floor is open plan, mention it at the first visit."),
    faq("What happens to the water tank?", "It's moved, or removed altogether if you change to a boiler or cylinder that doesn't need one. We'd check this at the first survey, because it affects the rest of the house."),
    architect,
  ],
  about: [
    faq("Who will I actually deal with?", "One named person, from first visit to handover. They know what you agreed, update you every week and answer for the whole job, including the parts other people do."),
    faq("How long have you been doing this?", "More than 12 years, on hundreds of London homes. We're based in Chingford and work mostly across North, East and Central London."),
    faq("Are you insured?", `${businessFacts.insurance} ${businessFacts.workmanship}`),
    architect,
  ],
  contact: [
    faq("What should I tell you?", "The room, the problem and your postcode is enough. If you have drawings, photos or a budget in mind, add those. If you haven't, don't let it stop you."),
    faq("How quickly will you reply?", "Usually within one working day, from a person and not an automated email."),
    faq("Does it cost anything to talk?", "No. The first call and conversation are free, and you're under no obligation afterwards."),
    faq("I'm an existing client. How do I report a problem?", "Raise it in your client portal, with a photo if you can. You'll be able to see what's happening with it."),
  ],
  portfolio: [
    faq("Are these your own projects?", "Yes. Every photo is of a home we worked on, not a computer image or a supplier's picture. Clients appear by first name and area to protect their privacy."),
    faq("Can I see what jobs cost?", "Yes. Our service pages and price list show recent jobs with the area, the work and the price before VAT."),
    faq("Have you done a home like mine?", "Tell us the type of house and the area, and we'll point you to the closest one we've done, along with what it cost."),
  ],
  tools: [
    faq("How accurate are the calculators?", "Close enough to decide whether to go ahead, not to sign anything. They use London prices from our own work. Your quote will depend on the house, the access and your choices."),
    faq("Do the figures include VAT and fees?", "Each result says exactly what's in it. Our main calculators show the build, professional fees and VAT as separate lines, because those are what people get caught out by."),
    faq("Do I have to leave my details?", "No. You see the result on the page. Give us your email only if you'd like a copy sent to you."),
    faq("What should I do with the result?", "Use it to check quotes. If one comes in far below, look for what's missing before you celebrate. If you'd like, send us the result and we'll tell you how your home might differ."),
  ],
  bathroomCalculator: [
    faq("What changes the price of a bathroom most?", "Moving the toilet, shower or bath. After that, the area of tiling and the quality of the fittings you choose."),
    faq("Can I rely on the figure?", "Use it to set a budget. A final price needs someone to look at the pipes, the floor and the walls."),
    faq("Can I compare two versions?", "Yes. Run it once with the layout you have and once with the one you want. The difference is what the new layout is costing you."),
  ],
  faq: [
    faq("Who are Better Homes?", "London builders based in Chingford. We extend, convert and renovate homes, and have done for more than 12 years. One named person looks after each project from first visit to handover."),
    faq("How much will I have to be involved?", "As little as you'd like. You make the choices that matter and approve any change in cost. We hold the keys, meet deliveries and inspectors, deal with suppliers and update you every week with photos."),
    faq("Can the price go up after I've agreed it?", "Only with your approval. Any change is priced in writing first, and we don't do the work until you say yes. Older houses can hide problems, so keep 10% to 15% aside."),
    faq("How much does a house extension cost in London?", "Our latest rear extension, in Walthamstow, was £88,900 + VAT with a new WC and storage room. A small side return costs less and a double-storey extension costs more. The calculator gives you a figure in about a minute."),
    faq("How long does a project take?", "On site: bathrooms 2 to 3 weeks, kitchens 1 to 5, most flats 4 to 6, loft dormers 8 to 12, extensions 12 to 24. Allow extra time beforehand for drawings, planning and party wall notices."),
    faq("Do I need planning permission?", "Often not for a loft or a modest rear extension on a house outside a conservation area. You'll usually need it for flats, listed buildings, wraparounds and mansards. Your architect confirms it for your address."),
    architect,
    faq("Can we live at home during the work?", "For lofts, kitchens and single bathrooms, usually. For a whole-house rewire and new heating, it's normally better to move out. We'll be honest about which it is."),
    faq("What if something goes wrong afterwards?", businessFacts.workmanship),
    faq("Which parts of London do you cover?", "Mostly North, East and Central London, from Chingford, Walthamstow and Woodford to Hackney, Islington, Hampstead, Kensington and Chelsea."),
  ],
};

export const getPageFaqs = (pageKey) => {
  const faqs = PAGE_FAQS[pageKey];
  if (!faqs) throw new Error(`No FAQs for "${pageKey}"`);
  return faqs;
};
