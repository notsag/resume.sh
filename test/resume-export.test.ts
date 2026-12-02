import { describe, expect, it } from "vitest";
import { resume as example } from "../examples/resume.example";
import { resume as mine } from "../shared/resume";
import type { Resume } from "../shared/types/resume";
import { formatRange, fullYearsSince } from "../shared/utils/dates";
import { careerYears, interestsText, toJsonLd, toJsonResume, toLlmsTxt } from "../shared/utils/resume-export";
import { toPlainText } from "../shared/utils/rich-text";

const NOW = new Date(Date.UTC(2026, 11, 1));

describe.each([
  ["my resume", mine],
  ["the example", example],
])("exports of %s", (_name, resume: Resume) => {
  it("counts career years from the oldest position", () => {
    expect(careerYears(resume, NOW)).toBe(fullYearsSince(resume.work.at(-1)!.start, NOW));
  });

  describe("toJsonResume", () => {
    const json = toJsonResume(resume);

    it("maps every position, current one without an end date", () => {
      expect(json.work).toHaveLength(resume.work.length);
      expect(json.work[0]).toMatchObject({ name: resume.work[0]!.org, startDate: resume.work[0]!.start });
      expect(json.volunteer).toHaveLength(resume.volunteer.length);
    });

    it("strips Markdown links from highlights", () => {
      const highlights = [...json.work, ...json.volunteer].flatMap((w) => w.highlights);
      expect(highlights.some((h) => /\]\(https/.test(h))).toBe(false);
      expect(highlights).toEqual([...resume.work, ...resume.volunteer].flatMap((p) => p.highlights.map(toPlainText)));
    });

    it("summarises the lead sentence and every point", () => {
      expect(json.basics.summary.startsWith(resume.summary)).toBe(true);
      for (const p of resume.summaryPoints) expect(json.basics.summary).toContain(`${p.label}: ${p.text}`);
    });
  });

  it("describes the person in JSON-LD", () => {
    const ld = toJsonLd(resume);
    expect(ld.mainEntity.name).toBe(resume.name);
    expect(ld.mainEntity.worksFor.name).toBe(resume.company);
    expect(ld.mainEntity.knowsLanguage).toEqual(resume.languages.map((l) => l.code));
  });

  describe("toLlmsTxt", () => {
    const text = toLlmsTxt(resume, NOW);

    it("starts with the name as title", () => expect(text.startsWith(`# ${resume.name}\n`)).toBe(true));

    it("lists every position with its dates", () => {
      for (const p of [...resume.work, ...resume.volunteer]) {
        expect(text).toContain(`### ${p.title} — ${p.org} (${formatRange(p.start, p.end)})`);
      }
    });

    it("states the experience in years", () => {
      expect(text).toContain(`${careerYears(resume, NOW)} years of experience`);
    });
  });
});

describe("interestsText", () => {
  it("puts details in brackets and lists plain names as they are", () => {
    expect(interestsText(example)).toBe("Climbing (bouldering), Board games");
  });
});
