import type { Resume } from "../types/resume";

/** The site's domain as shown in prompts and the nav: "https://www.example.com/" → "example.com". */
export function siteHost(resume: Pick<Resume, "url">): string {
  return new URL(resume.url).hostname.replace(/^www\./, "");
}

/** "Role · Team at Company", or "Role at Company" without a team. */
export function roleLine(resume: Pick<Resume, "role" | "team" | "company">): string {
  return resume.team ? `${resume.role}, ${resume.team} at ${resume.company}` : `${resume.role} at ${resume.company}`;
}
