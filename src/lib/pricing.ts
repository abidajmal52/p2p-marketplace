export function calculateBookingCost(dailyRentTk: number, days: number, depositTk: number) {
  if (!Number.isInteger(days) || days < 1) throw new Error("Invalid rental duration");
  const rentTk = dailyRentTk * days;
  return { rentTk, deliveryCostTk: 0, depositTk, totalTk: rentTk + depositTk };
}

export function suggestDeposit(itemValueTk: number, cleanHistory: boolean) {
  if (itemValueTk >= 100000) {
    return Math.min(itemValueTk, cleanHistory ? 5000 : 10000);
  }
  const percentage = cleanHistory ? 0.03 : 0.04;
  return Math.min(itemValueTk, Math.max(1000, Math.round(itemValueTk * percentage / 100 / 100) * 100));
}
