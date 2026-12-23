const londonLocations = require("./libs/london-locations.json");

const slugifyLocation = (locationName) =>
  locationName
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

// Pages whose main content was rewritten on 23 December 2026.
const REWRITTEN = new Set([
  "/", "/house-extension", "/loft-conversion", "/general-renovation", "/kitchen-renovation",
  "/bathroom-renovation", "/basement-conversion", "/about", "/contact", "/our-guarantee",
  "/faq", "/locations", "/tools", "/partner-with-us",
  "/blog/loft-conversions-london-complete-guide-2026",
]);

module.exports = {
  // REQUIRED: add your own domain name here (e.g. https://shipfa.st),
  siteUrl: process.env.SITE_URL || "https://bhstudio.co.uk",
  generateRobotsTxt: true,
  // One file only: /sitemap.xml lists every page itself, with no numbered child sitemap.
  generateIndexSitemap: false,
  autoLastmod: false,
  transform: async (config, path) => ({
    loc: path,
    changefreq: config.changefreq,
    priority: config.priority,
    // Known material update; do not publish build-time dates as content updates.
    ...(REWRITTEN.has(path) || path.startsWith("/locations/") ? { lastmod: "2026-12-23" } : {}),
    ...(path === "/blog/home-renovation-cost-london-2026" ? { lastmod: "2026-11-25" } : {}),
    ...(path === "/prices" ? { lastmod: "2026-10-30", priority: 0.9 } : {}),
  }),
  // use this to exclude routes from the sitemap (i.e. a user dashboard). By default, NextJS app router metadata files are excluded (https://nextjs.org/docs/app/api-reference/file-conventions/metadata)
  exclude: [
    "/twitter-image.*",
    "/opengraph-image.*",
    "/*/twitter-image.*",
    "/*/opengraph-image.*",
    "/blog/category/*",
    "/blog/best-of-houzz-2023",
    "/icon.*",
    "/apple-icon.*",
    "/api/*",
    "/admin", "/admin/*", "/dashboard", "/dashboard/*", "/employee", "/employee/*", "/designer", "/designer/*", "/referrer", "/referrer/*", "/catalogue/share/*",
    "/auth/*",
    "/embed", "/embed/*",
    "/bathroom-renovation-form", "/bathroom-renovation-form/*",
    "/general-renovation-form", "/kitchen-renovation-form",
    "/contact-form-submitted",
    "/kitchen-form-submitted",
    "/bathroom-form-submitted",
    "/renovation-form-submitted",
    "/gantt/*",
    "/invoices/*",
    "/quotes/*",
  ],
  additionalPaths: async (config) => {
    const locationPaths = londonLocations.map(
      (location) => `/locations/${slugifyLocation(location.name)}`
    );

    return Promise.all(
      // Contact reads searchParams, so Next renders it dynamically and it must
      // be included explicitly rather than relying on the prerender manifest.
      ["/contact", ...locationPaths].map((path) => config.transform(config, path))
    );
  },
};
