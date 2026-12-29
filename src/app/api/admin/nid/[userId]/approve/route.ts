import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";

export async function POST(request: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
  try {
    if (request.headers.get("x-user-role") !== "ADMIN") throw new AppError(403, "Forbidden");
    const { userId } = await params;
    await prisma.user.update({ where: { id: userId }, data: { nidStatus: "VERIFIED", verifiedAt: new Date() } });
    return Response.json({ verified: true });
  } catch (error) { return errorResponse(error); }
}
