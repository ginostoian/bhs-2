import { NextResponse } from "next/server";
import Quote from "@/models/Quote";
import { adminRoute } from "@/libs/adminRoute";
import { createPaymentPlan } from "@/libs/quoteLifecycle";

export const dynamic = "force-dynamic";

/** POST — create the linked project's payment schedule from the quote stages. */
export const POST = adminRoute(async (request, { params }) => {
  const quote = await Quote.findById(params.id);
  if (!quote) return NextResponse.json({ error: "Quote not found" }, { status: 404 });
  const payments = await createPaymentPlan(quote);
  return NextResponse.json({ success: true, count: payments.length, project: String(quote.project) });
});
