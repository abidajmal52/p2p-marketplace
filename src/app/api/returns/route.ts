import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";
import { calculateLateMinutes } from "@/lib/rules";

export async function POST(request: Request) {
  try {
    const body = z.object({
      bookingId: z.string(), ownerId: z.string(), result: z.enum(["ALL_FINE", "NEW_DAMAGE", "PART_MISSING", "LATE"]),
      location: z.string()
    }).parse(await request.json());
    const booking = await prisma.booking.findUnique({ where: { id: body.bookingId } });
    if (!booking || booking.status !== "WITH_RENTER") throw new AppError(409, "Booking is not active");
    const now = new Date();
    const agreed = booking.agreedReturnAt ?? new Date(now.getTime() - 55 * 60 * 1000);
    const lateMinutes = calculateLateMinutes(now, agreed);
    await prisma.handoverLog.create({
      data: {
        bookingId: booking.id, giverId: booking.renterId, takerId: booking.ownerId,
        eventType: "RETURN", handoverLocationText: body.location,
        checkResultJson: { result: body.result, lateMinutes }
      }
    });
    if (body.result === "ALL_FINE" && lateMinutes <= 60) {
      await prisma.booking.update({ where: { id: booking.id }, data: { status: "RETURNED", returnStartedAt: now, lateMinutes } });
      await prisma.adminTask.create({
        data: { taskType: "PAYMENT_ISSUE", entityId: booking.id, slaDueAt: new Date(Date.now() + 24 * 60 * 60 * 1000) }
      });
    } else {
      await prisma.booking.update({ where: { id: booking.id }, data: { status: "LATE", returnStartedAt: now, lateMinutes } });
      await prisma.adminTask.create({
        data: { taskType: "DISPUTE_REPORT", entityId: booking.id, slaDueAt: new Date(Date.now() + 24 * 60 * 60 * 1000) }
      });
    }
    return Response.json({ lateMinutes, result: body.result });
  } catch (error) { return errorResponse(error); }
}
