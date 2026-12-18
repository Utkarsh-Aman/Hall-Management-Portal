import { describe, expect, it } from "vitest";

import { istMonthStart } from "../dates";

describe("dates", () => {
  it("computes the 1st of the current IST month across UTC midnight boundary", () => {
    // 2026-12-31 18:29:59 UTC == 2026-12-31 23:59:59 IST
    expect(istMonthStart(new Date("2026-12-31T18:29:59Z"))).toBe("2026-12-01");
    // 2026-12-31 18:30:00 UTC == 2027-01-01 00:00:00 IST
    expect(istMonthStart(new Date("2026-12-31T18:30:00Z"))).toBe("2027-01-01");
  });
});
