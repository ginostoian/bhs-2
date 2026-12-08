// Small in-memory limiter for public write endpoints (per instance).
const hits = new Map();

export function allow(key, { max = 10, windowMs = 10 * 60 * 1000 } = {}) {
  const now = Date.now();
  const row = hits.get(key) || { count: 0, start: now };
  if (now - row.start > windowMs) {
    row.count = 0;
    row.start = now;
  }
  row.count += 1;
  hits.set(key, row);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v.start > windowMs) hits.delete(k);
  return row.count <= max;
}

export const clientIp = (request) =>
  (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
  request.headers.get("x-real-ip") ||
  "unknown";
