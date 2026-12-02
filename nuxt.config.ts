import { withContentSecurityPolicy } from "./build/csp";
import { THEME_NAMES } from "./shared/themes";

// Runs before first paint: restores the saved theme and flags that JS is on, so the
// collapsed / reveal states never hide content from a visitor (or a crawler) without JS.
const bootScript = `(()=>{const d=document.documentElement;d.classList.add("js");try{const t=localStorage.getItem("theme");if(${JSON.stringify(THEME_NAMES)}.includes(t))d.dataset.theme=t}catch{}})()`;

// Static site for GitHub Pages: `npm run generate` prerenders the page plus the
// machine-readable copies of the resume into .output/public.
export default defineNuxtConfig({
  compatibilityDate: "2026-11-01",
  devtools: { enabled: false },
  telemetry: false,

  css: [
    "@fontsource/geist/400.css",
    "@fontsource/geist/500.css",
    "@fontsource/geist/600.css",
    "@fontsource/geist/700.css",
    "@fontsource/geist-mono/400.css",
    "@fontsource/geist-mono/600.css",
    "~/assets/css/main.css",
  ],

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [{ rel: "icon", href: "/favicon.ico" }],
      script: [{ innerHTML: bootScript }],
    },
  },

  nitro: {
    prerender: { routes: ["/", "/resume.json", "/llms.txt", "/sitemap.xml", "/robots.txt"] },
    hooks: {
      // CSP <meta> with the hashes of the page's final inline scripts (build/csp.ts).
      "prerender:generate"(route) {
        if (route.fileName?.endsWith(".html") && typeof route.contents === "string") {
          route.contents = withContentSecurityPolicy(route.contents);
        }
      },
    },
  },

  typescript: {
    strict: true,
    // typecheck the example resume with the shared code, so it never drifts from the types
    sharedTsConfig: { include: ["../examples/**/*"] },
  },
});
