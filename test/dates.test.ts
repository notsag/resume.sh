import { describe, expect, it } from "vitest";
import { formatMonth, formatRange, formatYear, fullYearsSince } from "../shared/utils/dates";

describe("formatMonth", () => {
  it("writes month and year", () => expect(formatMonth("2026-06")).toBe("Jun 2026"));
  it("keeps a bare year", () => expect(formatMonth("2014")).toBe("2014"));
});

describe("formatRange", () => {
  it("ends with Present when there is no end", () => expect(formatRange("2026-06")).toBe("Jun 2026 – Present"));
  it("writes both ends", () => expect(formatRange("2025-01", "2026-05")).toBe("Jan 2025 – May 2026"));
  it("writes years only on request", () => expect(formatRange("2011-09", "2014-09", "year")).toBe("2011 – 2014"));
});

describe("formatYear", () => {
  it("drops the month", () => expect(formatYear("2009-09")).toBe("2009"));
});

describe("fullYearsSince", () => {
  it("counts a year once its month is reached", () => {
    expect(fullYearsSince("2010-09", new Date(Date.UTC(2026, 8, 1)))).toBe(16);
  });
  it("does not count the year before its month", () => {
    expect(fullYearsSince("2010-09", new Date(Date.UTC(2026, 7, 31)))).toBe(15);
  });
});
