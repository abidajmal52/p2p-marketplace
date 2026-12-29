import { createHash, randomInt } from "node:crypto";

export function hashOtp(phone: string, otp: string) {
  return createHash("sha256").update(`${phone}:${otp}`).digest("hex");
}
export function generateOtp() { return String(randomInt(0, 1000000)).padStart(6, "0"); }
