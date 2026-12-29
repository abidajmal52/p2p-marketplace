import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { errorResponse, AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const role = request.headers.get("x-user-role");
    if (role !== "ADMIN") throw new AppError(403, "Forbidden");
    const tasks = await prisma.adminTask.findMany({
      where: { status: { in: ["PENDING", "IN_REVIEW"] } },
      orderBy: { createdAt: "asc" }
    });
    return Response.json(tasks);
  } catch (error) { return errorResponse(error); }
}
