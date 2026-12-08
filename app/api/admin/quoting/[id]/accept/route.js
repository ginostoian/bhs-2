import { NextResponse } from "next/server";
import Quote from "@/models/Quote";
import { adminRoute, readJson } from "@/libs/adminRoute";
import { acceptQuote } from "@/libs/quoteLifecycle";

export const dynamic = "force-dynamic";

/** POST — record acceptance given outside the portal (signed copy, email…). */
export const POST = adminRoute(async (request, { params, session }) => {
  const { name, email, note } = await readJson(request);
  const quote = await Quote.findById(params.id);
  if (!quote) return NextResponse.json({ error: "Quote not found" }, { status: 404 });
  if (quote.status === "draft")
    return NextResponse.json({ error: "Send the quote before recording acceptance." }, { status: 422 });
  await acceptQuote(quote, {
    name: name || quote.client?.name,
    email,
    note,
    method: "recorded-by-admin",
    userId: session.user.id,
  });
  quote.lastModifiedBy = session.user.id;
  await quote.save();
  return NextResponse.json({ success: true, quote });
});
