import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";

export async function POST(request: Request) {
  try {
    const body = z.object({
      ownerId: z.string(),
      itemTypeId: z.string(),
      brand: z.string(), model: z.string(), serialNumber: z.string(),
      itemValueTk: z.number().positive(), depositTk: z.number().nonnegative(),
      dailyRentTk: z.number().positive(), area: z.string()
    }).parse(await request.json());
    if (body.depositTk > body.itemValueTk) throw new AppError(400, "Deposit cannot exceed item value");
    const normalized = body.serialNumber.trim().replace(/[\s-]/g, "").toUpperCase();
    const listing = await prisma.listing.create({
      data: {
        ownerId: body.ownerId, itemTypeId: body.itemTypeId,
        brand: body.brand, model: body.model, serialNumber: body.serialNumber,
        serialNormalized: normalized, itemValueTk: body.itemValueTk,
        depositTk: body.depositTk, dailyRentTk: body.dailyRentTk, area: body.area,
        status: "IN_CHECK"
      }
    });
    await prisma.adminTask.create({
      data: { taskType: "LISTING_CHECK", entityId: listing.id, slaDueAt: new Date(Date.now() + 24 * 60 * 60 * 1000) }
    });
    return Response.json(listing, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return errorResponse(new AppError(400, "Invalid listing"));
    return errorResponse(error);
  }
}
