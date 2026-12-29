import { createHash } from "node:crypto";

type OtpEntry = { hash: string; expiresAt: number; tries: number };
const entries = new Map<string, OtpEntry>();
const locks = new Map<string, number>();

export function issueOtp(phone: string, otp: string) {
  entries.set(phone, {
    hash: createHash("sha256").update(`${phone}:${otp}`).digest("hex"),
    expiresAt: Date.now() + 120_000,
    tries: 0
  });
  return { expiresInSeconds: 120 };
}

export function verifyOtp(phone: string, otp: string) {
  const lockedUntil = locks.get(phone) ?? 0;
  if (Date.now() < lockedUntil) return { ok: false, reason: "LOCKED" };
  const entry = entries.get(phone);
  if (!entry || Date.now() > entry.expiresAt) return { ok: false, reason: "EXPIRED" };
  const hash = createHash("sha256").update(`${phone}:${otp}`).digest("hex");
  if (hash !== entry.hash) {
    entry.tries += 1;
    if (entry.tries >= 3) locks.set(phone, Date.now() + 600_000);
    return { ok: false, reason: entry.tries >= 3 ? "LOCKED" : "WRONG" };
  }
  entries.delete(phone);
  return { ok: true };
}
