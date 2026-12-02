# AGENTS.md

Instructions for AI coding agents working on this repository. Humans: see
[README.md](README.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

## What this is

A one-page resume site: Nuxt 4 (Vue 3, TypeScript), statically generated and deployed to
GitHub Pages. One content file renders the page, a terminal (TUI) easter egg, an
ATS-friendly print/PDF layout, JSON-LD, `/resume.json` (JSON Resume), `/llms.txt`,
`/sitemap.xml`, `/robots.txt` and the social card. The repository doubles as a template:
anyone can swap the content file and get their own site.

## Commands

```sh
npm install                       # Node 24 (.nvmrc); also runs `nuxt prepare`
npx playwright install chromium   # once, for the browser tests
npm run dev                       # http://localhost:3000
npm run check                     # lint, typecheck, unit tests, generate, browser tests
npm run generate                  # static site in .output/public
npm run images                    # after generate: public/og.png and docs/screenshot.png
```

`npm run check` must pass before you call a change done. It is exactly what CI runs.

## Layout

| Path | Role |
| --- | --- |
| `shared/resume.ts` | **All content and personal identity.** The only file a site owner edits. |
| `shared/types/resume.ts` | The content schema, documented field by field. |
| `shared/utils/` | Pure helpers (dates, rich text, exports, site host), auto-imported by Nuxt in `app/` and `server/`. |
| `shared/themes.ts` | Theme names and swatches; the colours themselves are in `tokens.css`. |
| `examples/resume.example.ts` | Complete fictional resume; typechecked and tested like the real one. |
| `app/` | `app.vue`, components, composables, `assets/css/` (tokens, base, sections, tui, print). |
| `server/routes/` | `resume.json`, `llms.txt`, `sitemap.xml`, `robots.txt`, prerendered at build. |
| `build/csp.ts` | Writes the Content-Security-Policy `<meta>` into each generated page. |
| `test/` | Vitest unit tests (helpers, exports, content rules, CSP, TUI commands). |
| `e2e/` | Playwright + axe tests against the built site, and the static server they use. |
| `scripts/images.ts` | Renders the social card and the README screenshot. |

## Rules

- **No personal data outside `shared/resume.ts`.** Names, domains, prompts, time zones and
  keywords come from the resume object (`siteHost(resume)` gives the domain). Tests read
  their expectations from it too: never hard-code a person's name, company or text in tests.
  A new personal field goes into `shared/types/resume.ts`, `shared/resume.ts` *and*
  `examples/resume.example.ts`.
- **Colours only in `app/assets/css/tokens.css`**, as variables per theme. Every theme must
  pass WCAG 2.2 AA; the e2e tests run axe on each theme and on the terminal. Secondary text
  uses `--muted` (page) or `--t-dim` (terminal, AA on `--t-bg` only; use `--t-text` on `--t-bar`).
- **Content must stay readable without JavaScript and by machines.** Render text in the
  HTML; collapsed job details are clipped (`grid-template-rows: 0fr`), never
  `display: none` or `visibility: hidden`. Effects that hide content apply under `.js` only.
- **The print stylesheet is the PDF resume.** `app/assets/css/print.css` must keep a
  single-column, plain-text layout: real headings, dates as text, no terminal styling.
  Content shown only on paper uses `.print-only` (block) or `.pi` (inline).
- **No `v-html`** (lint error). Links inside highlights are Markdown `[text](https://…)`,
  rendered by `RichText.vue`.
- **CSP:** no inline event-handler attributes, no external scripts or fonts, no `eval`.
  Inline `<script>`s are allowed by hash at build time; `:style` bindings are fine.
- **Reveal state is an attribute** (`data-in`), not a class: Vue owns `class` on re-render.
- Respect `prefers-reduced-motion` (`prefersReducedMotion()`); animations must skip, not slow down.
- Keep TypeScript on 5.9 (typescript-eslint and vue-tsc support); Dependabot ignores its majors.
- Files run by Node directly (`e2e/serve.ts`, `e2e/static-server.ts`, `scripts/images.ts`) use
  Node's type stripping: import other `.ts` files *with* the extension, and use `import type`
  for types.
- New logic comes with a unit test; new UI behaviour with an e2e check.
- Don't edit generated output (`.nuxt/`, `.output/`). Regenerate `public/og.png` and
  `docs/screenshot.png` with `npm run images` rather than editing them.

## Common tasks

- **Change the resume:** edit `shared/resume.ts` only. `test/content.test.ts` reports broken
  dates, order, links or tags. Bump `updated`.
- **Add a theme:** a `[data-theme="name"]` block in `tokens.css` defining every variable of the
  others, an entry in `shared/themes.ts`, then `npm run check` (axe checks its contrast).
- **Add a field to the resume:** type in `shared/types/resume.ts`, values in both resume files,
  render it in the component, and map it in `shared/utils/resume-export.ts` if it belongs in
  JSON Resume, JSON-LD or llms.txt.
- **Add a terminal command:** `runCommand` in `app/utils/tui.ts` (pure, unit-tested in
  `test/tui.test.ts`), a `TUI_COMMANDS` entry for `help`, and a screen in `TuiScreen.vue` if it
  needs one.
