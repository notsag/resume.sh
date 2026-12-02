# resume.sh

[![Build and deploy](https://github.com/notsag/resume.sh/actions/workflows/deploy.yml/badge.svg)](https://github.com/notsag/resume.sh/actions/workflows/deploy.yml)

A one-file resume site: a readable resume page with a terminal (TUI) easter egg, an
ATS-friendly PDF, and machine-readable copies (JSON Resume, llms.txt, schema.org).
Static [Nuxt 4](https://nuxt.com) site, deployed to GitHub Pages.

Live with my resume at **[www.gaston.sh](https://www.gaston.sh)**.

![The site in the classic theme](docs/screenshot.png)

**Want the same site with your resume?** It's a template: copy
[`examples/resume.example.ts`](examples/resume.example.ts) over `shared/resume.ts`, edit it,
deploy. [CONTRIBUTING.md](CONTRIBUTING.md) walks through it, field by field.

## Editing the resume

Everything comes from one file, [`shared/resume.ts`](shared/resume.ts) (typed by
[`shared/types/resume.ts`](shared/types/resume.ts)). It renders:

| Output | What for |
| --- | --- |
| `/` | the page, and the terminal opened with the key under Esc (`` ` `` / `²`) or the `>_ terminal` button |
| print / **pdf** button | a single-column, ATS-friendly resume (`app/assets/css/print.css`) |
| `/resume.json` | the [JSON Resume](https://jsonresume.org) format |
| `/llms.txt` | Markdown for language models ([llmstxt.org](https://llmstxt.org)) |
| `/sitemap.xml`, `/robots.txt`, JSON-LD in the page | search engines (schema.org `ProfilePage` + `Person`) |
| `public/og.png` | the social card (`npm run images`) |

Highlights may contain Markdown links (`[text](https://…)`): links on the page and in
llms.txt, plain text in resume.json. After changing the headline or the look, run
`npm run generate && npm run images` to refresh `public/og.png` (social preview) and
`docs/screenshot.png`.

## Commands

```sh
npm install
npm run dev        # http://localhost:3000
npm run check      # everything CI runs: lint, typecheck, unit tests, build, browser tests
npm run generate   # static site in .output/public
npm run preview    # serve that build on http://127.0.0.1:4173
npm run test:e2e   # browser tests against the build (npx playwright install chromium, once)
```

## Quality gates

Every push and pull request runs, in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

- ESLint (no warnings allowed) and the Nuxt/Vue typecheck
- Vitest unit tests: dates, rich text, the exports, the terminal commands, the CSP
- Playwright browser tests on the built site: axe WCAG 2.2 AA checks in every theme and in
  the terminal, keyboard use of the terminal, the theme menu, the print layout, rendering
  without JavaScript, phone width, the published files, and no console or CSP errors

Dependabot opens grouped weekly npm updates and monthly Actions updates; Actions are pinned
to commit SHAs.

## Layout

- `shared/`: content, types, themes and the pure helpers (dates, rich text, exports), used by
  both the page and the server routes
- `app/`: `app.vue` and components (hero, timelines, skills, TUI), composables (theme, timeline
  scroll, terminal key), CSS split into tokens, base, sections, tui and print
- `server/routes/`: `resume.json`, `llms.txt`, `sitemap.xml` and `robots.txt`, prerendered at
  build time
- `examples/`: a complete fictional resume, typechecked and tested like the real one
- `build/csp.ts`: the Content-Security-Policy `<meta>` written into each page at build time
  (GitHub Pages cannot send headers); inline scripts are allowed by hash
- `test/` (Vitest), `e2e/` (Playwright, and the static server used to preview the build),
  `scripts/images.ts` (social image and screenshot)

Colours live only in [`app/assets/css/tokens.css`](app/assets/css/tokens.css): one block per
theme (classic, Solarized dark/light, Nord). Adding a theme means a block there and an entry
in [`shared/themes.ts`](shared/themes.ts); the browser tests then check its contrast.

## Deployment

The workflow deploys `master` to GitHub Pages once the checks pass. A monthly run rebuilds the
site so the computed years of experience stay current.

One-time setup:

1. Repository **Settings → Pages → Source: GitHub Actions**.
2. DNS: `www.gaston.sh` CNAME → `notsag.github.io`; for the apex `gaston.sh`, the GitHub Pages
   A/AAAA records (Pages then redirects it to `www`).
3. Settings → Pages → custom domain `www.gaston.sh`, then **Enforce HTTPS**. (With an Actions
   deployment the domain lives in the settings; a `CNAME` file would be ignored.)

Contributors and coding agents: [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md).

## License

The code is under the [MIT License](LICENSE). The resume content (`shared/resume.ts`, the
generated pages and files, the images) is © Maxime Gaston, all rights reserved.

Fonts: [Geist and Geist Mono](https://vercel.com/font) (SIL Open Font License), via Fontsource.
Themes after [Solarized](https://ethanschoonover.com/solarized/) and [Nord](https://www.nordtheme.com).
