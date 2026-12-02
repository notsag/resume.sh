import { resume } from "#shared/resume";

/** Years of experience, computed once at render and carried to the client in the payload. */
export function useCareerYears() {
  return useState("career-years", () => careerYears(resume, new Date()));
}
