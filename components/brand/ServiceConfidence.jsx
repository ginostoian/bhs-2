import { businessFacts } from "@/libs/businessFacts";
import Image from "next/image";
import Link from "next/link";
import styles from "./ServiceConfidence.module.css";

// Answers the question busy clients ask first: what will this need from me?
// `stages` are [stage, what the client does, what we do].
const content = {
  "/house-extension": {
    intro:
      "Less than most people fear. You make the decisions only you can make, and we do the running around between them. You don't need to be at home for any of it.",
    stages: [
      ["Before we start", "Show us the house, tell us what isn't working and agree the price.", "Talk to your architect about what each idea costs to build, order the work and tell the neighbours what's coming."],
      ["While we build", "Read a weekly update. Choose finishes from a list, by the date next to them.", "Hold the keys, take in steel, bricks and glazing, meet the building inspector and keep the rest of the house liveable."],
      ["At the end", "Walk round with us and point at anything that bothers you.", "Put it right, then hand over the certificates and the guarantee in one place."],
    ],
    project: { slug: "james-n8", location: "N8, North London", title: "A kitchen that opens to the garden", image: "/assets/portfolio/extension-james-n8/extension-james-1.webp", alt: "Completed kitchen extension and renovation in N8", need: "A larger, lighter kitchen and living space that opened to the garden.", work: "The extension and its steelwork, a new kitchen, upgrades to the rooms around it and the final decoration." },
  },
  "/general-renovation": {
    intro:
      "A whole-home renovation can become a second job. It doesn't have to be yours. There are plenty of choices, so we put them in order and only bring you the ones that matter that week.",
    stages: [
      ["Before we start", "Walk through each room with us. Say what stays, what goes and what you can spend.", "Turn that into a room-by-room price and a schedule, so you can see where the money goes and cut what isn't worth it."],
      ["While we build", "Choose from the shopping list. Approve anything that changes.", "Keep the list, chase suppliers, take deliveries, meet inspectors and line up electricians, plumbers and plasterers in the right order."],
      ["At the end", "Come and see it. Take your time.", "Fix what you spot, clean up and hand over the certificates your solicitor will want one day."],
    ],
    project: { slug: "daniel-n19", location: "N19, North London", title: "One project, from the extension to the bedrooms", image: "/assets/portfolio/extension-daniel-n19/daniel-home-extension-living-and-kitchen.webp", alt: "Completed rear extension and kitchen-living space within Daniel’s whole-home renovation in N19", need: "More living space, and rooms that connect.", work: "A rear extension with internal renovation, bathrooms, bedrooms, kitchen joinery and built-in storage." },
  },
  "/loft-conversion": {
    intro:
      "Of all the big jobs, a loft asks the least of you. For the first few weeks we come and go by the scaffold, so there may be days you only hear us.",
    stages: [
      ["Before we start", "Agree the layout and where the stairs go. It's the one decision worth sleeping on.", "Work from your architect's and engineer's drawings, price every item and plan the scaffold and party wall dates."],
      ["While we build", "Choose the bathroom, the sockets and the paint. Plan to be out when the stairs go in.", "Keep the roof weathertight, take deliveries up the outside where we can and meet the inspector at each stage."],
      ["At the end", "Decide who gets the room.", "Finish the snags and give you the completion certificate, which proves it's a legal bedroom."],
    ],
  },
  "/kitchen-renovation": {
    intro:
      "Kitchens go wrong between companies: the maker, the fitter, the worktop people and the electrician all waiting for each other. We stand in the middle so that you don't.",
    stages: [
      ["Before we start", "Choose the kitchen, or tell us your budget and we'll help you choose.", "Check the plan against your real walls, pipes and sockets before the order goes in."],
      ["While we fit", "Live with a kettle and a microwave for a bit. We'll help set up a corner.", "Count the delivery, chase what's missing or damaged, book the worktop template and connect everything."],
      ["At the end", "Cook something.", "Adjust the doors, seal the joints and leave you with the gas and electrical certificates."],
    ],
  },
  "/bathroom-renovation": {
    intro:
      "Two or three weeks, one room and, if it's your only bathroom, some planning. We'll tell you exactly which days you'll be without water before we start.",
    stages: [
      ["Before we start", "Pick a suite and tiles, or give us a style and a budget.", "Check that it fits, that the pressure suits the shower and that every hidden part is on the order."],
      ["While we work", "Shower somewhere else for a while.", "Take deliveries, waterproof before we tile and test the pipes before anything gets covered up."],
      ["At the end", "Turn everything on.", "Fix what you notice and give you a number to ring if anything drips."],
    ],
  },
  "/basement-conversion": {
    intro:
      "More decisions at the start than any other project, and fewer later on. Most of the risk is in the ground, so that's where we'd like your attention early.",
    stages: [
      ["Before we start", "Allow time for surveys and drawings. Don't rush this part.", "Work with your engineer, architect and waterproofing designer on what it will take, and price it once the survey is in."],
      ["While we build", "Read the weekly update. Expect noise, and lorries, for a while.", "Plan how the soil leaves, keep the neighbours informed and meet building control at every stage."],
      ["At the end", "Test it with a night downstairs.", "Hand over the certificates, the pump and drainage details and who to call about servicing."],
    ],
  },
};

export default function ServiceConfidence({ servicePath }) {
  const detail = content[servicePath];
  if (!detail) return null;
  return (
    <>
      <section className={`bh-wrap bh-section ${styles.responsibility}`} id="your-time" aria-labelledby="your-time-title">
        <div className={styles.heading}>
          <p className="bh-eyebrow">Your part, and ours</p>
          <h2 id="your-time-title" className="bh-heading">How much of your time will this take?</h2>
          <p>{detail.intro}</p>
        </div>
        <div className={styles.tasks}>
          {detail.stages.map(([stage, you, us]) => (
            <article key={stage}>
              <h3>{stage}</h3>
              <p><strong>You:</strong> {you}</p>
              <p style={{ marginTop: 14 }}><strong>Us:</strong> {us}</p>
            </article>
          ))}
        </div>
        <p className={styles.boundary}>One named person runs your job from the first visit to handover. If anything changes the cost, you get a price in writing first, and we don&apos;t start until you approve it. Architects, engineers and surveyors are appointed separately, by you, and their fees are shown before you commit.</p>
      </section>
      {detail.project && <section className={`bh-wrap bh-section ${styles.project}`} aria-label="A finished project">
        <Link href={`/portfolio/${detail.project.slug}`} className={styles.photo}>
          <Image src={detail.project.image} alt={detail.project.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
        </Link>
        <div>
          <p className="bh-eyebrow">Finished · {detail.project.location}</p>
          <h2 className="bh-heading">{detail.project.title}</h2>
          <dl className={styles.brief}>
            <div><dt>What was needed</dt><dd>{detail.project.need}</dd></div>
            <div><dt>What we built</dt><dd>{detail.project.work}</dd></div>
          </dl>
          <Link className="bh-text-link" href={`/portfolio/${detail.project.slug}`}>See the finished home →</Link>
        </div>
      </section>}
    </>
  );
}

export function ServiceAftercare() {
  return <div className={styles.aftercare}>
    <h3>If something isn&apos;t right in a year, who picks up?</h3>
    <p>We do. Before we leave, we walk round together, write down anything that needs attention and finish it. After that, you raise a problem in your client portal with a photo, and you can see what&apos;s happening with it. No hunting for an old invoice, no explaining the job to a stranger.</p>
    <p>{businessFacts.workmanship}</p>
    <Link href="/our-guarantee" className="bh-text-link">What&apos;s covered, and for how long →</Link>
  </div>;
}
