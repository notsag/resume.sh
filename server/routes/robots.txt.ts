import { resume } from "#shared/resume";

/** robots.txt pointing at the sitemap, prerendered to /robots.txt. */
export default defineEventHandler((event) => {
  setHeader(event, "content-type", "text/plain; charset=utf-8");
  return `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", resume.url).href}\n`;
});
