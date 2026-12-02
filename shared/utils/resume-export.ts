import type { Position, Resume } from "../types/resume";
import { formatRange, fullYearsSince } from "./dates";
import { toPlainText } from "./rich-text";
import { roleLine } from "./site";

/** Years since the first position started, e.g. 16 in December 2026. */
export function careerYears(resume: Resume, now: Date): number {
  const first = resume.work.at(-1);
  return first ? fullYearsSince(first.start, now) : 0;
}

/** The summary as one paragraph: lead sentence, then each "Label: text" point. */
export function summaryText(resume: Resume): string {
  return [resume.summary, ...resume.summaryPoints.map((p) => `${p.label}: ${p.text}`)].join(" ");
}

/** One-line description of the interests, e.g. "Running (10 km to marathon, Spartan races)". */
export function interestsText(resume: Resume): string {
  return resume.interests.map((i) => (i.details.length ? `${i.name} (${i.details.join(", ")})` : i.name)).join(", ");
}

/** The resume in the JSON Resume format (https://jsonresume.org), served as /resume.json. */
export function toJsonResume(resume: Resume) {
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: resume.name,
      label: resume.headline,
      email: resume.email,
      url: resume.url,
      summary: summaryText(resume),
      location: { city: resume.location.city, countryCode: resume.location.countryCode },
      profiles: resume.profiles,
    },
    work: resume.work.map((p) => ({
      name: p.org,
      position: p.title,
      location: p.location,
      url: p.url,
      startDate: p.start,
      endDate: p.end,
      summary: p.context,
      highlights: p.highlights.map(toPlainText),
    })),
    volunteer: resume.volunteer.map((p) => ({
      organization: p.org,
      position: p.title,
      startDate: p.start,
      endDate: p.end,
      summary: p.context,
      highlights: p.highlights.map(toPlainText),
    })),
    education: resume.education.map((d) => ({
      institution: d.school,
      area: d.area,
      studyType: d.studyType,
      startDate: d.start,
      endDate: d.end,
    })),
    skills: resume.skills.map((s) => ({ name: s.name, keywords: s.keywords })),
    languages: resume.languages.map((l) => ({ language: l.name, fluency: l.level })),
    interests: resume.interests.map((i) => ({ name: i.name, keywords: i.details })),
    meta: { canonical: new URL("resume.json", resume.url).href, lastModified: resume.updated },
  };
}

/** schema.org ProfilePage + Person, embedded in the page as JSON-LD. */
export function toJsonLd(resume: Resume) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: resume.url,
    dateModified: resume.updated,
    mainEntity: {
      "@type": "Person",
      "@id": `${resume.url}#me`,
      name: resume.name,
      givenName: resume.givenName,
      familyName: resume.familyName,
      jobTitle: resume.role,
      description: summaryText(resume),
      worksFor: { "@type": "Organization", name: resume.company },
      address: { "@type": "PostalAddress", addressLocality: resume.location.city, addressCountry: resume.location.countryCode },
      email: `mailto:${resume.email}`,
      url: resume.url,
      sameAs: resume.profiles.map((p) => p.url),
      alumniOf: resume.education.map((d) => ({ "@type": "CollegeOrUniversity", name: d.school })),
      knowsLanguage: resume.languages.map((l) => l.code),
      knowsAbout: resume.skills.flatMap((s) => s.core),
    },
  };
}

function positionMarkdown(p: Position): string {
  const where = [p.location, p.context].filter(Boolean).join(" · ");
  return [
    `### ${p.title} — ${p.org} (${formatRange(p.start, p.end)})`,
    ...(where ? ["", where] : []),
    "",
    ...p.highlights.map((h) => `- ${h}`),
    ...(p.tech?.length ? ["", `Technologies: ${p.tech.join(", ")}`] : []),
  ].join("\n");
}

/** The resume as Markdown for language models (https://llmstxt.org), served as /llms.txt. */
export function toLlmsTxt(resume: Resume, now: Date): string {
  const site = resume.url.replace(/\/$/, "");
  return [
    `# ${resume.name}`,
    "",
    `> ${roleLine(resume)} (${resume.location.city}, ${resume.location.country}). ${careerYears(resume, now)} years of experience.`,
    "",
    `- Website: ${resume.url}`,
    `- Email: ${resume.email}`,
    ...resume.profiles.map((p) => `- ${p.network}: ${p.url}`),
    `- Structured resume (JSON Resume): ${site}/resume.json`,
    "",
    "## Summary",
    "",
    resume.summary,
    "",
    ...resume.summaryPoints.map((p) => `- **${p.label}:** ${p.text}`),
    "",
    "## Experience",
    "",
    resume.work.map(positionMarkdown).join("\n\n"),
    "",
    "## Skills",
    "",
    ...resume.skills.map((s) => `- **${s.name}:** ${s.keywords.join(", ")}`),
    "",
    "## Volunteering",
    "",
    resume.volunteer.map(positionMarkdown).join("\n\n"),
    "",
    "## Education",
    "",
    ...resume.education.map((d) => `- ${d.title}, ${d.school}, ${d.location} (${formatRange(d.start, d.end, "year")})`),
    "",
    "## Languages",
    "",
    ...resume.languages.map((l) => `- ${l.name}: ${l.level}`),
    "",
    "## Interests",
    "",
    interestsText(resume),
    "",
    `_Last updated ${resume.updated}._`,
    "",
  ].join("\n");
}
