import { NextResponse } from "next/server";
import Quote from "@/models/Quote";
import { adminRoute, readJson } from "@/libs/adminRoute";
import {
  decideVariation,
  linkVariationToProject,
  normalizeVariation,
  variationToken,
} from "@/libs/quoteLifecycle";

export const dynamic = "force-dynamic";

const load = async (params) => {
  const quote = await Quote.findById(params.id);
  const variation = quote?.variations?.id(params.variationId);
  if (!quote || !variation) throw Object.assign(new Error("Variation not found"), { status: 404 });
  return { quote, variation };
};

/**
 * PUT — { action: "update", title, description, reason, items }
 *       { action: "send" }               draft → sent (client link + project change)
 *       { action: "withdraw" }           sent/draft → withdrawn
 *       { action: "record", approve, name, note }  decision given outside the link
 */
export const PUT = adminRoute(async (request, { params, session }) => {
  const body = await readJson(request);
  const { quote, variation } = await load(params);
  const log = (changes) => quote.revisionHistory.push({ version: quote.version, changes, modifiedBy: session.user.id });

  switch (body.action) {
    case "update": {
      if (variation.status !== "draft")
        return NextResponse.json({ error: "Only draft variations can be edited." }, { status: 409 });
      Object.assign(variation, normalizeVariation(body));
      break;
    }
    case "send": {
      if (!["draft", "sent"].includes(variation.status))
        return NextResponse.json({ error: "This variation can't be sent." }, { status: 409 });
      if (!variation.items.length)
        return NextResponse.json({ error: "Add at least one priced line." }, { status: 422 });
      if (!variation.publicToken) variation.publicToken = variationToken();
      variation.status = "sent";
      variation.sentAt = new Date();
      await linkVariationToProject(quote, variation);
      log(`Variation V${variation.number} sent for approval`);
      break;
    }
    case "withdraw": {
      if (!["draft", "sent"].includes(variation.status))
        return NextResponse.json({ error: "Decided variations can't be withdrawn." }, { status: 409 });
      variation.status = "withdrawn";
      log(`Variation V${variation.number} withdrawn`);
      break;
    }
    case "record": {
      await decideVariation(quote, variation, {
        approve: !!body.approve,
        name: body.name || quote.client?.name,
        note: body.note ? `Recorded by admin: ${body.note}` : "Recorded by admin",
      });
      log(`Variation V${variation.number} ${body.approve ? "approval" : "decline"} recorded`);
      break;
    }
    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
  quote.lastModifiedBy = session.user.id;
  await quote.save();
  return NextResponse.json({ success: true, variation, quote });
});

/** DELETE — discard a draft variation. */
export const DELETE = adminRoute(async (request, { params }) => {
  const { quote, variation } = await load(params);
  if (variation.status !== "draft")
    return NextResponse.json({ error: "Only drafts can be deleted; withdraw a sent variation instead." }, { status: 409 });
  variation.deleteOne();
  await quote.save();
  return NextResponse.json({ success: true, quote });
});
