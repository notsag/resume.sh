import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { resume } from "../shared/resume";
import { THEME_NAMES } from "../shared/themes";
import { toPlainText } from "../shared/utils/rich-text";

// Expectations come from the content file, so the tests pass for any resume.
const current = resume.work[0]!;
const oldest = resume.work.at(-1)!;
const site = (path: string) => new URL(path, resume.url).href;

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** Console errors and uncaught exceptions, CSP violations included. */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

/** Loads the page in a theme, without animations, every position expanded. */
async function load(page: Page, theme = "classic") {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  await page.evaluate(() => {
    document.querySelectorAll<HTMLButtonElement>('.job-toggle[aria-expanded="false"]').forEach((b) => b.click());
  });
  await expect(page.locator('.job-toggle[aria-expanded="false"]')).toHaveCount(0);
}

const violations = async (page: Page, include?: string) => {
  const builder = new AxeBuilder({ page }).withTags(WCAG);
  const { violations } = await (include ? builder.include(include) : builder).analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
};

for (const theme of THEME_NAMES) {
  test(`${theme} theme meets WCAG 2.2 AA`, async ({ page }) => {
    const errors = watchErrors(page);
    await load(page, theme);
    expect(await violations(page)).toEqual([]);
    expect(errors).toEqual([]);
  });

  test(`${theme} terminal meets WCAG 2.2 AA`, async ({ page }) => {
    await load(page, theme);
    await page.keyboard.press("Backquote");
    await expect(page.locator("dialog.tui")).toBeVisible();
    for (const key of ["2", "3"]) {
      await page.keyboard.press(key);
      expect(await violations(page, "dialog.tui")).toEqual([]);
    }
  });
}

test("the terminal opens with the key under Esc and runs commands", async ({ page }) => {
  const errors = watchErrors(page);
  await load(page);
  await page.keyboard.press("Backquote");
  const tui = page.locator("dialog.tui");
  await expect(tui.locator(".tui-nav [aria-current=true]")).toHaveText("1whoami");

  await page.keyboard.press("j");
  await expect(tui.locator(".tui-out")).toContainText(current.org);

  await page.keyboard.press(":");
  await expect(tui.locator(".mode")).toHaveText("COMMAND");
  await page.keyboard.type("theme nord");
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "nord");

  await page.keyboard.type("nope");
  await page.keyboard.press("Enter");
  await expect(tui.locator(".tui-out")).toContainText("command not found: nope");

  await page.keyboard.press("Escape");
  await expect(tui.locator(".mode")).toHaveText("NORMAL");
  await page.keyboard.press("Escape");
  await expect(tui).toBeHidden();
  expect(errors).toEqual([]);
});

test("the theme menu opens under its button and remembers the choice", async ({ page }) => {
  await page.goto("/"); // not load(): its init script would reset the theme on reload
  const button = page.locator("button[popovertarget=theme-menu]");
  await button.click();
  const [b, m] = [await button.boundingBox(), await page.locator("#theme-menu").boundingBox()];
  expect(m!.y - (b!.y + b!.height)).toBeLessThan(12);
  expect(Math.abs(m!.x + m!.width - (b!.x + b!.width))).toBeLessThan(2);

  await page.getByRole("menuitemradio", { name: "solarized dark" }).click();
  // the switch runs inside a view transition, a frame after the click
  await expect(page.locator("html")).toHaveAttribute("data-theme", "solarized-dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "solarized-dark");
  await expect(button).toContainText("solarized dark");
});

test("every key figure links to the section that backs it", async ({ page }) => {
  await load(page);
  const links = page.locator(".stats a.stat");
  await expect(links).toHaveCount(4);
  for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""))) {
    expect(href).toMatch(/^#/);
    await expect(page.locator(href)).toHaveCount(1);
  }
  const first = resume.stats[0]!;
  await expect(links.first()).toHaveAccessibleName(new RegExp(`^\\S+ ${first.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`));
  await links.last().click();
  await expect(page).toHaveURL(new RegExp(`${resume.stats.at(-1)!.href}$`));
});

test("printing gives a plain one-column resume", async ({ page }) => {
  await page.goto("/");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".stats")).toBeHidden();
  await expect(page.locator(".mini")).toBeHidden();
  await expect(page.locator(".cta")).toBeHidden();
  await expect(page.locator(".contact")).toBeVisible();
  await expect(page.getByText(toPlainText(current.highlights[0]!))).toBeVisible();
  await expect(page.locator(".tech .pi").first()).toBeVisible();
  const font = await page.locator("#h-experience").evaluate((h) => getComputedStyle(h).fontFamily);
  expect(font).not.toContain("Mono");
});

test("everything is readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(resume.name);
  for (const p of [current, oldest]) await expect(page.getByText(toPlainText(p.highlights.at(-1)!))).toBeVisible();
  await context.close();
});

test("no horizontal scrolling on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("machine-readable copies and metadata are published", async ({ page, request }) => {
  const json = await (await request.get("/resume.json")).json();
  expect(json.basics.name).toBe(resume.name);
  expect(json.work[0].name).toBe(current.org);
  expect((await (await request.get("/llms.txt")).text()).startsWith(`# ${resume.name}\n`)).toBe(true);
  expect(await (await request.get("/sitemap.xml")).text()).toContain(`<loc>${resume.url}</loc>`);
  expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${site("sitemap.xml")}`);
  expect((await request.get("/og.png")).headers()["content-type"]).toBe("image/png");

  await page.goto("/");
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "{}");
  expect(ld.mainEntity.worksFor.name).toBe(resume.company);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", site("og.png"));
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
});
