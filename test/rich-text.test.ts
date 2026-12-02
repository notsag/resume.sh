import { describe, expect, it } from "vitest";
import { parseRichText, toPlainText } from "../shared/utils/rich-text";

describe("parseRichText", () => {
  it("returns plain text as one segment", () => {
    expect(parseRichText("Led a team.")).toEqual([{ text: "Led a team." }]);
  });

  it("splits text around a link", () => {
    expect(parseRichText("Built [the product](https://example.com/p) on Go.")).toEqual([
      { text: "Built " },
      { text: "the product", href: "https://example.com/p" },
      { text: " on Go." },
    ]);
  });

  it("leaves non-https links as text", () => {
    expect(parseRichText("[x](javascript:alert(1))")).toEqual([{ text: "[x](javascript:alert(1))" }]);
  });
});

describe("toPlainText", () => {
  it("keeps only the link text", () => {
    expect(toPlainText("See [the docs](https://example.com) now")).toBe("See the docs now");
  });
});
