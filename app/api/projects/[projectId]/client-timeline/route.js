import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectMongoose from "@/libs/mongoose";
import Project from "@/models/Project";
import { requireAdmin } from "@/libs/requireAdmin";

export const dynamic = "force-dynamic";

/**
 * PUT /api/projects/[projectId]/client-timeline (admin only)
 * Body: { shared?: boolean, note?: string }
 * Shares or hides the site-task timeline in the client portal.
 */
export async function PUT(req, { params }) {
  let session;
  try {
    session = await requireAdmin(req);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }

  const { projectId } = params;
  if (!mongoose.isValidObjectId(projectId))
    return NextResponse.json({ error: "Project not found" }, { status: 404 });

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const set = {};
  if (typeof body.shared === "boolean") {
    set["clientTimeline.shared"] = body.shared;
    if (body.shared) {
      set["clientTimeline.sharedAt"] = new Date();
      if (mongoose.isValidObjectId(session.user.id))
        set["clientTimeline.sharedBy"] = session.user.id;
    }
  }
  if (typeof body.note === "string") set["clientTimeline.note"] = body.note.trim().slice(0, 600);
  if (!Object.keys(set).length)
    return NextResponse.json({ error: "Nothing to update" }, { status: 400 });

  try {
    await connectMongoose();
    const project = await Project.findByIdAndUpdate(projectId, { $set: set }, { new: true })
      .select("clientTimeline")
      .lean();
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
    return NextResponse.json({
      clientTimeline: {
        shared: !!project.clientTimeline?.shared,
        sharedAt: project.clientTimeline?.sharedAt || null,
        note: project.clientTimeline?.note || "",
      },
    });
  } catch (error) {
    console.error("Client timeline update failed", error);
    return NextResponse.json({ error: "Could not update the timeline setting" }, { status: 500 });
  }
}
