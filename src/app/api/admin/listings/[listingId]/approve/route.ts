import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";

export async function POST(request: NextRequest, { params }: { params: Promise<{ listingId: string }> }) {
  try {
    if (request.headers.get("x-user-role") !== "ADMIN") throw new AppError(403, "Forbidden");
    const { listingId } = await params;
    const listing = await prisma.listing.update({ where: { id: listingId }, data: { status: "LIVE" } });
    return Response.json(listing);
  } catch (error) { return errorResponse(error); }
}
