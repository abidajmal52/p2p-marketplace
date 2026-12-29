import { z } from "zod";
import { verifyOtp } from "@/lib/otp-store";
import { AppError, errorResponse } from "@/lib/errors";

export async function POST(request: Request) {
  try {
    const body = z.object({ phone: z.string(), otp: z.string().regex(/^\d{6}$/) }).parse(await request.json());
    const phone: string = body.phone;
    const otp: string = body.otp;
    const result = verifyOtp(phone, otp);
    if (!result.ok) {
      const reason: string = result.reason ?? "WRONG";
      throw new AppError(429, reason);
    }
    return Response.json({ verified: true });
  } catch (error) { return errorResponse(error); }
}
