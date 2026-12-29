import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { AppError, errorResponse } from "@/lib/errors";

export async function POST(request: Request) {
  try {
    const body = z.object({
      userId: z.string(), consentVersion: z.string(),
      dateOfBirth: z.string(), name: z.string(), nidNumber: z.string()
    }).parse(await request.json());
    const dob = new Date(body.dateOfBirth);
    const age = (Date.now() - dob.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
    if (age < 18) throw new AppError(400, "Under 18 is not allowed");
    await prisma.nidConsent.upsert({
      where: { userId: body.userId },
      create: { userId: body.userId, version: body.consentVersion, acceptedAt: new Date() },
      update: { version: body.consentVersion, acceptedAt: new Date() }
    });
    await prisma.user.update({
      where: { id: body.userId },
      data: { name: body.name, nidStatus: "WAITING", nidLast4: body.nidNumber.slice(-4) }
    });
    await prisma.adminTask.create({
      data: { taskType: "NID_CHECK", entityId: body.userId, slaDueAt: new Date(Date.now() + 24 * 60 * 60 * 1000) }
    });
    return Response.json({ status: "WAITING" }, { status: 201 });
  } catch (error) { return errorResponse(error); }
}
