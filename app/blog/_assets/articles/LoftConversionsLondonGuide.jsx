/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";
import Link from "next/link";
import ArticleCta from "../components/ArticleCta";
import { loftGuideFaqs } from "./loftGuideFaqs";

const styles = {
  h2: "mb-4 mt-10 text-2xl font-bold tracking-tight text-black lg:text-4xl",
  h3: "mb-2 mt-7 text-xl font-bold tracking-tight text-black lg:text-2xl",
  p: "mb-6 leading-relaxed text-base-content/90",
  ul: "mb-6 list-disc space-y-2 pl-6 leading-relaxed text-base-content/90",
  answerCapsule:
    "mb-8 rounded-2xl border border-[#4D5B4B]/20 bg-[#F4F1EA] p-6 shadow-sm md:p-7",
  tocGrid: "mb-10 grid gap-5 md:grid-cols-2",
  tocColumn: "overflow-hidden rounded-xl border border-base-content/10 bg-white",
  tocLink:
    "block border-b border-base-content/10 px-4 py-3 text-sm leading-relaxed text-base-content/90 transition hover:bg-[#F4F1EA] hover:text-[#4D5B4B] last:border-b-0 md:text-base",
  figure:
    "my-8 overflow-hidden rounded-2xl border border-base-content/10 bg-white p-4 shadow-sm md:p-6",
  image: "h-auto w-full rounded-xl",
  figcaption: "mt-3 text-sm leading-relaxed text-base-content/70",
  tableWrap: "my-8 overflow-x-auto",
};

const IMG = "/assets/blog/loft-conversion-cost-london";

const toc = [
  ["is-it-possible", "Can your loft be converted?"],
  ["types", "The five types, and what each costs"],
  ["loft-or-extension", "Loft conversion or house extension?"],
  ["planning", "Do you need planning permission?"],
  ["check-your-address", "How to check your own address"],
  ["building-regulations", "Building regulations and fire safety"],
  ["party-wall", "Party wall: what your neighbours need"],
  ["timeline", "How long it takes, week by week"],
  ["living-there", "Living at home while it's built"],
  ["value", "What a loft adds to the value"],
  ["choosing", "How to choose a loft company"],
  ["faqs", "Questions people ask"],
];

const types = [
  ["Velux (rooflight)", "22 m²", "£50,000", "6–8", "Usually not"],
  ["Rear dormer", "25 m²", "£80,000", "8–10", "Usually not"],
  ["Hip-to-gable", "30 m²", "£88,000", "9–11", "Usually not"],
  ["L-shaped dormer", "32 m²", "£95,000", "10–12", "Often not, but the volume is tight"],
  ["Mansard", "32 m²", "£116,000", "12–16", "Yes"],
];

const comparison = [
  ["Typical project", "Rear dormer, 25 m²", "Rear extension, 13.5 m²", "Side return, 10 m²"],
  ["Typical all-in cost", "£80,000", "£72,500", "£64,500"],
  ["Cost per m² gained", "About £3,200", "About £5,370", "About £6,450"],
  ["What you get", "A bedroom, often with a shower room", "A bigger kitchen and living space", "A wider, brighter kitchen"],
  ["Garden lost", "None", "About 3 m of depth", "The side passage"],
  ["Life during the build", "Most work is above you", "No kitchen for part of it", "No kitchen for part of it"],
];

const timeline = [
  ["Survey, drawings and engineer", "4 to 8 weeks", "Agree the layout and where the stairs go"],
  ["Certificate or planning decision", "About 8 weeks, longer in conservation areas", "Nothing, once you've approved the drawings"],
  ["Party wall notices", "2 months' notice, at the same time as the above", "A friendly word with the neighbours first"],
  ["Scaffold, steels, floor and roof", "3 to 4 weeks", "Very little"],
  ["Stairs, windows, wiring, plumbing, insulation", "2 to 3 weeks", "Confirm sockets, lights and the bathroom"],
  ["Plaster, joinery, bathroom, decoration", "2 to 4 weeks", "Choose paint and flooring"],
  ["Final inspection, snags, certificates", "1 week", "Walk round with us"],
];

