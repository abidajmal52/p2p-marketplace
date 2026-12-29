import { z } from "zod";
import { generateOtp } from "@/lib/otp";
import { issueOtp } from "@/lib/otp-store";
import { AppError, errorResponse } from "@/lib/errors";
import { ConsoleMockSmsAdapter, SmsService } from "@/lib/sms";

const bodySchema = z.object({ phone: z.string().regex(/^\+8801\d{9}$/) });

export async function POST(request: Request) {
  try {
    const body = bodySchema.parse(await request.json());
    const otp = generateOtp();
    issueOtp(body.phone, otp);
    const sms = new SmsService(new ConsoleMockSmsAdapter());
    await sms.send("OTP", body.phone, { otp });
    return Response.json({ sent: true, expiresInSeconds: 120 });
  } catch (error) {
    if (error instanceof z.ZodError) return errorResponse(new AppError(400, "Invalid Bangladesh mobile number"));
    return errorResponse(error);
  }
}
