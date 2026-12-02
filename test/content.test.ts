import { describe, expect, it } from "vitest";
import { resume as example } from "../examples/resume.example";
import { resume as mine } from "../shared/resume";
import type { Position, Resume } from "../shared/types/resume";

/**
 * Rules for the content file, checked on the real resume and on the example, so a fork
 * gets a clear message when an edit breaks something the page relies on.
 */
const SECTIONS = ["#experience", "#skills", "#volunteering", "#education"];
const DATE = /^\d{4}(-(0[1-9]|1[0-2]))?$/;

describe.each([
  ["shared/resume.ts", mine],
  ["examples/resume.example.ts", example],
])("%s", (_file, resume: Resume) => {
  const positions: Position[] = [...resume.work, ...resume.volunteer];

  it("has a canonical https URL with a trailing slash", () => {
    expect(resume.url).toMatch(/^https:\/\/[^/]+\/$/);
  });

  it("writes every date as YYYY-MM (or YYYY), ends after it starts", () => {
    for (const p of [...positions, ...resume.education]) {
      expect(p.start, `${p.title}`).toMatch(DATE);
      if (p.end) {
        expect(p.end, `${p.title}`).toMatch(DATE);
        expect(p.end >= p.start, `${p.title} ends before it starts`).toBe(true);
      }
    }
    expect(resume.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("lists positions newest first", () => {
    for (const list of [resume.work, resume.volunteer]) {
      const starts = list.map((p) => p.start);
      expect(starts).toEqual([...starts].sort().reverse());
    }
  });

  it("gives every position at least one highlight, with https links only", () => {
    for (const p of positions) {
      expect(p.highlights.length, p.title).toBeGreaterThan(0);
      for (const h of p.highlights) expect(h, p.title).not.toMatch(/\]\((?!https:\/\/)/);
    }
  });

  it("only highlights tags that are listed", () => {
    for (const p of positions) for (const t of p.coreTech ?? []) expect(p.tech, p.title).toContain(t);
    for (const s of resume.skills) for (const k of s.core) expect(s.keywords, s.name).toContain(k);
  });

  it("has four key figures, each linking to a section", () => {
    expect(resume.stats).toHaveLength(4);
    for (const s of resume.stats) expect(SECTIONS, s.label).toContain(s.href);
  });

  it("keeps terminal labels short enough for the mini terminal", () => {
    for (const s of resume.skills.slice(0, 3)) expect(s.short.length, s.name).toBeLessThanOrEqual(6);
    expect(resume.terminal.cardKeywords.length).toBeLessThanOrEqual(6);
  });

  it("uses a real time zone and ISO 639-1 language codes", () => {
    expect(() => new Intl.DateTimeFormat("en", { timeZone: resume.terminal.timeZone })).not.toThrow();
    for (const l of resume.languages) expect(l.code).toMatch(/^[a-z]{2}$/);
  });
});
