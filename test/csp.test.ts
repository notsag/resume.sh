import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { contentSecurityPolicy, inlineScriptHashes, withContentSecurityPolicy } from "../build/csp";

const sha = (body: string) => `'sha256-${createHash("sha256").update(body).digest("base64")}'`;

const PAGE = [
  "<html><head>",
  "<script>boot()</script>",
  '<script type="module" src="/_nuxt/entry.js"></script>',
  '<script type="application/ld+json">{"@type":"Person"}</script>',
  '<script type="application/json" id="__NUXT_DATA__">[1]</script>',
  "</head><body><script>window.__NUXT__={}</script></body></html>",
].join("");

describe("inlineScriptHashes", () => {
  it("hashes executable inline scripts only", () => {
    expect(inlineScriptHashes(PAGE)).toEqual([sha("boot()"), sha("window.__NUXT__={}")]);
  });
});

describe("contentSecurityPolicy", () => {
  it("never allows inline scripts wholesale", () => {
    expect(contentSecurityPolicy(PAGE)).not.toMatch(/script-src[^;]*unsafe-inline/);
  });
  it("blocks plugins and foreign forms", () => {
    expect(contentSecurityPolicy(PAGE)).toContain("object-src 'none'");
    expect(contentSecurityPolicy(PAGE)).toContain("form-action 'none'");
  });
});

describe("withContentSecurityPolicy", () => {
  it("puts the meta tag first in <head>", () => {
    expect(withContentSecurityPolicy('<html><head lang="en"><title>x</title></head></html>')).toMatch(
      /^<html><head lang="en"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; /,
    );
  });
});
