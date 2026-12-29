export function suggestDeposit(itemValueTk: number, renterRecord: "CLEAN" | "OTHER") {
  const percentage = renterRecord === "CLEAN" ? 3 : 4;
  return Math.min(itemValueTk, Math.round(itemValueTk * percentage / 100 / 100) * 100);
}
