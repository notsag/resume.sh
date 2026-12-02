import { resume } from "#shared/resume";

/** The resume as Markdown for language models, prerendered to /llms.txt. */
export default defineEventHandler((event) => {
  setHeader(event, "content-type", "text/plain; charset=utf-8");
  return toLlmsTxt(resume, new Date());
});
