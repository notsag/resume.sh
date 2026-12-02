import { createHash } from "node:crypto";

/**
 * Content-Security-Policy for the prerendered pages. GitHub Pages cannot send headers, so
 * the policy goes in a <meta> tag (which cannot carry frame-ancestors or reporting).
 * Inline scripts (the theme boot script, Nuxt's config) are allowed by hash, computed
 * from the final HTML, so no 'unsafe-inline' for scripts. Styles keep 'unsafe-inline'
 * for Vue's `:style` bindings (timeline progress, swatches, glow position).
 */

// Inline <script> elements: no src attribute.
const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g;
// Data blocks the browser never runs, so CSP does not apply to them.
const DATA_TYPE = /\stype=["']?application\/(?:ld\+)?json/;

/** 'sha256-…' sources for every executable inline script in the page. */
export function inlineScriptHashes(html: string): string[] {
  const hashes = new Set<string>();
  for (const [, attributes = "", body = ""] of html.matchAll(INLINE_SCRIPT)) {
    if (DATA_TYPE.test(attributes) || !body) continue;
    hashes.add(`'sha256-${createHash("sha256").update(body).digest("base64")}'`);
  }
  return [...hashes];
}

export function contentSecurityPolicy(html: string): string {
  return [
    "default-src 'self'",
    ["script-src 'self'", ...inlineScriptHashes(html)].join(" "),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:", // Vite inlines the small font subsets as data: URLs
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
  ].join("; ");
}

/** The page with its CSP <meta> first in <head>, before any script. */
export function withContentSecurityPolicy(html: string): string {
  const meta = `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy(html)}">`;
  return html.replace(/<head(\s[^>]*)?>/, (head) => `${head}${meta}`);
}
