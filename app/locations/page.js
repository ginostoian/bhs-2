import PageSchema from "@/components/brand/PageSchema";
import { ProjectCTA } from "@/components/brand/ServicePage";
import Link from "next/link";

import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import { getGroupedLocations, LONDON_LOCATIONS } from "@/libs/locations";
import classes from "./page.module.css";

const siteUrl = `https://${config.domainName}`;

export const metadata = getSEOTags({
  title: "Builders in North, East & Central London | Areas We Cover",
  description:
    "Builders covering Chingford, Walthamstow, Woodford, Hackney, Islington, Hampstead, Kensington, Chelsea and nearby. See local prices, rules and advice.",
  canonicalUrlRelative: "/locations",
  openGraph: {
    title: "Builders in North, East & Central London | Areas We Cover",
    description:
      "What it costs, what the council allows and how we'd run it, area by area.",
    url: `${siteUrl}/locations`,
  },
  keywords: [
    "London renovation company",
    "house extensions London",
    "loft conversions London",
    "full home renovation London",
  ],
});

export default function LocationsPage() {
  const groupedLocations = getGroupedLocations();
  const itemListSchema = {
    "@type": "ItemList",
    name: "London Locations Served by Better Homes",
    itemListElement: LONDON_LOCATIONS.map((location, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${location.name}, ${location.area}`,
      url: `${siteUrl}/locations/${location.slug}`,
    })),
  };

  return (
    <main className={classes.page}>
      <section className={classes.hero}>
        <div className="container">
          <h1 className={classes.title}>Where we work in London</h1>
          <p className={classes.subtitle}>
            A Chingford semi and a Kensington mansion flat are different jobs, with different rules and different neighbours. Pick your area for what applies there. If it isn&apos;t listed, send us your postcode. We also take some projects south of the river.
          </p>
        </div>
      </section>

      <section className={classes.content}>
        <div className="container">
          <div className={classes.grid}>
            {Object.entries(groupedLocations).map(([area, locations]) => (
              <article key={area} className={classes.card}>
                <h2 className={classes.areaTitle}>{area}</h2>
                <div className={classes.links}>
                  {locations.map((location) => (
                    <Link
                      key={location.slug}
                      href={`/locations/${location.slug}`}
                      className={classes.link}
                    >
                      {location.name}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageSchema
        type="CollectionPage"
        name="Where we work in London"
        description="London areas covered by Better Homes."
        path="/locations"
        mainEntity={itemListSchema}
      />
      <ProjectCTA title="Not sure if we cover you?" />
    </main>
  );
}
