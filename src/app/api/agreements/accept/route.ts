import { z } from "zod";
import { createHash } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";
import { verifyOtp } from "@/lib/otp-store";

export async function POST(request: Request) {
  try {
    const body = z.object({
      bookingId: z.string(), userId: z.string(), role: z.enum(["OWNER", "RENTER"]),
      phone: z.string(), otp: z.string()
    }).parse(await request.json());
    if (!verifyOtp(body.phone, body.otp).ok) throw new AppError(401, "Invalid OTP");
    const booking = await prisma.booking.findUnique({ where: { id: body.bookingId } });
    if (!booking) throw new AppError(404, "Booking not found");
    const agreementVersion = "v1";
    const agreementHashSha256 = createHash("sha256").update(JSON.stringify(booking)).digest("hex");
    const acceptance = await prisma.agreementAcceptance.create({
      data: {
        bookingId: booking.id, userId: body.userId, role: body.role,
        phoneNumber: body.phone, agreementVersion, agreementHashSha256
      }
    });
    return Response.json(acceptance, { status: 201 });
  } catch (error) { return errorResponse(error); }
}
