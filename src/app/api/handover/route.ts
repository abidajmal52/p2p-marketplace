import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";

export async function POST(request: Request) {
  try {
    const body = z.object({
      bookingId: z.string(), faceCardMatch: z.literal(true),
      giverId: z.string(), takerId: z.string(), location: z.string(),
      checklist: z.record(z.boolean()), noItemWithoutPhotoAndNote: z.boolean()
    }).parse(await request.json());
    const booking = await prisma.booking.findUnique({ where: { id: body.bookingId } });
    if (!booking || booking.status !== "CONFIRMED" || !body.faceCardMatch) {
      throw new AppError(403, "Handover is locked");
    }
    if (Object.values(body.checklist).some((v) => v === false) && !body.noItemWithoutPhotoAndNote) {
      throw new AppError(400, "No answers require photo and note");
    }
    if (Object.keys(body.checklist).length !== 5) throw new AppError(400, "Complete all checklist items");
    const log = await prisma.handoverLog.create({
      data: {
        bookingId: body.bookingId, giverId: body.giverId, takerId: body.takerId,
        eventType: "HANDOVER", handoverLocationText: body.location,
        checkResultJson: body.checklist
      }
    });
    await prisma.booking.update({ where: { id: booking.id }, data: { status: "WITH_RENTER", rentalStartedAt: new Date() } });
    return Response.json(log, { status: 201 });
  } catch (error) { return errorResponse(error); }
}
