"use client";

import { useEffect, useState } from "react";
import { ENDPOINTS, rateToItem, serviceToItem } from "./CatalogueDrawer";

// Service library + rate cards, loaded once per page and searched as you type
// in the quote grid's Item cell.

let cache = null;
let pending = null;

const load = () => {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = Promise.all([
      fetch(ENDPOINTS.services)
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
      fetch(ENDPOINTS.rates)
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
    ]).then(([services, rates]) => {
      cache = [
        ...(Array.isArray(services) ? services : []).map((s) => ({
          id: `s-${s._id}`,
          kind: "Service",
          category: s.category || "",
          item: serviceToItem(s),
        })),
        ...(Array.isArray(rates) ? rates : []).map((r) => ({
          id: `r-${r._id}`,
          kind: "Rate",
          category: r.category || r.type || "",
          item: rateToItem(r),
        })),
      ].map((e) => ({
        ...e,
        haystack:
          `${e.item.name} ${e.category} ${e.item.description}`.toLowerCase(),
      }));
      return cache;
    });
  }
  return pending;
};

export function useLibrary(enabled) {
  const [library, setLibrary] = useState(cache || []);
  useEffect(() => {
    if (!enabled || cache) return;
    let live = true;
    load().then((l) => live && setLibrary(l));
    return () => {
      live = false;
    };
  }, [enabled]);
  return library;
}

/** Best matches: every word must appear; names starting with the query first. */
export function searchLibrary(library, query, limit = 6) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const words = q.split(/\s+/);
  return library
    .filter((e) => words.every((w) => e.haystack.includes(w)))
    .sort((a, b) => {
      const as = a.item.name.toLowerCase().startsWith(q) ? 0 : 1;
      const bs = b.item.name.toLowerCase().startsWith(q) ? 0 : 1;
      return as - bs || a.item.name.localeCompare(b.item.name);
    })
    .slice(0, limit);
}
