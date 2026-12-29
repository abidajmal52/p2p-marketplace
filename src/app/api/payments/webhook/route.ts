import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";

export async function POST(request: Request) {
  try {
    const signature = request.headers.get("x-gateway-signature");
    if (!signature || signature !== process.env.PAYMENT_WEBHOOK_SECRET) throw new AppError(401, "Invalid webhook signature");
    const body = z.object({ trxId: z.string(), bookingCode: z.string(), amountTk: z.number() }).parse(await request.json());
    const booking = await prisma.booking.findUnique({ where: { bookingCode: body.bookingCode } });
    if (!booking || booking.totalTk !== body.amountTk) {
      await prisma.adminTask.create({
        data: { taskType: "PAYMENT_ISSUE", entityId: body.bookingCode, slaDueAt: new Date(Date.now() + 24 * 60 * 60 * 1000) }
      });
      throw new AppError(400, "Payment verification mismatch");
    }
    await prisma.$transaction([
      prisma.payment.updateMany({
        where: { bookingCode: body.bookingCode },
        data: { status: "ON_HOLD", trxId: body.trxId }
      }),
      prisma.booking.update({
        where: { id: booking.id },
        data: { status: "CONFIRMED" }
      })
    ]);
    return Response.json({ verified: true });
  } catch (error) { return errorResponse(error); }
}
