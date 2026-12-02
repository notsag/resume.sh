# Making your own site, and contributing

This repository is my resume site, and also a template: replace one file and you get the
same site with your resume. This guide covers both making your own and sending
improvements back.

- [Make your own site](#make-your-own-site)
- [The content file, field by field](#the-content-file-field-by-field)
- [Writing a resume that parses well](#writing-a-resume-that-parses-well)
- [Customise the look](#customise-the-look)
- [Contributing back](#contributing-back)

## Make your own site

### 1. Get a copy

Use **Use this template** on GitHub (or fork, or clone and push to a new repository).
You need Node 24 (see `.nvmrc`).

```sh
npm install
npx playwright install chromium   # browsers for the e2e tests, once
```

### 2. Start from the example resume

[`examples/resume.example.ts`](examples/resume.example.ts) is a complete resume for a
fictional person, Sam Rivera. Copy it over mine and edit it:

```sh
cp examples/resume.example.ts shared/resume.ts
npm run dev    # http://localhost:3000, reloads as you edit
```

Everything personal lives in that one file: name, links, prompt, ASCII logo, time zone,
key figures, positions, skills… The [field guide](#the-content-file-field-by-field) below
explains each part, and the types in [`shared/types/resume.ts`](shared/types/resume.ts)
document every field. Your editor will flag a missing or misspelled one.

### 3. Replace the few personal bits outside it

| File | What to change |
| --- | --- |
| `package.json` | `name`, `description`, `author`, `homepage`, `repository` |
| `LICENSE` | the copyright line, and the closing paragraph that reserves the content to me |
| `README.md` | the title, the CI badge URL and the deployment notes |
| `public/favicon.ico` | your own icon |
| `public/og.png`, `docs/screenshot.png` | regenerate: `npm run generate && npm run images` |
| `.github/workflows/deploy.yml` | only if your default branch is not `master`: `branches: [master]` and the two `refs/heads/master` |

### 4. Check everything

```sh
npm run check
```

It runs what CI runs: lint, typecheck, unit tests, the static build, then browser tests
on the build. The tests read their expectations from your resume, so they pass for any
content. `test/content.test.ts` checks the content file itself and tells you which entry
is wrong: dates not in `YYYY-MM`, positions not newest first, a highlighted tag missing
from its list, a key figure linking nowhere, an unknown time zone, and so on.

Then look at the print layout: press the **pdf** button (or Ctrl+P) in `npm run dev`. It
is the resume you will send to recruiters.

### 5. Deploy to GitHub Pages

1. Push to your repository. The workflow runs the checks and deploys the default branch.
2. **Settings → Pages → Source: GitHub Actions.**
3. Pick an address:
   - **Your own domain** (recommended): Settings → Pages → Custom domain, then a DNS
     CNAME from `www.yourdomain` to `<user>.github.io` (and GitHub's A/AAAA records for the
     bare domain). Tick **Enforce HTTPS** once the certificate is issued.
   - **No domain:** name the repository `<user>.github.io` and set
     `url: "https://<user>.github.io/"` in your resume.

   The site expects to be served at the root of a domain. Project pages
   (`<user>.github.io/<repo>/`) are not supported as is.
4. Set `url` in `shared/resume.ts` to the final address: canonical links, the sitemap,
   robots.txt and the social card all derive from it.

## The content file, field by field

| Field | What it is | Tips |
| --- | --- | --- |
| `name`, `givenName`, `familyName` | Your name | Used in the page title, structured data and the PDF. |
| `headline` | One line, e.g. "Senior Platform Engineer · Kubernetes" | JSON Resume `label`. |
| `role`, `team`, `company` | Current position, shown as "role · team at company" | `team` is optional. |
| `location` | City, country, ISO country code | Shown in the header and the PDF. |
| `email`, `url`, `profiles` | Contact, canonical site URL (trailing slash), LinkedIn/GitHub | `url` drives the domain shown in the prompts. |
| `terminal` | Prompt user, ASCII logo, "Shell" line, clock time zone, social card keywords | Logo: your initials in figlet ([generator](https://patorjk.com/software/taag/), font "Standard"). |
| `summary`, `summaryPoints` | One or two sentences, then three "Label: text" points | Shown as bullets in the PDF; keep each point to one line. |
| `stats` | Four key figures, each with an `href` to a section | `yearsSince: "YYYY-MM"` recomputes at every build; other values are fixed. |
| `work`, `volunteer` | Positions, **newest first** | `start`/`end` as `YYYY-MM`, no `end` while current. `tech` + `coreTech` are tags; `context` is a short note after the location. |
| `education` | Degrees | `note` is shown after the location. |
| `skills` | Groups of keywords | `short` labels the group in the terminals (6 characters max for the first three); `core` keywords get an accent border. |
| `languages`, `interests` | As they read | Language `code` is ISO 639-1 (`en`, `fr`…). |
| `updated` | Last content update, `YYYY-MM-DD` | Bump it when you edit: it feeds the sitemap and JSON Resume. |

Highlights can contain links written in Markdown, `[text](https://…)`: they are links on
the page and in llms.txt, and plain text in resume.json and for parsers.

## Writing a resume that parses well

Recruiters read the page, but applicant tracking systems (ATS) and AI tools read the PDF,
`/resume.json` and `/llms.txt`. What helps all of them:

- Standard job titles ("Site Reliability Engineer", not "Uptime Wizard").
- Bullets that start with an action verb, present tense for the current job and past tense
  before, with numbers where true: team sizes, percentages, durations.
- Acronyms spelled out once, then used: "Infrastructure as Code (IaC)".
- Skills as keywords people search for, the full name with the short form in brackets:
  "Kubernetes (K8s)", "Go (Golang)".
- No private data on a public page: no date of birth, address or phone number.

## Customise the look

- **Colours:** [`app/assets/css/tokens.css`](app/assets/css/tokens.css) has one block per
  theme. Change a value there; nothing else holds colours. To add a theme, copy a block
  under a new `[data-theme="…"]` and add it to [`shared/themes.ts`](shared/themes.ts). The
  browser tests check every theme against WCAG 2.2 AA contrast.
- **Default theme:** `DEFAULT_THEME` in `shared/themes.ts`, plus the `:root` block in
  `tokens.css`.
- **Fonts:** the `@fontsource/*` imports in `nuxt.config.ts` and `--sans` / `--mono` in
  `tokens.css`.
- **Sections:** components in `app/components/`, assembled in `app/app.vue`. The nav links
  are in `SiteNav.vue`.
- **The PDF:** [`app/assets/css/print.css`](app/assets/css/print.css). Keep it one column
  and plain text if you want parsers to read it.

## Contributing back

Bug fixes, accessibility improvements and features that help every user of the template
are welcome. Changes to my resume content are not: that file is mine, and yours stays yours.

1. Open an issue first for anything bigger than a fix, so we agree on the approach.
2. Keep the code content-agnostic: nothing personal outside `shared/resume.ts`, and tests
   that read from the resume instead of hard-coding text. A new content field goes in the
   types, in `shared/resume.ts` and in `examples/resume.example.ts`.
3. New logic comes with a unit test (`test/`), new behaviour with a browser test (`e2e/`).
4. Every theme stays WCAG 2.2 AA, the page stays readable without JavaScript, and the print
   layout stays a plain one-column resume.
5. `npm run check` passes.
6. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org):
   `feat:`, `fix:`, `docs:`, `build:`…

[AGENTS.md](AGENTS.md) lists the project's rules in more detail, for people and for coding
agents alike.

By contributing, you agree that your contribution is released under the MIT License.
