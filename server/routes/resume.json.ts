import { resume } from "#shared/resume";

/** The resume in the JSON Resume format, prerendered to /resume.json. */
export default defineEventHandler(() => toJsonResume(resume));
