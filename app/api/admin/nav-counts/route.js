import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/libs/next-auth";
import connectMongo from "@/libs/mongoose";
import Ticket from "@/models/Ticket";
import Payment from "@/models/Payment";
import { countNewEnquiries } from "@/libs/adminInbox";

export const dynamic = "force-dynamic";

/** Sidebar badge counts: new enquiries, open tickets, overdue payments. */
export async function GET() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await connectMongo();
  const [inbox, tickets, overdue] = await Promise.all([
    countNewEnquiries().catch(() => 0),
    Ticket.countDocuments({ status: { $in: ["New", "In Progress"] } }).catch(() => 0),
    Payment.countDocuments({ status: "Due", dueDate: { $lt: new Date() } }).catch(() => 0),
  ]);
  return NextResponse.json(
    { inbox, tickets, overdue },
    { headers: { "Cache-Control": "private, max-age=60" } },
  );
}
