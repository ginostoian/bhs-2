import { NextResponse } from "next/server";
import Quote from "@/models/Quote";
import { adminRoute, readJson } from "@/libs/adminRoute";
import { isLocked, normalizeVariation } from "@/libs/quoteLifecycle";

export const dynamic = "force-dynamic";

/** POST — start a variation on an accepted quote (as a draft). */
export const POST = adminRoute(async (request, { params, session }) => {
  const body = await readJson(request);
  const quote = await Quote.findById(params.id);
  if (!quote) return NextResponse.json({ error: "Quote not found" }, { status: 404 });
  if (!isLocked(quote))
    return NextResponse.json(
      { error: "Variations are for accepted quotes. Edit the quote directly until it's accepted." },
      { status: 409 },
    );
  const number = (quote.variations || []).reduce((m, v) => Math.max(m, v.number || 0), 0) + 1;
  quote.variations.push({
    ...normalizeVariation(body),
    number,
    vatRate: quote.pricing?.vatRate ?? 20,
    status: "draft",
    createdBy: session.user.id,
  });
  quote.revisionHistory.push({ version: quote.version, changes: `Variation V${number} drafted`, modifiedBy: session.user.id });
  await quote.save();
  return NextResponse.json({ success: true, variation: quote.variations[quote.variations.length - 1], quote });
});
