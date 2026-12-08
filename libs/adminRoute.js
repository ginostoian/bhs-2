import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import mongoose from "mongoose";
import { authOptions } from "@/libs/next-auth";
import connectMongo from "@/libs/mongoose";

/**
 * Wrap an admin API handler: checks the admin session, validates an `id`
 * route param when present, connects to Mongo and turns thrown errors with a
 * `.status` into JSON responses.
 */
export const adminRoute =
  (handler) =>
  async (request, ctx = {}) => {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const params = ctx.params || {};
    for (const key of ["id", "variationId"]) {
      if (params[key] && !mongoose.Types.ObjectId.isValid(params[key]))
        return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    try {
      await connectMongo();
      return await handler(request, { params, session });
    } catch (error) {
      if (error.status)
        return NextResponse.json({ error: error.message }, { status: error.status });
      console.error(error);
      return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
  };

export const readJson = async (request) => {
  try {
    return await request.json();
  } catch {
    return {};
  }
};
