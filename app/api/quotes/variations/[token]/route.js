import { NextResponse } from "next/server";
import connectMongo from "@/libs/mongoose";
import Quote from "@/models/Quote";
import { contractValue, decideVariation } from "@/libs/quoteLifecycle";
import { allow, clientIp } from "@/libs/simpleRateLimit";

export const dynamic = "force-dynamic";

const find = async (token) => {
  if (!String(token || "").startsWith("var_")) return {};
  await connectMongo();
  const quote = await Quote.findOne({ "variations.publicToken": token });
  const variation = quote?.variations?.find((v) => v.publicToken === token);
  return { quote, variation };
};

const publicView = (quote, variation) => ({
  quote: {
    quoteNumber: quote.quoteNumber,
    title: quote.title,
    clientName: quote.client?.name,
    projectAddress: quote.projectAddress,
    acceptedAt: quote.acceptance?.acceptedAt,
    vatRate: quote.pricing?.vatRate ?? 20,
    contract: contractValue(quote),
  },
  variation: {
    number: variation.number,
    title: variation.title,
    description: variation.description,
    reason: variation.reason,
    status: variation.status,
    sentAt: variation.sentAt,
    decidedAt: variation.decidedAt,
    decidedName: variation.decidedName,
    vatRate: variation.vatRate ?? quote.pricing?.vatRate ?? 20,
    total: variation.total,
    // Never expose cost prices
    items: variation.items.map(({ name, description, quantity, unit, unitPrice, total }) => ({
      name,
      description,
      quantity,
      unit,
      unitPrice,
      total,
    })),
  },
});

export async function GET(request, { params }) {
  const { quote, variation } = await find(params.token);
  if (!variation || variation.status === "draft" || variation.status === "withdrawn")
    return NextResponse.json({ error: "Variation not found" }, { status: 404 });
  return NextResponse.json({ success: true, ...publicView(quote, variation) });
}

/** POST { approve: boolean, name, note } — the client's decision. */
export async function POST(request, { params }) {
  if (!allow(`variation:${clientIp(request)}`, { max: 10 }))
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  let body = {};
  try {
    body = await request.json();
  } catch {}
  const { quote, variation } = await find(params.token);
  if (!variation || variation.status === "draft" || variation.status === "withdrawn")
    return NextResponse.json({ error: "Variation not found" }, { status: 404 });
  try {
    await decideVariation(quote, variation, { approve: !!body.approve, name: body.name, note: body.note });
    quote.revisionHistory.push({
      version: quote.version,
      changes: `Variation V${variation.number} ${body.approve ? "approved" : "declined"} online by ${variation.decidedName || "client"}`,
      modifiedBy: quote.lastModifiedBy,
    });
    await quote.save();
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: error.status || 500 });
  }
  return NextResponse.json({ success: true, ...publicView(quote, variation) });
}
