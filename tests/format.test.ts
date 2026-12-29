import { describe, expect, it } from "vitest";
import { formatTaka } from "../src/lib/format";

describe("formatTaka", () => {
  it("formats Indian/South Asian groupings", () => {
    expect(formatTaka(138500)).toBe("Tk 1,38,500");
    expect(formatTaka(11000)).toBe("Tk 11,000");
  });
});
