/**
 * Regenerates the committed images (`npm run images`, after `npm run generate`):
 *   public/og.png       social preview card (1200×630), from an HTML template
 *   docs/screenshot.png README screenshot of the built site
 * Run them again after changing the headline, the summary or the look.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import { serveSite } from "../e2e/static-server.ts";
import { resume } from "../shared/resume.ts";
import { siteHost } from "../shared/utils/site.ts";

const root = resolve(import.meta.dirname, "..");
const font = (file: string) =>
  `data:font/woff2;base64,${readFileSync(resolve(root, "node_modules/@fontsource", file)).toString("base64")}`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const host = siteHost(resume);
const site = new URL(resume.url).hostname;
const card = `<!doctype html><html><head><style>
@font-face { font-family: Geist; font-weight: 400; src: url(${font("geist/files/geist-latin-400-normal.woff2")}); }
@font-face { font-family: Geist; font-weight: 700; src: url(${font("geist/files/geist-latin-700-normal.woff2")}); }
@font-face { font-family: Mono; font-weight: 400; src: url(${font("geist-mono/files/geist-mono-latin-400-normal.woff2")}); }
@font-face { font-family: Mono; font-weight: 600; src: url(${font("geist-mono/files/geist-mono-latin-600-normal.woff2")}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #002b36; color: #93a1a1; font-family: Geist; padding: 72px 80px;
  display: flex; flex-direction: column; background-image: radial-gradient(#ffffff12 1px, transparent 1px); background-size: 24px 24px; }
.prompt { font: 400 26px Mono; color: #839496; }
.prompt b { color: #e66a2e; font-weight: 600; } .prompt i { color: #4a9fe0; font-style: normal; font-weight: 600; }
h1 { font: 700 104px/1 Geist; letter-spacing: -.04em; margin: 28px 0 22px;
  background: linear-gradient(90deg, #b58900, #e66a2e 50%, #d33682); -webkit-background-clip: text; color: transparent; }
.role { font-size: 34px; color: #eee8d5; } .role span { color: #93a1a1; }
.tags { display: flex; gap: 12px; margin-top: auto; }
.tags span { font: 400 22px Mono; border: 2px solid #0f4b5a; border-radius: 999px; padding: 6px 18px; color: #eee8d5; }
.site { position: absolute; right: 80px; bottom: 80px; font: 600 24px Mono; color: #b58900; }
</style></head><body>
<div class="prompt"><b>${esc(resume.terminal.user)}</b>@<i>${esc(host)}</i> ~ $ whoami<span style="background:#e66a2e;color:#e66a2e">_</span></div>
<h1>${esc(resume.name)}</h1>
<div class="role">${esc(resume.role)} <span>${resume.team ? `· ${esc(resume.team)} ` : ""}at</span> ${esc(resume.company)}</div>
<div class="tags">${resume.terminal.cardKeywords.map((k) => `<span>${esc(k)}</span>`).join("")}</div>
<div class="site">${esc(site)}</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(card);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: resolve(root, "public/og.png") });

const server = await serveSite(4174);
const site = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
await site.goto("http://127.0.0.1:4174/");
await site.evaluate(() => document.fonts.ready);
await site.screenshot({ path: resolve(root, "docs/screenshot.png") });

server.close();
await browser.close();
console.log("wrote public/og.png and docs/screenshot.png");