export default function LoftConversionsLondonGuide() {
  const half = Math.ceil(toc.length / 2);
  return (
    <article>
      <div className={styles.answerCapsule}>
        <p className={styles.p}>
          Most London houses with at least 2.2 m of height in the loft can be
          converted. A finished loft costs about £50,000 for a simple rooflight
          room, £80,000 for a rear dormer and £116,000 for a mansard, including
          fees and VAT. Most take 8 to 12 weeks on site, and most houses outside
          a conservation area don't need planning permission.
        </p>
      </div>

      <p className={styles.p}>
        You probably don't need convincing that another bedroom would help. What
        stops most people is everything around it: whether it's allowed, what it
        will really cost, and how much of the next six months it will eat. This
        guide answers those in order, so you can decide without giving up a
        weekend to research.
      </p>

      <h2 className={styles.h2} id="contents">
        What this guide covers
      </h2>
      <div className={styles.tocGrid}>
        {[toc.slice(0, half), toc.slice(half)].map((col, i) => (
          <div key={i} className={styles.tocColumn}>
            {col.map(([id, label]) => (
              <Link key={id} className={styles.tocLink} href={`#${id}`}>
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <h2 className={styles.h2} id="is-it-possible">
        Can your loft be converted?
      </h2>
      <p className={styles.p}>
        <strong>
          Measure from the top of a ceiling joist to the underside of the ridge.
          If it's 2.2 m or more, a conversion is usually possible.
        </strong>{" "}
        It takes five minutes with a tape measure and tells you more than an
        afternoon of reading.
      </p>
      <ul className={styles.ul}>
        <li>
          <strong>2.4 m or more:</strong> you have a choice, including a simple
          rooflight room if the roof is steep enough.
        </li>
        <li>
          <strong>2.2 to 2.4 m:</strong> it should work, usually with a dormer to
          give proper standing height.
        </li>
        <li>
          <strong>Under 2.2 m:</strong> you'd need to lower the ceilings below or
          rebuild the roof. Lowering ceilings typically adds £8,000 to £15,000
          and means redecorating the bedrooms underneath.
        </li>
      </ul>
      <p className={styles.p}>
        Then look at the roof itself. Homes built before the 1960s usually have
        cut timber rafters with open space between them. Later houses often have
        W-shaped trusses filling the loft. Those can still be converted, but the
        engineer has more to redesign, so the price rises.
      </p>
      <p className={styles.p}>
        The last question is the stairs. A loft room needs a proper staircase
        with a landing, and it has to start somewhere on the floor below.
        Directly above the existing stairs is best. If the only route is through
        a bedroom, work out what you lose before you fall in love with what you
        gain.
      </p>

      <h2 className={styles.h2} id="types">
        The five types of loft conversion, and what each costs
      </h2>
      <p className={styles.p}>
        <strong>
          Your roof shape mostly picks the type for you. The more of the roof you
          rebuild, the more room you gain and the more it costs.
        </strong>
      </p>
      <div className={styles.tableWrap}>
        <table className="bh-table">
          <caption>
            Loft conversion types in London, 2026: outer London, standard finish,
            no en-suite, including fees, contingency and VAT
          </caption>
          <thead>
            <tr>
              <th scope="col">Type</th>
              <th scope="col">New floor</th>
              <th scope="col">Typical all-in cost</th>
              <th scope="col">Weeks on site</th>
              <th scope="col">Planning permission?</th>
            </tr>
          </thead>
          <tbody>
            {types.map(([name, ...cells]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {cells.map((c) => (
                  <td key={c}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.p}>
        You'll see lower figures elsewhere, including on our own{" "}
        <Link href="/loft-conversion">loft conversion page</Link>. Those are
        build prices before VAT, drawings, engineer, building control and party
        wall. Neither is wrong, but only one is what leaves your account. Our{" "}
        <Link href="/blog/loft-conversion-cost-london">
          loft conversion cost guide
        </Link>{" "}
        shows how a £51,000 build quote becomes an £80,000 project, line by line.
      </p>
      <figure className={styles.figure}>
        <Image
          className={styles.image}
          src={`${IMG}/loft-type-by-london-house-type.png`}
          alt="Which loft conversion suits your London house: L-shaped dormer for a Victorian terrace, rear dormer for an Edwardian terrace, hip-to-gable for a 1930s semi, mansard in a conservation area"
          width={1200}
          height={950}
        />
        <figcaption className={styles.figcaption}>
          The loft most London houses can take, by house type.
        </figcaption>
      </figure>

      <h3 className={styles.h3}>Rear dormer: the London default</h3>
      <p className={styles.p}>
        A box built out from the back slope, giving full standing height across
        most of the room. It suits almost any terrace without restrictions, and
        there's usually space for a double bedroom and a shower room. If you're
        not sure where to start, start here.
      </p>
      <h3 className={styles.h3}>L-shaped dormer: two rooms from a Victorian terrace</h3>
      <p className={styles.p}>
        If your house has a back addition, a second dormer can sit over it and
        join the first. You often get two rooms instead of one, for about £15,000
        more than a single dormer, because the scaffold and stairs are only paid
        for once.
      </p>
      <h3 className={styles.h3}>Hip-to-gable: for 1930s semis and end terraces</h3>
      <p className={styles.p}>
        The sloping side of the roof is built up into a straight wall. Without
        it, there's rarely room for the stairs. George's hip-to-gable in North
        East London took nine weeks on site.
      </p>
      <h3 className={styles.h3}>Rooflight: the cheapest and quickest</h3>
      <p className={styles.p}>
        The roof stays as it is and windows go into the slope. It only gives you
        a real room if the roof is steep and tall already, so be wary of anyone
        who recommends it before they've measured.
      </p>
      <h3 className={styles.h3}>Mansard: the most space, and the most paperwork</h3>
      <p className={styles.p}>
        The back of the roof is rebuilt almost as a full storey. It needs planning
        permission, but councils in conservation areas often prefer it to a box
        dormer. Common in Islington, Camden and parts of Hackney.
      </p>

      <ArticleCta
        title="Want a figure for your own loft?"
        text="Pick your roof type and postcode and see the build cost, every fee and VAT. It takes about a minute and you don't have to give us your details."
        primary={{ href: "/loft-conversion-cost-calculator", label: "Price my loft" }}
        secondary={{ href: "/loft-conversion", label: "See how we build them" }}
      />

      <h2 className={styles.h2} id="loft-or-extension">
        Loft conversion or house extension: which should you choose?
      </h2>
      <p className={styles.p}>
        <strong>
          Choose a loft if you need a bedroom. Choose an extension if the kitchen
          is the problem. A loft costs less for each square metre and takes none
          of the garden.
        </strong>
      </p>
      <div className={styles.tableWrap}>
        <table className="bh-table">
          <caption>
            Loft conversion vs house extension in London, 2026: outer London,
            finished, no new kitchen, all-in including VAT
          </caption>
          <thead>
            <tr>
              <th scope="col"> </th>
              <th scope="col">Loft conversion</th>
              <th scope="col">Rear extension</th>
              <th scope="col">Side return</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map(([label, ...cells]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {cells.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.p}>
        Three situations settle it quickly:
      </p>
      <ul className={styles.ul}>
        <li>
          <strong>The bedrooms are full but downstairs works.</strong> Go up.
        </li>
        <li>
          <strong>There are enough bedrooms, but everyone's in each other's way at
          dinner.</strong> Go out. Start with our{" "}
          <Link href="/blog/house-extension-types">guide to house extensions</Link>.
        </li>
        <li>
          <strong>Both.</strong> Doing them together means one set of
          scaffolding, one party wall process and one stretch of disruption. In
          Tufnell Park we're building an extension, a loft and a full renovation
          as a single job of about £200,000 + VAT.
        </li>
      </ul>

      <h2 className={styles.h2} id="planning">
        Do you need planning permission for a loft conversion in London?
      </h2>
      <p className={styles.p}>
        <strong>
          Usually not, if it's a house outside a conservation area. You do for a
          flat, a listed building, a mansard, or a roof extension in a
          conservation area.
        </strong>{" "}
        The rules that let you build without applying are called permitted
        development. To stay within them, all of these must be true:
      </p>
      <ul className={styles.ul}>
        <li>The new roof space is no more than 40 m³ on a terrace, or 50 m³ on a semi or detached house. Earlier roof extensions count, even a previous owner's.</li>
        <li>Nothing is higher than the top of the existing roof.</li>
        <li>Nothing sticks out beyond the front slope facing the road.</li>
        <li>A dormer sits at least 20 cm back from the original eaves, where practical.</li>
        <li>Materials look similar to the existing house.</li>
        <li>Side windows are obscure glazed, and fixed shut below 1.7 m.</li>
        <li>There's no balcony or raised platform.</li>
      </ul>
      <figure className={styles.figure}>
        <Image
          className={styles.image}
          src={`${IMG}/loft-conversion-permitted-development-checklist.png`}
          alt="Loft conversion permitted development checklist for London houses: 40 cubic metres for terraces, 50 cubic metres for other houses, no higher than the ridge, no front dormer, not in a conservation area"
          width={1200}
          height={1080}
        />
        <figcaption className={styles.figcaption}>
          Six checks before you assume your loft doesn't need permission.
        </figcaption>
      </figure>

      <h3 className={styles.h3}>Conservation areas and Article 4</h3>
      <p className={styles.p}>
        Much of inner London's older housing is in a conservation area. There, a
        dormer, hip-to-gable or mansard needs a planning application. Rooflights
        that sit close to the slope may not, unless the council has made an
        Article 4 direction, which removes the usual rights on certain streets.
      </p>
      <p className={styles.p}>
        What that means where we work most:
      </p>
      <ul className={styles.ul}>
        <li>
          <strong>
            <Link href="/locations/walthamstow">Walthamstow</Link>,{" "}
            <Link href="/locations/chingford">Chingford</Link> and{" "}
            <Link href="/locations/leytonstone">Leytonstone</Link>:
          </strong>{" "}
          many streets have no extra restrictions, so rear dormers often go ahead
          without an application. Walthamstow Village is one exception.
        </li>
        <li>
          <strong>
            <Link href="/locations/hackney">Hackney</Link>:
          </strong>{" "}
          it changes street by street. The council lists rooflights and dormers
          among the things you may need permission for in its conservation areas.
        </li>
        <li>
          <strong>
            <Link href="/locations/islington">Islington</Link> and{" "}
            <Link href="/locations/hampstead">Hampstead</Link>:
          </strong>{" "}
          assume you'll need to apply. Design matters more here than speed, and an
          architect who knows the council is worth the fee.
        </li>
        <li>
          <strong>
            <Link href="/locations/kensington">Kensington</Link>,{" "}
            <Link href="/locations/chelsea">Chelsea</Link> and{" "}
            <Link href="/locations/notting-hill">Notting Hill</Link>:
          </strong>{" "}
          about 73% of the borough is in a conservation area, so assume full
          planning.
        </li>
      </ul>

      <h2 className={styles.h2} id="check-your-address">
        How to check your own address
      </h2>
      <p className={styles.p}>
        <strong>
          Four searches on your council's website will usually give you the
          answer, before you pay anyone.
        </strong>
      </p>
      <ol className="mb-6 list-decimal space-y-2 pl-6 leading-relaxed text-base-content/90">
        <li>Search the council's conservation area map for your street.</li>
        <li>Search its Article 4 list for your address.</li>
        <li>Look up your address in the planning history. A previous loft or roof extension uses up your allowance.</li>
        <li>Check the National Heritage List for England to see if the building is listed.</li>
      </ol>
      <p className={styles.p}>
        If all four are clear, apply for a lawful development certificate anyway.
        It's the council's written confirmation that the work didn't need
        permission, and it costs half the householder planning fee. The day you
        sell, your buyer's solicitor will ask for it. Fees change, so check the{" "}
        <a
          href="https://www.planningportal.co.uk/permission/common-projects/loft-conversion"
          target="_blank"
          rel="noopener noreferrer"
        >
          Planning Portal
        </a>{" "}
        for today's figure.
      </p>
      <p className={styles.p}>
        Skipping this is a poor saving. Since April 2024, councils in England can
        act against unauthorised building work for up to 10 years. If you've
        already had a refusal, read{" "}
        <Link href="/blog/planning-permission-refused-london">
          what to do when planning is refused
        </Link>
        .
      </p>

      <h2 className={styles.h2} id="building-regulations">
        Building regulations and fire safety
      </h2>
      <p className={styles.p}>
        <strong>
          Every loft that becomes a room needs building regulations approval, even
          when it doesn't need planning permission.
        </strong>{" "}
        Planning is about how it looks from outside. Building regulations are
        about whether it's safe to sleep in. An inspector visits at set stages
        and issues a completion certificate at the end.
      </p>
      <ul className={styles.ul}>
        <li>
          <strong>Structure.</strong> Loft joists hold up a ceiling, not a
          bedroom. New floor joists and steel beams are designed by a structural
          engineer.
        </li>
        <li>
          <strong>Getting out in a fire.</strong> A third storey usually needs a
          protected route to the front door: fire doors onto the stairs and linked
          smoke alarms on every floor. If your ground floor is open plan, raise it
          at the first meeting. It can change the design.
        </li>
        <li>
          <strong>Stairs.</strong> Loft stairs can have reduced headroom of 1.9 m
          in the centre and 1.8 m at the side.
        </li>
        <li>
          <strong>Insulation and air.</strong> This decides whether the room is
          pleasant in February and in July. It's worth asking exactly what's going
          in the roof.
        </li>
      </ul>
      <p className={styles.p}>
        On our jobs you don't book inspections or wait in for them. We arrange
        them, meet the inspector and pass you the certificate.
      </p>

      <h2 className={styles.h2} id="party-wall">
        Party wall: what your neighbours need from you
      </h2>
      <p className={styles.p}>
        <strong>
          If steel beams will sit in a wall you share, you must give that
          neighbour written notice at least two months before the work.
        </strong>{" "}
        This applies to most terraces and semis.
      </p>
      <p className={styles.p}>
        Your neighbour has 14 days to reply. If they agree in writing, there's
        nothing more to pay. If they object or don't answer, a surveyor draws up an
        agreement, usually at your cost. Allow £1,000 to £1,500 for each
        neighbour.
      </p>
      <p className={styles.p}>
        The cheapest thing you can do on the whole project is knock on the door
        before the letter arrives. Show them the drawing, say how long it will
        take and who to call if something bothers them. A formal notice out of
        nowhere feels like a threat. The same notice after a cup of tea is just
        paperwork.
      </p>

      <h2 className={styles.h2} id="timeline">
        How long a loft conversion takes, week by week
      </h2>
      <p className={styles.p}>
        <strong>
          Allow five to six months from first drawing to moving in, of which 8 to
          12 weeks is building.
        </strong>{" "}
        The table shows what happens and, just as usefully, what it asks of you.
      </p>
      <div className={styles.tableWrap}>
        <table className="bh-table">
          <caption>Typical rear dormer in London, from drawings to handover</caption>
          <thead>
            <tr>
              <th scope="col">Stage</th>
              <th scope="col">How long</th>
              <th scope="col">What you need to do</th>
            </tr>
          </thead>
          <tbody>
            {timeline.map(([stage, time, you]) => (
              <tr key={stage}>
                <th scope="row">{stage}</th>
                <td>{time}</td>
                <td>{you}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className={styles.h2} id="living-there">
        Living at home while it's built
      </h2>
      <p className={styles.p}>
        <strong>
          Most families stay. For the first few weeks the builders come and go by
          the scaffold, not your hallway.
        </strong>
      </p>
      <p className={styles.p}>
        The hard part is short: the few days when the new stairs break through and
        dust reaches the landing. Plan a work trip or a visit to family then if you
        can. Before that, clear the loft completely, move anything fragile from the
        rooms below, and ask which days the water or power will be off.
      </p>
      <p className={styles.p}>
        If you're out all day, ask any builder three things: who holds the keys,
        who takes deliveries, and how you'll know what happened today. If the
        answer to any of them is you, the job will follow you to work.
      </p>

      <h2 className={styles.h2} id="value">
        What a loft conversion adds to the value
      </h2>
      <p className={styles.p}>
        <strong>
          Nationwide's 2025 research found that a loft conversion adding a double
          bedroom and bathroom can add up to 24% to the value of a three-bedroom
          home.
        </strong>{" "}
        "Up to" matters. The gain depends on your street and on whether the room
        feels like a real bedroom.
      </p>
      <p className={styles.p}>
        Every street has a ceiling price. If yours already sells near it, build the
        loft because you need the room, and treat any gain as a bonus. A local
        estate agent will tell you what four bedrooms sell for against three, for
        free. Our guide to{" "}
        <Link href="/blog/house-extension-value-london-guide">
          the value an extension adds
        </Link>{" "}
        covers the ground-floor options.
      </p>

      <h2 className={styles.h2} id="choosing">
        How to choose a loft conversion company
      </h2>
      <p className={styles.p}>
        <strong>
          Compare what's missing from each quote before you compare the totals.
        </strong>{" "}
        The low one is often low because the stairs, steels, fire doors or VAT are
        waiting on a later page.
      </p>
      <ul className={styles.ul}>
        <li>Ask for every item on its own line, with VAT shown.</li>
        <li>Ask who will run your job day to day, and meet them.</li>
        <li>Ask what happens when something changes. The answer should be a written price that you approve before the work is done.</li>
        <li>Read reviews from people who had a problem. How it was fixed tells you more than five stars.</li>
        <li>Ask for the guarantee in writing, and what it doesn't cover.</li>
        <li>Check insurance certificates are current.</li>
      </ul>
      <p className={styles.p}>
        For our own part: you get one named person from first visit to handover, a
        weekly update, no extra you haven't approved in writing, and a 10-year
        workmanship guarantee on the loft. A rear dormer with an en-suite in
        Walthamstow was priced at about £48,900 + VAT, with scaffolding included.
      </p>

      <h2 className={styles.h2} id="faqs">
        Questions people ask about loft conversions
      </h2>
      {loftGuideFaqs.map((f) => (
        <div key={f.question}>
          <h3 className={styles.h3}>{f.question}</h3>
          <p className={styles.p}>{f.answer}</p>
        </div>
      ))}

      <h2 className={styles.h2} id="references">
        References
      </h2>
      <ul className={styles.ul}>
        {[
          ["https://www.planningportal.co.uk/permission/common-projects/loft-conversion", "Planning Portal: loft conversion planning and permitted development"],
          ["https://www.gov.uk/government/publications/permitted-development-rights-for-householders-technical-guidance", "GOV.UK: permitted development rights for householders, technical guidance"],
          ["https://www.gov.uk/guidance/party-wall-etc-act-1996-guidance", "GOV.UK: Party Wall etc. Act 1996 guidance"],
          ["https://hackney.gov.uk/conservation-areas/", "Hackney Council: conservation areas"],
          ["https://www.rbkc.gov.uk/media/document/basements-spd-april-2016", "Royal Borough of Kensington and Chelsea: share of the borough in conservation areas"],
          ["https://theintermediary.co.uk/2025/10/loft-conversions-boost-home-value-by-up-to-24-nationwide-research-shows/", "The Intermediary: Nationwide research on loft conversions and value"],
        ].map(([href, label]) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
