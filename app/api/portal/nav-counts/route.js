import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/libs/next-auth";
import connectMongoose from "@/libs/mongoose";
import Quote from "@/models/Quote";
import ProjectChange from "@/models/ProjectChange";
import Payment from "@/models/Payment";

export const dynamic = "force-dynamic";

/**
 * GET /api/portal/nav-counts
 * What needs the signed-in client's attention, for the portal sidebar:
 * quotes and variations to review, changes to decide, payments due soon.
 */
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectMongoose();
    const user = session.user.id;
    const soon = new Date(Date.now() + 14 * 86400000);
    const [openQuotes, variationQuotes, changes, payments] = await Promise.all([
      Quote.countDocuments({
        linkedUser: user,
        status: "sent",
        lockedAt: null,
      }),
      Quote.find({ linkedUser: user, "variations.status": "sent" })
        .select("variations.status variations.projectChange")
        .lean(),
      ProjectChange.countDocuments({ user, status: "Review" }),
      Payment.countDocuments({
        user,
        status: { $ne: "Paid" },
        dueDate: { $lte: soon },
      }),
    ]);
    // Variations linked to a project already count as project changes
    const openVariations = variationQuotes.reduce(
      (sum, q) =>
        sum +
        (q.variations || []).filter(
          (v) => v.status === "sent" && !v.projectChange,
        ).length,
      0,
    );
    return NextResponse.json({
      quotes: openQuotes + openVariations,
      changes,
      payments,
    });
  } catch (error) {
    console.error("Portal nav counts failed", error);
    return NextResponse.json({}, { status: 200 });
  }
}
