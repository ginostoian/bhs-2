import { NextResponse } from "next/server";
import connectMongo from "@/libs/mongoose";
import Quote from "@/models/Quote";
import { acceptQuote, grossTotal } from "@/libs/quoteLifecycle";
import { allow, clientIp } from "@/libs/simpleRateLimit";

export const dynamic = "force-dynamic";

/**
 * POST /api/quotes/:publicToken/accept — the client accepts online.
 * Body: { name, email?, agree: true }. Only works with the public token
 * (never a database id) and only while the quote is sent and in date.
 */
export async function POST(request, { params }) {
  const ip = clientIp(request);
  if (!allow(`accept:${ip}`, { max: 8 }))
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  let body = {};
  try {
    body = await request.json();
  } catch {}
  if (!body.agree)
    return NextResponse.json({ error: "Please confirm you agree to the quote and its terms." }, { status: 400 });
  if (!String(params.id || "").startsWith("quote_"))
    return NextResponse.json({ error: "Quote not found" }, { status: 404 });

  await connectMongo();
  const quote = await Quote.findOne({ publicToken: params.id });
  if (!quote) return NextResponse.json({ error: "Quote not found" }, { status: 404 });
  try {
    await acceptQuote(quote, {
      name: body.name,
      email: body.email,
      method: "online",
      ip,
      userAgent: request.headers.get("user-agent"),
    });
    await quote.save();
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: error.status || 500 });
  }
  return NextResponse.json({
    success: true,
    acceptance: {
      acceptedAt: quote.acceptance.acceptedAt,
      name: quote.acceptance.name,
      versionNumber: quote.acceptance.versionNumber,
      totalIncVat: grossTotal(quote),
    },
  });
}
