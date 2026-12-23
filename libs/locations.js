import rawLocations from "@/libs/london-locations.json";

export const slugifyLocation = (locationName) =>
  locationName
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

export const LONDON_LOCATIONS = rawLocations.map((location) => ({
  ...location,
  slug: slugifyLocation(location.name),
}));

const locationMap = new Map(LONDON_LOCATIONS.map((location) => [location.slug, location]));

export const getLocationBySlug = (slug) =>
  locationMap.get(String(slug || "").toLowerCase()) || null;

export const getGroupedLocations = () =>
  LONDON_LOCATIONS.reduce((acc, location) => {
    if (!acc[location.area]) {
      acc[location.area] = [];
    }
    acc[location.area].push(location);
    return acc;
  }, {});
