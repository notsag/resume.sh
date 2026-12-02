const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parts(date: string): { year: number; month: number | undefined } {
  const [year, month] = date.split("-").map(Number);
  return { year: year ?? 0, month };
}

/** "2026-06" → "Jun 2026"; "2014" → "2014". The format resume parsers read best. */
export function formatMonth(date: string): string {
  const { year, month } = parts(date);
  return month ? `${MONTHS[month - 1]} ${year}` : String(year);
}

/** "2026-06" → "2026". */
export function formatYear(date: string): string {
  return String(parts(date).year);
}

/** "Jun 2026 – Present", or years only with `precision: "year"`. */
export function formatRange(start: string, end?: string, precision: "month" | "year" = "month"): string {
  const format = precision === "month" ? formatMonth : formatYear;
  return `${format(start)} – ${end ? format(end) : "Present"}`;
}

/** Whole years elapsed between `start` ("YYYY-MM") and `now`. */
export function fullYearsSince(start: string, now: Date): number {
  const { year, month = 1 } = parts(start);
  const years = now.getUTCFullYear() - year;
  return now.getUTCMonth() + 1 < month ? years - 1 : years;
}
