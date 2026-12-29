import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";
import { calculateBookingCost } from "@/lib/pricing";

export async function POST(request: Request) {
  try {
    const body = z.object({
      listingId: z.string(), renterId: z.string(), startDate: z.coerce.date(),
      endDate: z.coerce.date(), handoverTime: z.string(), purpose: z.string().min(3),
      ruleVersionId: z.string(), rulesAccepted: z.literal(true)
    }).parse(await request.json());

    const listing = await prisma.listing.findUnique({ where: { id: body.listingId } });
    if (!listing || listing.status !== "LIVE") throw new AppError(404, "Listing unavailable");
    const msPerDay = 24 * 60 * 60 * 1000;
    const days = Math.round((body.endDate.getTime() - body.startDate.getTime()) / msPerDay) + 1;
    if (days < listing.minDays || days > 7) throw new AppError(400, "Invalid rental duration");

    const openCount = await prisma.booking.count({
      where: { renterId: body.renterId, status: { in: ["REQUESTED", "ACCEPTED"] } }
    });
    if (openCount >= 3) throw new AppError(409, "Too many open requests");

    const pricing = calculateBookingCost(listing.dailyRentTk, days, listing.depositTk);
    try {
      const booking = await prisma.$transaction(async (tx) => {
        await tx.calendarBlock.create({
          data: {
            listingId: listing.id, startDate: body.startDate, endDate: body.endDate,
            status: "HOLD"
          }
        });
        const code = `BR-${body.startDate.getUTCFullYear()}-${Math.floor(Math.random() * 900000 + 100000)}`;
        return tx.booking.create({
          data: {
            bookingCode: code, listingId: listing.id, ownerId: listing.ownerId, renterId: body.renterId,
            startDate: body.startDate, endDate: body.endDate, handoverTime: body.handoverTime,
            purpose: body.purpose, status: "REQUESTED", dailyRentTk: listing.dailyRentTk,
            depositTk: listing.depositTk, itemValueTk: listing.itemValueTk, totalTk: pricing.totalTk,
            ruleVersionId: body.ruleVersionId, rulesAcceptedAt: new Date()
          }
        });
      });
      return Response.json(booking, { status: 201 });
    } catch {
      throw new AppError(409, "Those dates are no longer free");
    }
  } catch (error) { return errorResponse(error); }
}
