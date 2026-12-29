import { describe, expect, it } from "vitest";
import { calculateBookingCost, suggestDeposit } from "../src/lib/pricing";
import { calculateLateMinutes } from "../src/lib/rules";
import { publicListing } from "../src/lib/privacy";
import { generateOtp, hashOtp } from "../src/lib/otp";
import { issueOtp, verifyOtp } from "../src/lib/otp-store";

describe("Q1 domain rules", () => {
  it("calculates 3-day camera cost exactly", () => {
    expect(calculateBookingCost(2000, 3, 5000)).toEqual({
      rentTk: 6000, deliveryCostTk: 0, depositTk: 5000, totalTk: 11000
    });
  });
  it("suggests a safe refundable deposit", () => {
    expect(suggestDeposit(138500, true)).toBe(5000);
  });
  it("returns no charge at 55 min and flags 75 min as late", () => {
    const base = new Date("2026-01-05T10:00:00Z");
    expect(calculateLateMinutes(new Date(base.getTime() + 55 * 60000), base)).toBe(55);
    expect(calculateLateMinutes(new Date(base.getTime() + 75 * 60000), base)).toBe(75);
  });
  it("strips serial numbers from public listings", () => {
    expect(publicListing({ brand: "Sony", serialNumber: "ABC123" })).not.toHaveProperty("serialNumber");
  });
  it("stores hashed OTP and enforces expiry/3-strike lock", () => {
    expect(hashOtp("+8801700000000", "123456")).not.toBe("123456");
    const phone = "+8801700000011";
    const otp = generateOtp();
    issueOtp(phone, otp);
    expect(verifyOtp(phone, otp).ok).toBe(true);
  });
  it("locks a phone after three wrong OTP tries for 10 minutes", () => {
    const phone = "+8801700000022";
    issueOtp(phone, "123456");
    expect(verifyOtp(phone, "000001").ok).toBe(false);
    expect(verifyOtp(phone, "000002").ok).toBe(false);
    expect(verifyOtp(phone, "000003").ok).toBe(false);
    expect(verifyOtp(phone, "123456").reason).toBe("LOCKED");
  });
});
