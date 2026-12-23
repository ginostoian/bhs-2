import Image from "next/image";
import styles from "./HomeStory.module.css";

export function HomeLoad() {
  return (
    <section className="bh-band" aria-labelledby="home-load-title">
      <div className={`bh-wrap bh-section ${styles.living}`}>
        <figure className={styles.photo}>
          <Image
            src="/assets/portfolio/extension-ava-e7/side-return-extension-1.webp"
            alt="Finished kitchen and dining space with rooflights in a side return extension in E7"
            width={900}
            height={1100}
            sizes="(max-width: 760px) 100vw, 50vw"
          />
          <figcaption>
            <a href="/portfolio/ava-e7">
              Ava&apos;s side return in E7, finished →
            </a>
          </figcaption>
        </figure>
        <div>
          <p className="bh-eyebrow">What you won&apos;t have to do</p>
          <h2 id="home-load-title" className="bh-heading">
            The building work isn&apos;t what wears people out. The managing is.
          </h2>
          <p className="bh-lead">
            Most people can live with dust for a few weeks. What they
            can&apos;t face is running the job from their desk. So here&apos;s
            what comes off your list.
          </p>
          <div className={styles.moments}>
            {[
              [
                "Chase anybody",
                "One named person runs your job from the first visit to handover. You get a weekly update and photos, so you know what's happening before you think to ask.",
              ],
              [
                "Argue about extras",
                "If something changes, you get the reason and the price in writing. If you don't approve it, we don't do it, and it can't turn up on a bill.",
              ],
              [
                "Take the day off for a delivery",
                "We hold the keys, let people in, check what arrives, meet the building inspector and keep the neighbours informed.",
              ],
              [
                "Work out what a shower valve needs",
                "We keep the shopping list, with sizes, quantities and dates. You choose the things you'll see and touch.",
              ],
            ].map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeHow() {
  return (
    <section
      id="how"
      className="bh-wrap bh-section"
      aria-labelledby="home-how-title"
    >
      <div className="bh-grid-two">
        <div>
          <p className="bh-eyebrow">How it works</p>
          <h2 id="home-how-title" className="bh-heading">
            Three points where we need you. The rest we get on with.
          </h2>
        </div>
        <div>
          <p className="bh-lead">
            You don&apos;t need drawings to start. If you have an architect,
            we&apos;ll work with them. If you don&apos;t, we can recommend one.
            Either way, we&apos;ll do the talking between everyone, if
            you&apos;d like us to.
          </p>
          <p className={styles.link}>
            <a href="/about#design-and-build" className="bh-text-link">
              How we work with architects →
            </a>
          </p>
        </div>
      </div>
      <ol className={styles.steps}>
        {[
          [
            "Tell us what's wrong with it",
            "Twenty minutes on the phone, then a visit. We'll say whether your budget fits what you want. If it doesn't, you'll hear it from us now rather than in month three.",
          ],
          [
            "Say yes to a price you can read",
            "Every item on its own line, VAT shown, and what isn't included written down too. Change it until it's right. Nothing starts before you agree.",
          ],
          [
            "Walk round at the end",
            "In between, you get a weekly update and the odd decision. At the end we go through every room together, fix what you point at and hand back the keys.",
          ],
        ].map(([title, text], i) => (
          <li key={title}>
            <span className="bh-eyebrow">0{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function HomeAftercare() {
  return (
    <div className="bh-grid-two">
      <div>
        <p className="bh-eyebrow">After we&apos;ve gone</p>
        <h2 className="bh-heading">
          The test of a builder is what happens when you ring a year later.
        </h2>
      </div>
      <div>
        <figure style={{ margin: 0 }}>
          <blockquote className="bh-lead" style={{ margin: 0 }}>
            “A year later, I experienced a small problem with the plumbing and
            within a short time, someone from Better Homes was over to check.”
          </blockquote>
          <figcaption className="bh-small" style={{ marginTop: 10 }}>
            Chris, on Houzz
          </figcaption>
        </figure>
        <p style={{ marginTop: 24 }}>
          Our workmanship is covered for ten years on extensions, lofts and
          structural work, two on kitchens and bathrooms, and one on
          decorating.
        </p>
        <p className={styles.link}>
          <a href="/our-guarantee" className="bh-text-link">
            What the guarantee covers →
          </a>
        </p>
      </div>
    </div>
  );
}
