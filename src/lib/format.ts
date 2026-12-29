export function formatTaka(amountTk: number): string {
  const [whole, fraction] = amountTk.toFixed(2).replace(/\.00$/, "").split(".");
  const lastThree = whole.slice(-3);
  const rest = whole.slice(0, -3);
  const grouped = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree : lastThree;
  return `Tk ${grouped}${fraction ? "." + fraction : ""}`;
}

export function formatBanglaDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    timeZone: "UTC"
  }).format(date);
}
