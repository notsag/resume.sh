import { resume } from "#shared/resume";

/** One-page sitemap, prerendered to /sitemap.xml (listed in robots.txt). */
export default defineEventHandler((event) => {
  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <url><loc>${resume.url}</loc><lastmod>${resume.updated}</lastmod></url>`,
    "</urlset>",
    "",
  ].join("\n");
});
