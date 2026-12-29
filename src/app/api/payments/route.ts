import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";

export async function POST(request: Request) {
  try {
    const body = z.object({ bookingId: z.string(), idempotencyKey: z.string() }).parse(await request.json());
    const booking = await prisma.booking.findUnique({ where: { id: body.bookingId }, include: { acceptances: true } });
    if (!booking) throw new AppError(404, "Booking not found");
    if (!booking.acceptances.some((a) => a.role === "OWNER") || !booking.acceptances.some((a) => a.role === "RENTER")) {
      throw new AppError(400, "Both OTP signatures are required");
    }
    const existing = await prisma.payment.findUnique({ where: { idempotencyKey: body.idempotencyKey } });
    if (existing) return Response.json({ sessionUrl: `/pay/${existing.id}`, existing: true });
    const payment = await prisma.payment.create({
      data: {
        bookingId: booking.id, bookingCode: booking.bookingCode, idempotencyKey: body.idempotencyKey,
        amountTk: booking.totalTk, rentHoldTk: booking.totalTk - booking.depositTk,
        depositHoldTk: booking.depositTk
      }
    });
    return Response.json({ sessionUrl: `/pay/${payment.id}`, existing: false }, { status: 201 });
  } catch (error) { return errorResponse(error); }
}
