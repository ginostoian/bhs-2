import { NextResponse } from "next/server";
import Quote from "@/models/Quote";
import { adminRoute, readJson } from "@/libs/adminRoute";
import { applyDefaultTerms, validateForSending } from "@/libs/quoteService";
import { isLocked, recordVersion } from "@/libs/quoteLifecycle";

export const dynamic = "force-dynamic";

/**
 * POST — send (or resend) the quote. Validates, snapshots the version the
 * client will see, and marks it sent. Resending unchanged content keeps the
 * same version number.
 */
export const POST = adminRoute(async (request, { params, session }) => {
  const { note } = await readJson(request);
  const quote = await Quote.findById(params.id);
  if (!quote) return NextResponse.json({ error: "Quote not found" }, { status: 404 });
  if (isLocked(quote))
    return NextResponse.json({ error: "This quote was accepted and is locked." }, { status: 423 });
  const errors = validateForSending(quote);
  if (errors.length)
    return NextResponse.json({ error: "Quote isn't ready to send", errors }, { status: 422 });

  applyDefaultTerms(quote);
  const previous = quote.versionNumber || 0;
  const hadVersions = (quote.versions || []).length > 0;
  const number = recordVersion(quote, { userId: session.user.id, note });
  const isNewVersion = !hadVersions || number !== previous;
  quote.status = "sent";
  quote.clientResponse = "pending";
  quote.sentAt = new Date();
  quote.lastModifiedBy = session.user.id;
  quote.revisionHistory.push({
    version: quote.version,
    changes: hadVersions
      ? isNewVersion
        ? `Resent as version ${number}${note ? `: ${note}` : ""}`
        : `Resent (no changes, still version ${number})`
      : "Sent to client",
    modifiedBy: session.user.id,
  });
  await quote.save();
  return NextResponse.json({ success: true, quote, versionNumber: number, isNewVersion });
});
